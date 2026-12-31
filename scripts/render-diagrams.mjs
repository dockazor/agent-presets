#!/usr/bin/env node
// Generates light & dark SVG diagrams matching Dockazor's actual Flow Designer
// (apps/web/src/tokens.css, flow-drawing.css, FlowDrawing.tsx, FlowWayCard.tsx).
// Run with `--check` in CI to verify diagrams stay in sync with `flows/`.
import { mkdirSync, readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';

const HEADER = 'dockazor-flow: 1\n';
const WAY_BACK_RE = /^to ([a-z0-9][a-z0-9-]*), at most (\d+)$/;

// Exact colors from apps/web/src/tokens.css (light & dark).
const THEMES = {
	light: {
		bg: '#ffffff',
		dot: '#e6e6e9',
		frame: '#e6e6e9',
		elevated: '#ffffff',
		hairline: '#e6e6e9',
		hairlineStrong: '#d9d9dd',
		text1: '#1d1d1f',
		text2: '#5f6674',
		grey3: '#868891',
		accent: '#0965cf',
		accentTint: '#eef4fc',
		warn: '#905b13',
		warnTint: '#f2ece3'
	},
	dark: {
		bg: '#1c1d20',
		dot: '#333438',
		frame: '#333438',
		elevated: '#1c1d20',
		hairline: '#333438',
		hairlineStrong: '#424348',
		text1: '#eaedf2',
		text2: '#a7afbd',
		grey3: '#94969f',
		accent: '#84b2e7',
		accentTint: '#252f3d',
		warn: '#e5bd78',
		warnTint: '#322f2a'
	}
};

function esc(str) {
	return str
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;');
}

function walk(dir) {
	const out = [];
	for (const entry of readdirSync(dir, { withFileTypes: true })) {
		const full = path.join(dir, entry.name);
		if (entry.isDirectory()) out.push(...walk(full));
		else if (entry.name.endsWith('.dockazor-flow')) out.push(full);
	}
	return out.sort();
}

function parseFlowSimple(raw) {
	const body = raw.startsWith(HEADER) ? raw.slice(HEADER.length) : raw;
	const lines = body.split('\n');
	let name = '';
	let goalOptional = false;
	const nodes = [];
	let current = null;
	let parent = null;

	for (let i = 0; i < lines.length; i++) {
		const line = lines[i];
		if (line === 'goal: optional') {
			goalOptional = true;
			continue;
		}
		if (line === '') continue;
		const h1 = /^# (.+)$/.exec(line);
		if (h1) {
			name = h1[1].trim();
			continue;
		}
		const h = /^(#{2,3}) (.+)$/.exec(line);
		if (h) {
			const node = {
				level: h[1].length,
				name: h[2].trim(),
				fields: new Map(),
				children: []
			};
			if (node.level === 2) {
				nodes.push(node);
				parent = node;
			} else if (parent) {
				parent.children.push(node);
			}
			current = node;
			continue;
		}
		if (!current) continue;
		const kv = /^([a-z]+(?: [a-z]+)*):(.*)$/.exec(line);
		if (!kv) continue;
		const key = kv[1];
		const val = kv[2].trim();
		if (key === 'brief' && val === '') {
			while (i + 1 < lines.length) {
				const next = lines[i + 1];
				if (next.startsWith('    ')) i += 1;
				else if (next === '') {
					let look = i + 2;
					while (look < lines.length && lines[look] === '') look += 1;
					if (look < lines.length && lines[look].startsWith('    ')) i += 1;
					else break;
				} else break;
			}
			current.fields.set('brief', 'yes');
			continue;
		}
		current.fields.set(key, val);
	}

	return {
		name,
		goalOptional,
		nodes: nodes.map((n) => {
			const id = n.fields.get('id') ?? '';
			const wbRaw = n.fields.get('way back');
			const wbMatch = wbRaw ? WAY_BACK_RE.exec(wbRaw) : null;
			const wayBack = wbMatch ? { to: wbMatch[1], max: Number(wbMatch[2]) } : null;
			const kind =
				n.children.length > 0
					? 'group'
					: n.fields.has('run')
						? 'command'
						: n.fields.has('ask')
							? 'approval'
							: 'agent';
			return {
				id,
				name: n.name,
				kind,
				run: n.fields.get('run') ?? null,
				wayBack,
				members: n.children.map((c) => ({ id: c.fields.get('id') ?? '', name: c.name }))
			};
		})
	};
}

function textW(str, px = 7.2) {
	return Math.ceil(str.length * px);
}

const TAG_LABEL = { agent: 'Agent', command: 'Command', approval: 'Human Check' };

function cardSub(node) {
	if (node.kind === 'command') return node.run ?? 'Command';
	if (node.kind === 'approval') return 'Waits for you';
	return 'Chosen when run';
}

function assignTracks(loops) {
	loops.sort((a, b) => a.span - b.span || a.from - b.from);
	const tracks = [];
	for (const loop of loops) {
		let assigned = -1;
		for (let tr = 0; tr < tracks.length; tr++) {
			const collides = tracks[tr].some((o) => !(loop.from <= o.to || loop.to >= o.from));
			if (!collides) {
				assigned = tr;
				break;
			}
		}
		if (assigned === -1) {
			assigned = tracks.length;
			tracks.push([]);
		}
		tracks[assigned].push(loop);
		loop.track = assigned;
	}
	return tracks.length;
}

function renderSvg(flow, themeName) {
	const t = THEMES[themeName];
	const PAD_X = 24;
	const GAP_X = 26;
	const CARD_H = 54;
	const MEMBER_H = 44;
	const MEMBER_GAP = 8;
	const GROUP_HEAD_H = 30;
	const GROUP_PAD = 10;
	const DONE_W = 54;
	const DONE_H = 24;

	const boxes = flow.nodes.map((node) => {
		if (node.kind === 'group') {
			const maxMemberW = Math.max(
				...node.members.map((m) => Math.max(textW(m.name, 7.8), textW('Chosen when run', 6.6)) + 84)
			);
			const w = Math.max(204, Math.min(310, Math.max(maxMemberW, textW(node.name, 7.8) + 36)));
			const h =
				GROUP_HEAD_H +
				node.members.length * MEMBER_H +
				(node.members.length - 1) * MEMBER_GAP +
				GROUP_PAD;
			return { node, w, h };
		}
		const tag = TAG_LABEL[node.kind];
		const tagW = textW(tag, 6.6) + 16;
		const sub = cardSub(node);
		const leftW = Math.max(textW(node.name, 8.0), textW(sub, 6.6));
		const w = Math.max(164, Math.min(320, leftW + tagW + 44));
		return { node, w, h: CARD_H, tag, tagW, sub };
	});

	const maxNodeH = Math.max(...boxes.map((b) => b.h));

	// Split way-backs just like Dockazor's FlowDrawing:
	// - Agent / Command / Group way-backs on TOP in --accent
	// - Human Check way-backs on BOTTOM in --text-warn
	const idToIndex = new Map(boxes.map((b, i) => [b.node.id, i]));
	const topLoops = [];
	const bottomLoops = [];
	for (let i = 0; i < boxes.length; i++) {
		const wb = boxes[i].node.wayBack;
		if (!wb) continue;
		const toIdx = idToIndex.get(wb.to);
		if (toIdx === undefined || toIdx >= i) continue;
		const item = {
			from: i,
			to: toIdx,
			max: wb.max,
			span: i - toIdx,
			side: boxes[i].node.kind === 'approval' ? 'bottom' : 'top'
		};
		if (item.side === 'top') topLoops.push(item);
		else bottomLoops.push(item);
	}

	const topTrackCount = assignTracks(topLoops);
	const bottomTrackCount = assignTracks(bottomLoops);

	const TRACK_STEP = 34;
	const TOP_PAD = topTrackCount > 0 ? 22 + topTrackCount * TRACK_STEP + 14 : 22;
	const BOT_PAD = bottomTrackCount > 0 ? 22 + bottomTrackCount * TRACK_STEP + 14 : 22;

	const centerY = TOP_PAD + maxNodeH / 2;
	const totalH = TOP_PAD + maxNodeH + BOT_PAD;

	let cursorX = PAD_X;
	for (const b of boxes) {
		b.x = cursorX;
		b.y = centerY - b.h / 2;
		b.cx = b.x + b.w / 2;
		b.top = b.y;
		b.bottom = b.y + b.h;
		cursorX += b.w + GAP_X;
	}
	const doneX = cursorX;
	const doneY = centerY - DONE_H / 2;
	const totalW = doneX + DONE_W + PAD_X;

	const fontSans = `-apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', Helvetica, Arial, sans-serif`;
	const patId = `dots-${themeName}`;
	const parts = [];

	parts.push(
		`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${totalW} ${totalH}" width="${totalW}" height="${totalH}" role="img" aria-label="${esc(flow.name)} flow diagram">`
	);
	parts.push(`<title>${esc(flow.name)}</title>`);
	parts.push(
		`<defs>
  <pattern id="${patId}" width="16" height="16" patternUnits="userSpaceOnUse">
    <circle cx="8" cy="8" r="0.9" fill="${t.dot}"/>
  </pattern>
  <marker id="arr-fwd" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
    <path d="M1 1.2 L7 4 L1 6.8" fill="none" stroke="${t.grey3}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
  </marker>
  <marker id="arr-accent" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
    <path d="M1 1.2 L7 4 L1 6.8" fill="none" stroke="${t.accent}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
  </marker>
  <marker id="arr-warn" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
    <path d="M1 1.2 L7 4 L1 6.8" fill="none" stroke="${t.warn}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
  </marker>
</defs>`
	);

	// Canvas frame with Dockazor's 16 px dot grid (FlowGrid.tsx).
	parts.push(
		`<rect x="0.5" y="0.5" width="${totalW - 1}" height="${totalH - 1}" rx="14" fill="${t.bg}" stroke="${t.frame}"/>`
	);
	parts.push(
		`<rect x="1" y="1" width="${totalW - 2}" height="${totalH - 2}" rx="13.5" fill="url(#${patId})"/>`
	);

	// Main forward lines (including into Done pill).
	for (let i = 0; i < boxes.length; i++) {
		const a = boxes[i];
		const nextX = i < boxes.length - 1 ? boxes[i + 1].x : doneX;
		parts.push(
			`<line x1="${a.x + a.w + 1}" y1="${centerY}" x2="${nextX - 2}" y2="${centerY}" stroke="${t.grey3}" stroke-width="1.5" marker-end="url(#arr-fwd)"/>`
		);
	}

	// Render way-back arcs + real Dockazor .flow-way cards.
	function drawLoops(loops, side) {
		const departCounts = new Map();
		const arriveCounts = new Map();
		for (const l of loops) {
			departCounts.set(l.from, (departCounts.get(l.from) ?? 0) + 1);
			arriveCounts.set(l.to, (arriveCounts.get(l.to) ?? 0) + 1);
		}
		const departSeen = new Map();
		const arriveSeen = new Map();

		for (const loop of loops) {
			const fromBox = boxes[loop.from];
			const toBox = boxes[loop.to];
			const dIdx = departSeen.get(loop.from) ?? 0;
			departSeen.set(loop.from, dIdx + 1);
			const aIdx = arriveSeen.get(loop.to) ?? 0;
			arriveSeen.set(loop.to, aIdx + 1);
			const dTotal = departCounts.get(loop.from);
			const aTotal = arriveCounts.get(loop.to);

			const startX = fromBox.cx + (dIdx - (dTotal - 1) / 2) * 14;
			const endX = toBox.cx + ((aTotal - 1) / 2 - aIdx) * 14;
			const isTop = side === 'top';
			const stroke = isTop ? t.accent : t.warn;
			const cardBg = isTop ? t.elevated : t.warnTint;
			const marker = isTop ? 'url(#arr-accent)' : 'url(#arr-warn)';

			const r = 10;
			let railY;
			let d;
			if (isTop) {
				railY = TOP_PAD - 20 - loop.track * TRACK_STEP;
				const startY = fromBox.top - 1;
				const endY = toBox.top - 3;
				d = [
					`M ${startX} ${startY}`,
					`L ${startX} ${railY + r}`,
					`Q ${startX} ${railY} ${startX - r} ${railY}`,
					`L ${endX + r} ${railY}`,
					`Q ${endX} ${railY} ${endX} ${railY + r}`,
					`L ${endX} ${endY}`
				].join(' ');
			} else {
				railY = TOP_PAD + maxNodeH + 22 + loop.track * TRACK_STEP;
				const startY = fromBox.bottom + 1;
				const endY = toBox.bottom + 3;
				d = [
					`M ${startX} ${startY}`,
					`L ${startX} ${railY - r}`,
					`Q ${startX} ${railY} ${startX - r} ${railY}`,
					`L ${endX + r} ${railY}`,
					`Q ${endX} ${railY} ${endX} ${railY - r}`,
					`L ${endX} ${endY}`
				].join(' ');
			}

			parts.push(
				`<path d="${d}" fill="none" stroke="${stroke}" stroke-width="1.5" stroke-dasharray="4 3" stroke-linejoin="round" marker-end="${marker}"/>`
			);

			const label = `Way Back · at most ${loop.max}`;
			const cardW = Math.max(118, textW(label, 6.2) + 18);
			const cardH = 22;
			const midX = (startX + endX) / 2;
			parts.push(
				`<rect x="${midX - cardW / 2}" y="${railY - cardH / 2}" width="${cardW}" height="${cardH}" rx="11" fill="${cardBg}" stroke="${stroke}" stroke-width="0.75"/>`
			);
			parts.push(
				`<text x="${midX}" y="${railY + 3.8}" text-anchor="middle" font-family="${fontSans}" font-size="11" font-weight="500" fill="${stroke}">${esc(label)}</text>`
			);
		}
	}

	drawLoops(topLoops, 'top');
	drawLoops(bottomLoops, 'bottom');

	// Render step cards and Side-by-Side groups (exact FlowDrawing.tsx anatomy).
	for (const b of boxes) {
		const { node, x, y, w, h } = b;
		if (node.kind === 'group') {
			parts.push(
				`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${t.accentTint}" stroke="${t.hairlineStrong}" stroke-width="1.5"/>`
			);
			parts.push(
				`<text x="${x + 14}" y="${y + 20}" font-family="${fontSans}" font-size="12" font-weight="600" fill="${t.accent}">${esc(node.name)}</text>`
			);
			let my = y + GROUP_HEAD_H;
			for (const m of node.members) {
				const mx = x + GROUP_PAD;
				const mw = w - GROUP_PAD * 2;
				const tagW = textW('Agent', 6.2) + 14;
				parts.push(
					`<rect x="${mx}" y="${my}" width="${mw}" height="${MEMBER_H}" rx="10" fill="${t.elevated}" stroke="${t.hairlineStrong}" stroke-width="0.75"/>`
				);
				parts.push(
					`<text x="${mx + 12}" y="${my + 19}" font-family="${fontSans}" font-size="12.5" font-weight="600" fill="${t.text1}">${esc(m.name)}</text>`
				);
				parts.push(
					`<text x="${mx + 12}" y="${my + 34}" font-family="${fontSans}" font-size="11" font-weight="400" fill="${t.text2}">Chosen when run</text>`
				);
				const tx = mx + mw - tagW - 10;
				const ty = my + (MEMBER_H - 18) / 2;
				parts.push(
					`<rect x="${tx}" y="${ty}" width="${tagW}" height="18" rx="6" fill="none" stroke="${t.hairlineStrong}" stroke-width="0.75"/>`
				);
				parts.push(
					`<text x="${tx + tagW / 2}" y="${ty + 12.5}" text-anchor="middle" font-family="${fontSans}" font-size="10.5" font-weight="500" fill="${t.text2}">Agent</text>`
				);
				my += MEMBER_H + MEMBER_GAP;
			}
			continue;
		}

		const isCheck = node.kind === 'approval';
		const fill = isCheck ? t.warnTint : t.elevated;
		const stroke = isCheck ? t.warn : t.hairlineStrong;
		const tagColor = isCheck ? t.warn : t.text2;
		const tagStroke = isCheck ? t.warn : t.hairlineStrong;

		parts.push(
			`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${fill}" stroke="${stroke}" stroke-width="0.75"/>`
		);
		parts.push(
			`<text x="${x + 12}" y="${y + 23}" font-family="${fontSans}" font-size="13" font-weight="600" fill="${t.text1}">${esc(node.name)}</text>`
		);
		parts.push(
			`<text x="${x + 12}" y="${y + 40}" font-family="${fontSans}" font-size="11.5" font-weight="400" fill="${t.text2}">${esc(b.sub)}</text>`
		);
		const tx = x + w - b.tagW - 10;
		const ty = y + (h - 19) / 2;
		parts.push(
			`<rect x="${tx}" y="${ty}" width="${b.tagW}" height="19" rx="6" fill="none" stroke="${tagStroke}" stroke-width="0.75" opacity="${isCheck ? '0.65' : '1'}"/>`
		);
		parts.push(
			`<text x="${tx + b.tagW / 2}" y="${ty + 13}" text-anchor="middle" font-family="${fontSans}" font-size="10.5" font-weight="500" fill="${tagColor}">${esc(b.tag)}</text>`
		);
	}

	// Done end capsule (.flow-end).
	parts.push(
		`<rect x="${doneX}" y="${doneY}" width="${DONE_W}" height="${DONE_H}" rx="12" fill="${t.elevated}" stroke="${t.hairlineStrong}" stroke-width="0.75"/>`
	);
	parts.push(
		`<text x="${doneX + DONE_W / 2}" y="${doneY + 15.5}" text-anchor="middle" font-family="${fontSans}" font-size="11.5" font-weight="500" fill="${t.text2}">Done</text>`
	);

	parts.push('</svg>\n');
	return parts.join('\n');
}

function parseAutomationMd(raw) {
	const name = /^# (.+)$/m.exec(raw)?.[1]?.trim() ?? 'Automation';
	const field = (label) => {
		const m = new RegExp(`^- \\*\\*${label}:\\*\\*\\s*(.+)$`, 'm').exec(raw);
		return m ? m[1].replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').trim() : '';
	};
	return {
		name,
		trigger: field('Trigger'),
		guards: field('Guards'),
		runs: field('Runs'),
		mode: field('Mode')
	};
}

function renderAutomationSvg(auto, themeName) {
	const t = THEMES[themeName];
	const PAD_X = 24;
	const PAD_Y = 22;
	const GAP_X = 26;
	const CARD_H = 54;
	const END_H = 26;

	const split = (val) => {
		const idx = val.indexOf('·');
		if (idx === -1) return [val.trim(), ''];
		return [val.slice(0, idx).trim(), val.slice(idx + 1).trim()];
	};

	const [trigTitle, trigSub] = split(auto.trigger);
	const [runsKind, runsName] = split(auto.runs);
	const cards = [
		{ title: trigTitle, sub: trigSub || 'Trigger', tag: 'Trigger', accent: 'accent' },
		{ title: auto.guards, sub: 'Before start', tag: 'Guards', accent: 'neutral' },
		{ title: runsName || runsKind, sub: runsKind ? `${runsKind} run` : 'Action', tag: runsKind || 'Run', accent: 'neutral' }
	];

	const boxes = cards.map((c) => {
		const tagW = textW(c.tag, 6.6) + 16;
		const leftW = Math.max(textW(c.title, 7.9), textW(c.sub, 6.6));
		const w = Math.max(176, Math.min(340, leftW + tagW + 44));
		return { ...c, tagW, w, h: CARD_H };
	});

	const modeLabel = auto.mode || 'New worktree';
	const modeW = Math.max(96, textW(modeLabel, 6.8) + 24);

	let cursorX = PAD_X;
	const centerY = PAD_Y + CARD_H / 2;
	for (const b of boxes) {
		b.x = cursorX;
		b.y = PAD_Y;
		cursorX += b.w + GAP_X;
	}
	const endX = cursorX;
	const endY = centerY - END_H / 2;
	const totalW = endX + modeW + PAD_X;
	const totalH = PAD_Y * 2 + CARD_H;

	const fontSans = `-apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', Helvetica, Arial, sans-serif`;
	const patId = `adots-${themeName}`;
	const parts = [];

	parts.push(
		`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${totalW} ${totalH}" width="${totalW}" height="${totalH}" role="img" aria-label="${esc(auto.name)} automation diagram">`
	);
	parts.push(`<title>${esc(auto.name)}</title>`);
	parts.push(
		`<defs>
  <pattern id="${patId}" width="16" height="16" patternUnits="userSpaceOnUse">
    <circle cx="8" cy="8" r="0.9" fill="${t.dot}"/>
  </pattern>
  <marker id="arr-fwd" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
    <path d="M1 1.2 L7 4 L1 6.8" fill="none" stroke="${t.grey3}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
  </marker>
</defs>`
	);
	parts.push(
		`<rect x="0.5" y="0.5" width="${totalW - 1}" height="${totalH - 1}" rx="14" fill="${t.bg}" stroke="${t.frame}"/>`
	);
	parts.push(
		`<rect x="1" y="1" width="${totalW - 2}" height="${totalH - 2}" rx="13.5" fill="url(#${patId})"/>`
	);

	for (let i = 0; i < boxes.length; i++) {
		const a = boxes[i];
		const nextX = i < boxes.length - 1 ? boxes[i + 1].x : endX;
		parts.push(
			`<line x1="${a.x + a.w + 1}" y1="${centerY}" x2="${nextX - 2}" y2="${centerY}" stroke="${t.grey3}" stroke-width="1.5" marker-end="url(#arr-fwd)"/>`
		);
	}

	for (const b of boxes) {
		const isTrig = b.accent === 'accent';
		const fill = isTrig ? t.accentTint : t.elevated;
		const stroke = isTrig ? t.accent : t.hairlineStrong;
		const tagColor = isTrig ? t.accent : t.text2;
		const tagStroke = isTrig ? t.accent : t.hairlineStrong;

		parts.push(
			`<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="12" fill="${fill}" stroke="${stroke}" stroke-width="0.75"/>`
		);
		parts.push(
			`<text x="${b.x + 12}" y="${b.y + 23}" font-family="${fontSans}" font-size="13" font-weight="600" fill="${t.text1}">${esc(b.title)}</text>`
		);
		parts.push(
			`<text x="${b.x + 12}" y="${b.y + 40}" font-family="${fontSans}" font-size="11.5" font-weight="400" fill="${t.text2}">${esc(b.sub)}</text>`
		);
		const tx = b.x + b.w - b.tagW - 10;
		const ty = b.y + (b.h - 19) / 2;
		parts.push(
			`<rect x="${tx}" y="${ty}" width="${b.tagW}" height="19" rx="6" fill="none" stroke="${tagStroke}" stroke-width="0.75" opacity="${isTrig ? '0.7' : '1'}"/>`
		);
		parts.push(
			`<text x="${tx + b.tagW / 2}" y="${ty + 13}" text-anchor="middle" font-family="${fontSans}" font-size="10.5" font-weight="500" fill="${tagColor}">${esc(b.tag)}</text>`
		);
	}

	const isReview = modeLabel.toLowerCase().includes('review');
	parts.push(
		`<rect x="${endX}" y="${endY}" width="${modeW}" height="${END_H}" rx="13" fill="${isReview ? t.warnTint : t.elevated}" stroke="${isReview ? t.warn : t.hairlineStrong}" stroke-width="0.75"/>`
	);
	parts.push(
		`<text x="${endX + modeW / 2}" y="${endY + 16.5}" text-anchor="middle" font-family="${fontSans}" font-size="11.5" font-weight="500" fill="${isReview ? t.warn : t.text2}">${esc(modeLabel)}</text>`
	);

	parts.push('</svg>\n');
	return parts.join('\n');
}

const checkOnly = process.argv.includes('--check');
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const flowFiles = walk(path.join(root, 'flows'));
const autoDir = path.join(root, 'automations');
const autoFiles = existsSync(autoDir)
	? readdirSync(autoDir)
			.filter((f) => f.endsWith('.md'))
			.sort()
			.map((f) => path.join(autoDir, f))
	: [];
const outDir = path.join(root, 'diagrams');
if (!checkOnly) mkdirSync(outDir, { recursive: true });

let stale = 0;
let generated = 0;

for (const file of flowFiles) {
	const slug = path.basename(file, '.dockazor-flow');
	const flow = parseFlowSimple(readFileSync(file, 'utf8'));
	for (const theme of ['light', 'dark']) {
		const target = path.join(outDir, `${slug}-${theme}.svg`);
		const svg = renderSvg(flow, theme);
		if (checkOnly) {
			if (!existsSync(target) || readFileSync(target, 'utf8') !== svg) {
				console.error(`STALE ${path.relative(root, target)}`);
				stale += 1;
			}
		} else {
			writeFileSync(target, svg, 'utf8');
			generated += 1;
		}
	}
}

for (const file of autoFiles) {
	const slug = path.basename(file, '.md');
	const auto = parseAutomationMd(readFileSync(file, 'utf8'));
	for (const theme of ['light', 'dark']) {
		const target = path.join(outDir, `automation-${slug}-${theme}.svg`);
		const svg = renderAutomationSvg(auto, theme);
		if (checkOnly) {
			if (!existsSync(target) || readFileSync(target, 'utf8') !== svg) {
				console.error(`STALE ${path.relative(root, target)}`);
				stale += 1;
			}
		} else {
			writeFileSync(target, svg, 'utf8');
			generated += 1;
		}
	}
}

if (checkOnly) {
	if (stale > 0) {
		console.error(`\n${stale} diagram(s) out of date. Run: node scripts/render-diagrams.mjs`);
		process.exit(1);
	}
	console.log(`All ${(flowFiles.length + autoFiles.length) * 2} diagrams are up to date.`);
} else {
	console.log(`Generated ${generated} SVG diagrams in diagrams/.`);
}
