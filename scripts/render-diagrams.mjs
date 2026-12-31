#!/usr/bin/env node
// Generates clean light & dark SVG step-graph diagrams for every `.dockazor-flow`
// file under `flows/`. Run with `--check` in CI to verify diagrams stay in sync.
import { mkdirSync, readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';

const HEADER = 'dockazor-flow: 1\n';
const WAY_BACK_RE = /^to ([a-z0-9][a-z0-9-]*), at most (\d+)$/;

const THEMES = {
	light: {
		bg: '#fafafa',
		frame: '#e6e6ea',
		card: '#ffffff',
		cardStroke: '#d2d2d7',
		groupBg: '#f2f6fc',
		groupStroke: '#b9d4f4',
		groupMemberBg: '#ffffff',
		groupMemberStroke: '#cfe0f5',
		checkBg: '#fdf6ea',
		checkStroke: '#e8c488',
		cmdBg: '#f5f5f7',
		cmdStroke: '#d2d2d7',
		ink: '#1d1d1f',
		muted: '#6e6e73',
		accent: '#0867ce',
		checkInk: '#9a4f00',
		checkDot: '#e08b14',
		arrow: '#8e8e93',
		wayBack: '#c44a0c',
		wayBackBg: '#fdf3ec',
		wayBackStroke: '#f2c4a6',
		pillBg: '#f0f0f3',
		pillInk: '#424245'
	},
	dark: {
		bg: '#111215',
		frame: '#2d2e33',
		card: '#1a1b1f',
		cardStroke: '#34363d',
		groupBg: '#151c28',
		groupStroke: '#2b4366',
		groupMemberBg: '#1c2330',
		groupMemberStroke: '#334d73',
		checkBg: '#241d12',
		checkStroke: '#5c431e',
		cmdBg: '#1c1d22',
		cmdStroke: '#383a42',
		ink: '#f5f5f7',
		muted: '#a1a1a8',
		accent: '#5aa9ff',
		checkInk: '#f5b95b',
		checkDot: '#f29a0e',
		arrow: '#7c7d85',
		wayBack: '#ff9a4d',
		wayBackBg: '#2b1b12',
		wayBackStroke: '#6b3a1d',
		pillBg: '#24252a',
		pillInk: '#d1d1d6'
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
				wayBack,
				members: n.children.map((c) => ({ id: c.fields.get('id') ?? '', name: c.name }))
			};
		})
	};
}

function estimateWidth(text, charPx = 7.4) {
	return Math.ceil(text.length * charPx);
}

function renderSvg(flow, themeName) {
	const t = THEMES[themeName];
	const PAD_X = 24;
	const PAD_TOP = 20;
	const GAP_X = 28;
	const STEP_H = 54;
	const MEMBER_H = 34;
	const MEMBER_GAP = 8;
	const GROUP_HEAD_H = 30;
	const GROUP_PAD = 10;

	const boxes = flow.nodes.map((node) => {
		if (node.kind === 'group') {
			const maxLabel = Math.max(
				estimateWidth(node.name, 7.2) + 28,
				...node.members.map((m) => estimateWidth(m.name, 7.1) + 40)
			);
			const w = Math.max(156, Math.min(230, maxLabel));
			const h =
				GROUP_HEAD_H +
				node.members.length * MEMBER_H +
				(node.members.length - 1) * MEMBER_GAP +
				GROUP_PAD;
			return { node, w, h };
		}
		const w = Math.max(118, Math.min(188, estimateWidth(node.name, 7.5) + 32));
		return { node, w, h: STEP_H };
	});

	const maxNodeH = Math.max(...boxes.map((b) => b.h));
	const centerY = PAD_TOP + maxNodeH / 2;

	let cursorX = PAD_X;
	const idToIndex = new Map();
	for (let i = 0; i < boxes.length; i++) {
		const b = boxes[i];
		b.x = cursorX;
		b.y = centerY - b.h / 2;
		b.cx = b.x + b.w / 2;
		b.bottom = b.y + b.h;
		idToIndex.set(b.node.id, i);
		cursorX += b.w + GAP_X;
	}
	const totalW = cursorX - GAP_X + PAD_X;

	// Compute way-back loop tracks sorted by span so nested loops never overlap.
	const loops = [];
	for (let i = 0; i < boxes.length; i++) {
		const wb = boxes[i].node.wayBack;
		if (!wb) continue;
		const toIdx = idToIndex.get(wb.to);
		if (toIdx === undefined || toIdx >= i) continue;
		loops.push({ from: i, to: toIdx, max: wb.max, span: i - toIdx });
	}
	loops.sort((a, b) => a.span - b.span || a.from - b.from);

	// Assign vertical tracks without horizontal collision.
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

	const TRACK_BASE = PAD_TOP + maxNodeH + 22;
	const TRACK_STEP = 28;
	const totalH =
		tracks.length > 0 ? TRACK_BASE + (tracks.length - 1) * TRACK_STEP + 24 : PAD_TOP + maxNodeH + 20;

	// Slight x-offset if multiple loops depart from or arrive at the same node.
	const departCounts = new Map();
	const arriveCounts = new Map();
	for (const loop of loops) {
		departCounts.set(loop.from, (departCounts.get(loop.from) ?? 0) + 1);
		arriveCounts.set(loop.to, (arriveCounts.get(loop.to) ?? 0) + 1);
	}
	const departSeen = new Map();
	const arriveSeen = new Map();

	const parts = [];
	parts.push(
		`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${totalW} ${totalH}" width="${totalW}" height="${totalH}" role="img" aria-label="${esc(flow.name)} flow diagram">`
	);
	parts.push(`<title>${esc(flow.name)}</title>`);
	parts.push(
		`<defs>
  <marker id="arrow-fwd" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
    <path d="M0.5 1 L7 4 L0.5 7 Z" fill="${t.arrow}"/>
  </marker>
  <marker id="arrow-back" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
    <path d="M0.5 1 L7 4 L0.5 7 Z" fill="${t.wayBack}"/>
  </marker>
</defs>`
	);
	parts.push(
		`<rect x="0.5" y="0.5" width="${totalW - 1}" height="${totalH - 1}" rx="12" fill="${t.bg}" stroke="${t.frame}"/>`
	);

	const fontSans = `-apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', Helvetica, Arial, sans-serif`;

	// Forward connectors between consecutive main-line nodes.
	for (let i = 0; i < boxes.length - 1; i++) {
		const a = boxes[i];
		const b = boxes[i + 1];
		const x1 = a.x + a.w + 2;
		const x2 = b.x - 3;
		parts.push(
			`<line x1="${x1}" y1="${centerY}" x2="${x2}" y2="${centerY}" stroke="${t.arrow}" stroke-width="1.5" marker-end="url(#arrow-fwd)"/>`
		);
	}

	// Way-back loops (drawn behind or cleanly below nodes).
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
		// Inner (shorter-span) loops arrive further right so outer loops wrap cleanly with zero crossings.
		const endX = toBox.cx + ((aTotal - 1) / 2 - aIdx) * 14;
		const startY = fromBox.bottom + 1;
		const endY = toBox.bottom + 4;
		const railY = TRACK_BASE + loop.track * TRACK_STEP;
		const r = 8;

		const d = [
			`M ${startX} ${startY}`,
			`L ${startX} ${railY - r}`,
			`Q ${startX} ${railY} ${startX - r} ${railY}`,
			`L ${endX + r} ${railY}`,
			`Q ${endX} ${railY} ${endX} ${railY - r}`,
			`L ${endX} ${endY}`
		].join(' ');

		parts.push(
			`<path d="${d}" fill="none" stroke="${t.wayBack}" stroke-width="1.5" stroke-dasharray="4 3.5" marker-end="url(#arrow-back)"/>`
		);

		const midX = (startX + endX) / 2;
		const label = `at most ${loop.max}`;
		const pillW = Math.max(54, estimateWidth(label, 6.2) + 14);
		const pillH = 17;
		parts.push(
			`<rect x="${midX - pillW / 2}" y="${railY - pillH / 2}" width="${pillW}" height="${pillH}" rx="8.5" fill="${t.wayBackBg}" stroke="${t.wayBackStroke}"/>`
		);
		parts.push(
			`<text x="${midX}" y="${railY + 3.5}" text-anchor="middle" font-family="${fontSans}" font-size="10" font-weight="600" fill="${t.wayBack}">${esc(label)}</text>`
		);
	}

	// Nodes.
	for (const b of boxes) {
		const { node, x, y, w, h } = b;
		if (node.kind === 'group') {
			parts.push(
				`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${t.groupBg}" stroke="${t.groupStroke}" stroke-dasharray="4 3"/>`
			);
			parts.push(
				`<circle cx="${x + 13}" cy="${y + 15}" r="3" fill="${t.accent}"/>` +
					`<circle cx="${x + 20}" cy="${y + 15}" r="3" fill="${t.accent}" opacity="0.5"/>`
			);
			parts.push(
				`<text x="${x + 29}" y="${y + 19}" font-family="${fontSans}" font-size="11" font-weight="600" fill="${t.accent}">${esc(node.name)}</text>`
			);
			let my = y + GROUP_HEAD_H;
			for (const m of node.members) {
				const mx = x + GROUP_PAD;
				const mw = w - GROUP_PAD * 2;
				parts.push(
					`<rect x="${mx}" y="${my}" width="${mw}" height="${MEMBER_H}" rx="7" fill="${t.groupMemberBg}" stroke="${t.groupMemberStroke}"/>`
				);
				parts.push(
					`<text x="${mx + mw / 2}" y="${my + 21}" text-anchor="middle" font-family="${fontSans}" font-size="12" font-weight="500" fill="${t.ink}">${esc(m.name)}</text>`
				);
				my += MEMBER_H + MEMBER_GAP;
			}
			continue;
		}

		const isCheck = node.kind === 'approval';
		const isCmd = node.kind === 'command';
		const fill = isCheck ? t.checkBg : isCmd ? t.cmdBg : t.card;
		const stroke = isCheck ? t.checkStroke : isCmd ? t.cmdStroke : t.cardStroke;
		const tag = isCheck ? 'YOUR CHECK' : isCmd ? 'COMMAND' : 'AGENT';
		const tagColor = isCheck ? t.checkInk : t.muted;
		const dotColor = isCheck ? t.checkDot : isCmd ? t.muted : t.accent;

		parts.push(
			`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${fill}" stroke="${stroke}"/>`
		);
		parts.push(`<circle cx="${x + 13}" cy="${y + 16}" r="2.75" fill="${dotColor}"/>`);
		parts.push(
			`<text x="${x + 21}" y="${y + 19}" font-family="${fontSans}" font-size="9" font-weight="600" letter-spacing="0.06em" fill="${tagColor}">${tag}</text>`
		);
		parts.push(
			`<text x="${x + 12}" y="${y + 39}" font-family="${fontSans}" font-size="12.5" font-weight="600" fill="${t.ink}">${esc(node.name)}</text>`
		);
	}

	parts.push('</svg>\n');
	return parts.join('\n');
}

const checkOnly = process.argv.includes('--check');
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const flowFiles = walk(path.join(root, 'flows'));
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

if (checkOnly) {
	if (stale > 0) {
		console.error(`\n${stale} diagram(s) out of date. Run: node scripts/render-diagrams.mjs`);
		process.exit(1);
	}
	console.log(`All ${flowFiles.length * 2} flow diagrams are up to date.`);
} else {
	console.log(`Generated ${generated} SVG diagrams in diagrams/.`);
}
