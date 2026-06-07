#!/usr/bin/env node
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = dirname(fileURLToPath(import.meta.url));
const inventoryManifestPath = join(scriptDir, 'source-file-inventory', 'manifest.json');
const outDir = join(scriptDir, 'source-anchor-index');

function escapeMd(text) {
  return String(text).replace(/\|/g, '\\|');
}

function directoryFor(filePath) {
  return filePath.includes('/') ? filePath.split('/').slice(0, -1).join('/') : '(root)';
}

function groupForName(name) {
  const first = name[0]?.toLowerCase() ?? '#';
  if (/^[a-z]$/.test(first)) return first;
  if (/^\d$/.test(first)) return '0-9';
  if (first === '_') return '_';
  return 'other';
}

function groupFileName(group) {
  if (group === '_') return 'underscore.md';
  if (group === '0-9') return 'digits.md';
  return `${group}.md`;
}

const inventory = JSON.parse(readFileSync(inventoryManifestPath, 'utf8'));
const anchors = [];

for (const file of inventory.files) {
  for (const anchor of file.importantAnchors ?? []) {
    anchors.push({
      name: anchor.name,
      file: file.path,
      line: anchor.line,
      depth: anchor.depth,
      kind: anchor.kind,
      directory: directoryFor(file.path),
    });
  }
}

anchors.sort((a, b) => {
  const byName = a.name.localeCompare(b.name);
  if (byName !== 0) return byName;
  const byFile = a.file.localeCompare(b.file);
  if (byFile !== 0) return byFile;
  return a.line - b.line;
});

const byGroup = new Map();
const byName = new Map();
for (const anchor of anchors) {
  const group = groupForName(anchor.name);
  if (!byGroup.has(group)) byGroup.set(group, []);
  byGroup.get(group).push(anchor);
  if (!byName.has(anchor.name)) byName.set(anchor.name, []);
  byName.get(anchor.name).push(anchor);
}

const groups = [...byGroup.keys()].sort((a, b) => {
  const order = ['_', '0-9', 'other'];
  const ai = order.indexOf(a);
  const bi = order.indexOf(b);
  if (ai !== -1 || bi !== -1) return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
  return a.localeCompare(b);
});

rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

for (const group of groups) {
  const groupAnchors = byGroup.get(group);
  const lines = [];
  lines.push(`# Source Anchor Index: ${group}`);
  lines.push('');
  lines.push('## Purpose');
  lines.push(`List retained important anchors whose names fall in the \`${group}\` group.`);
  lines.push('');
  lines.push('## Source Facts');
  lines.push(`- Anchor occurrences in this group: ${groupAnchors.length}.`);
  lines.push(`- Unique anchor names in this group: ${new Set(groupAnchors.map(anchor => anchor.name)).size}.`);
  lines.push('');
  lines.push('| Name | File | Line | Kind | Directory | Depth |');
  lines.push('| --- | --- | ---: | --- | --- | ---: |');
  for (const anchor of groupAnchors) {
    lines.push(`| \`${escapeMd(anchor.name)}\` | \`restored-src/src/${escapeMd(anchor.file)}\` | ${anchor.line} | ${escapeMd(anchor.kind)} | \`${escapeMd(anchor.directory)}\` | ${anchor.depth} |`);
  }
  lines.push('');
  writeFileSync(join(outDir, groupFileName(group)), `${lines.join('\n')}\n`);
}

const duplicateNames = [...byName.entries()]
  .filter(([, entries]) => entries.length > 1)
  .sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]))
  .map(([name, entries]) => ({
    name,
    occurrences: entries.length,
    firstOccurrences: entries.slice(0, 10).map(anchor => ({
      file: anchor.file,
      line: anchor.line,
      kind: anchor.kind,
    })),
  }));

const readme = [];
readme.push('# Source Anchor Index');
readme.push('');
readme.push('## Purpose');
readme.push('Provide a generated reverse lookup from retained important anchor names to source files and line numbers.');
readme.push('');
readme.push('## Source Facts');
readme.push(`- Anchor occurrences indexed: ${anchors.length}.`);
readme.push(`- Unique anchor names indexed: ${byName.size}.`);
readme.push(`- Anchor names with multiple occurrences: ${duplicateNames.length}.`);
readme.push(`- Source files represented: ${new Set(anchors.map(anchor => anchor.file)).size}.`);
readme.push('- The generator is `docs/04-file-index/generate-source-anchor-index.mjs`.');
readme.push('- Source facts are derived from `docs/04-file-index/source-file-inventory/manifest.json` retained important anchors.');
readme.push('');
readme.push('## Index Files');
for (const group of groups) {
  const groupAnchors = byGroup.get(group);
  readme.push(`- [${groupFileName(group)}](${groupFileName(group)}): ${groupAnchors.length} anchors, ${new Set(groupAnchors.map(anchor => anchor.name)).size} unique names.`);
}
readme.push('');
readme.push('## Highest-Collision Names');
for (const entry of duplicateNames.slice(0, 20)) {
  readme.push(`- \`${escapeMd(entry.name)}\`: ${entry.occurrences} occurrences.`);
}
readme.push('');
readme.push('## Method');
readme.push('The generator indexes retained important anchors from the source-file inventory. Names are not semantically resolved; duplicate names across scopes and files are expected.');
readme.push('');
readme.push('## Risks');
readme.push('- This is a navigation index, not a compiler binding graph.');
readme.push('- Generated temporary names such as `_temp` can appear many times.');
readme.push('- Always inspect the referenced source file and surrounding lines before editing behavior.');
readme.push('');
writeFileSync(join(outDir, 'README.md'), `${readme.join('\n')}\n`);

const manifest = {
  generatedBy: 'docs/04-file-index/generate-source-anchor-index.mjs',
  sourceInventoryManifest: 'docs/04-file-index/source-file-inventory/manifest.json',
  anchorOccurrences: anchors.length,
  uniqueAnchorNames: byName.size,
  duplicateAnchorNames: duplicateNames.length,
  sourceFiles: new Set(anchors.map(anchor => anchor.file)).size,
  groups: Object.fromEntries(groups.map(group => [group, {
    file: groupFileName(group),
    anchorOccurrences: byGroup.get(group).length,
    uniqueAnchorNames: new Set(byGroup.get(group).map(anchor => anchor.name)).size,
  }])),
  anchors,
  duplicateNames,
};

writeFileSync(join(outDir, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`Indexed ${anchors.length} retained important anchors into ${outDir}`);
