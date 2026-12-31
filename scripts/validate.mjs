#!/usr/bin/env node
// Standalone validator for `.dockazor-flow` files in github.com/dockazor/agent-presets.
// Checks header, canonical structure, step IDs, way-back bounds/ordering,
// forbidden fields, secret-like tokens, hidden Unicode characters, and file size.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';

const MAX_BYTES = 1024 * 1024;
const HEADER = 'dockazor-flow: 1\n';
const ID_RE = /^[a-z0-9][a-z0-9-]{0,39}$/;
const WAY_BACK_RE = /^to ([a-z0-9][a-z0-9-]*), at most (\d+)$/;
const SECRET_PATTERNS = [
	/-----BEGIN [A-Z ]*PRIVATE KEY-----/,
	/\bBearer\s+[A-Za-z0-9._-]{16,}\b/i,
	/\b(sk-[A-Za-z0-9]{20,}|ghp_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{20,}|AKIA[0-9A-Z]{16})\b/,
	/\b(?:password|secret|api[_-]?key|token)\s*[:=]\s*['"]?[A-Za-z0-9_\-.]{12,}/i
];
const HIDDEN_RE = /[\u200B-\u200F\u202A-\u202E\u2060-\u2069\uFEFF]/;
const HOME_PATH_RE = /(?:^|\s)(?:\/Users\/|\/home\/|C:\\Users\\|~\/)/;

function walk(dir) {
	const out = [];
	for (const entry of readdirSync(dir, { withFileTypes: true })) {
		const full = path.join(dir, entry.name);
		if (entry.isDirectory()) out.push(...walk(full));
		else if (entry.name.endsWith('.dockazor-flow')) out.push(full);
	}
	return out.sort();
}

function validateFile(filePath) {
	const errors = [];
	const buf = readFileSync(filePath);
	if (buf.length > MAX_BYTES) errors.push(`exceeds 1 MB (${buf.length} bytes)`);
	if (buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf) errors.push('contains UTF-8 BOM');

	const raw = buf.toString('utf8');
	if (raw.includes('\r')) errors.push('use LF line endings (no CR)');
	if (HIDDEN_RE.test(raw)) errors.push('contains hidden Unicode characters');
	for (const re of SECRET_PATTERNS) {
		if (re.test(raw)) errors.push(`matches secret pattern ${re}`);
	}
	if (HOME_PATH_RE.test(raw)) errors.push('mentions a personal home directory path');

	if (!raw.startsWith(HEADER)) {
		errors.push('must begin with "dockazor-flow: 1"');
		return errors;
	}

	const lines = raw.slice(HEADER.length).split('\n');
	if (lines.at(-1) !== '') errors.push('must end with a trailing newline');
	if (lines[0] !== 'version: 1') errors.push('line 2 must be "version: 1"');

	let i = 1;
	if (lines[i] === 'goal: optional') i += 1;
	if (lines[i] !== '') errors.push('blank line required before "# <Flow Name>"');
	i += 1;

	const title = /^# (.+)$/.exec(lines[i] ?? '');
	if (!title) {
		errors.push('missing "# <Flow Name>" heading');
		return errors;
	}
	if (title[1].length > 60) errors.push('flow name exceeds 60 characters');

	const nodes = [];
	const seenIds = new Set();
	let current = null;
	let parent = null;

	for (let lineNo = i + 2; lineNo <= lines.length; lineNo++) {
		const line = lines[lineNo - 1];
		if (line === '') continue;

		const h = /^(#{2,3}) (.+)$/.exec(line);
		if (h) {
			const level = h[1].length;
			const node = {
				level,
				name: h[2].trim(),
				line: lineNo + 1,
				fields: new Map(),
				children: []
			};
			if (level === 2) {
				nodes.push(node);
				parent = node;
			} else {
				if (!parent) errors.push(`line ${lineNo + 1}: ### without parent ##`);
				else parent.children.push(node);
			}
			current = node;
			continue;
		}

		if (!current) {
			errors.push(`line ${lineNo + 1}: unexpected line before first step`);
			continue;
		}

		const kv = /^([a-z]+(?: [a-z]+)*):(.*)$/.exec(line);
		if (!kv) {
			errors.push(`line ${lineNo + 1}: expected "key: value", got "${line.slice(0, 40)}"`);
			continue;
		}
		const key = kv[1];
		const val = kv[2].trim();
		if (current.fields.has(key)) errors.push(`line ${lineNo + 1}: duplicate key "${key}:"`);

		if (key === 'brief' && val === '') {
			const block = [];
			while (lineNo < lines.length) {
				const next = lines[lineNo];
				if (next.startsWith('    ')) {
					block.push(next.slice(4));
					lineNo += 1;
				} else if (next === '') {
					// Look ahead: blank line belongs to brief only if followed by indented line.
					let look = lineNo + 1;
					while (look < lines.length && lines[look] === '') look += 1;
					if (look < lines.length && lines[look].startsWith('    ')) {
						block.push('');
						lineNo += 1;
					} else break;
				} else break;
			}
			const briefText = block.join('\n');
			if (briefText.length > 20000) errors.push(`step "${current.name}": brief exceeds 20,000 chars`);
			current.fields.set('brief', briefText);
			continue;
		}
		current.fields.set(key, val);
	}

	if (nodes.length === 0) {
		errors.push('flow must have at least one step');
		return errors;
	}

	const mainIds = [];
	const validateStep = (node, isMember) => {
		const id = node.fields.get('id');
		if (!id || !ID_RE.test(id)) errors.push(`step "${node.name}": invalid or missing id`);
		else if (seenIds.has(id)) errors.push(`duplicate step id "${id}"`);
		else seenIds.add(id);

		const isGroup = node.children.length > 0;
		const isCommand = node.fields.has('run');
		const isApproval = node.fields.has('ask');
		const isAgent = !isGroup && !isCommand && !isApproval;

		if (isMember && !isAgent) errors.push(`member "${node.name}": side-by-side members must be agent steps`);
		if (isMember && (node.fields.has('way back') || node.fields.has('when'))) {
			errors.push(`member "${node.name}": side-by-side members cannot define way back`);
		}
		if (isGroup && node.children.length < 2) {
			errors.push(`group "${node.name}": side-by-side block must have at least 2 members`);
		}
		if (isAgent) {
			if (!node.fields.has('agent')) errors.push(`step "${node.name}": missing "agent:"`);
			if (node.fields.has('account')) errors.push(`step "${node.name}": "account:" is not allowed in shared flows`);
			if (node.fields.get('level') !== 'ask') errors.push(`step "${node.name}": shared flows require "level: ask"`);
		}
		if (node.fields.has('way back')) {
			const m = WAY_BACK_RE.exec(node.fields.get('way back'));
			if (!m) errors.push(`step "${node.name}": invalid way back syntax`);
			else {
				const target = m[1];
				const max = Number(m[2]);
				if (max < 1 || max > 99) errors.push(`step "${node.name}": way back max must be 1..99`);
				if (!mainIds.includes(target)) errors.push(`step "${node.name}": way back target "${target}" must be an earlier step`);
			}
			if ((isAgent || isGroup) && !node.fields.has('when')) {
				errors.push(`step "${node.name}": agent/group way back requires "when:"`);
			}
			if ((isCommand || isApproval) && node.fields.has('when')) {
				errors.push(`step "${node.name}": command/approval way back must not have "when:"`);
			}
		} else if (node.fields.has('when')) {
			errors.push(`step "${node.name}": "when:" requires "way back:"`);
		}
		const whenVal = node.fields.get('when');
		if (whenVal && whenVal.length > 200) errors.push(`step "${node.name}": "when:" exceeds 200 chars`);

		for (const child of node.children) validateStep(child, true);
		if (!isMember && id) mainIds.push(id);
	};

	const first = nodes[0];
	if (first.fields.has('run') || first.fields.has('ask') || first.children.length > 0) {
		errors.push('first step must be a single agent step');
	}
	const loops = [];
	for (let idx = 0; idx < nodes.length; idx++) {
		const node = nodes[idx];
		validateStep(node, false);
		const wb = node.fields.get('way back');
		const m = wb ? WAY_BACK_RE.exec(wb) : null;
		if (m) {
			const targetIdx = mainIds.indexOf(m[1]);
			if (targetIdx >= 0) loops.push({ from: idx, to: targetIdx, name: node.name });
		}
	}
	for (let a = 0; a < loops.length; a++) {
		for (let b = a + 1; b < loops.length; b++) {
			const l1 = loops[a];
			const l2 = loops[b];
			if (l1.to < l2.to && l2.to < l1.from && l1.from < l2.from) {
				errors.push(`crossing way-back loops between "${l1.name}" and "${l2.name}"`);
			}
		}
	}

	return errors;
}

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const files = walk(path.join(root, 'flows'));
if (files.length === 0) {
	console.error('No .dockazor-flow files found.');
	process.exit(1);
}

let failed = 0;
for (const file of files) {
	const rel = path.relative(root, file);
	const errs = validateFile(file);
	if (errs.length > 0) {
		failed += 1;
		console.error(`FAIL ${rel}`);
		for (const e of errs) console.error(`  - ${e}`);
	} else {
		const size = statSync(file).size;
		console.log(`OK   ${rel} (${size} B)`);
	}
}

console.log(`\nValidated ${files.length} flow files: ${files.length - failed} passed, ${failed} failed.`);
if (failed > 0) process.exit(1);
