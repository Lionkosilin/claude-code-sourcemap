#!/usr/bin/env node
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = dirname(fileURLToPath(import.meta.url));
const inventoryManifestPath = join(scriptDir, 'source-file-inventory', 'manifest.json');
const outDir = join(scriptDir, 'source-directory-index');

function escapeMd(text) {
  return String(text).replace(/\|/g, '\\|');
}

function directoryFor(filePath) {
  return filePath.includes('/') ? filePath.split('/').slice(0, -1).join('/') : '(root)';
}

function firstAnchors(file, limit = 3) {
  return (file.importantAnchors ?? [])
    .slice(0, limit)
    .map(anchor => `line ${anchor.line} \`${escapeMd(anchor.name)}\``)
    .join('; ');
}

function summarizeRole(files) {
  const dir = directoryFor(files[0].path);
  const roles = files.map(file => file.role);
  if (dir === '(root)') return 'Inference: root-level startup, registries, query loop, and shared core modules.';
  if (dir.startsWith('commands')) return 'Inference: slash command implementations and command-support modules.';
  if (dir.startsWith('tools')) return 'Inference: model-callable tool implementations, prompts, permissions, and tool UI.';
  if (dir.startsWith('components') || dir.startsWith('screens') || dir.startsWith('ink') || dir.startsWith('hooks')) return 'Inference: terminal UI, Ink rendering, and React hook surfaces.';
  if (dir.startsWith('services')) return 'Inference: service-layer clients, integrations, and runtime support.';
  if (dir.startsWith('utils')) return 'Inference: shared utilities and cross-cutting runtime helpers.';
  if (dir.startsWith('bridge') || dir.startsWith('remote')) return 'Inference: remote bridge, remote session, and cross-process coordination support.';
  if (dir.startsWith('plugins') || dir.startsWith('skills') || dir.startsWith('outputStyles')) return 'Inference: extension, plugin, skill, or output-style system support.';
  const exported = files
    .flatMap(file => (file.publicSurface ?? []).map(item => item.name))
    .filter(name => name !== 'default')
    .slice(0, 4);
  if (exported.length > 0) return `Inference: exports ${exported.map(name => `\`${name}\``).join(', ')} for \`${dir}\`.`;
  return roles[0] ?? `Inference: source directory \`${dir}\`.`;
}

const inventory = JSON.parse(readFileSync(inventoryManifestPath, 'utf8'));
const directories = new Map();

for (const file of inventory.files) {
  const dir = directoryFor(file.path);
  if (!directories.has(dir)) {
    directories.set(dir, {
      path: dir,
      files: [],
      sourceFiles: 0,
      lines: 0,
      publicSurface: 0,
      importantAnchors: 0,
    });
  }
  const entry = directories.get(dir);
  entry.files.push(file);
  entry.sourceFiles++;
  entry.lines += file.lines;
  entry.publicSurface += (file.publicSurface ?? []).length;
  entry.importantAnchors += (file.importantAnchors ?? []).length;
}

const directoryEntries = [...directories.values()]
  .map(entry => ({
    ...entry,
    role: summarizeRole(entry.files),
    files: entry.files.sort((a, b) => b.lines - a.lines || a.path.localeCompare(b.path)),
  }))
  .sort((a, b) => {
    const topA = a.path === '(root)' ? '' : a.path.split('/')[0];
    const topB = b.path === '(root)' ? '' : b.path.split('/')[0];
    return topA.localeCompare(topB) || a.path.localeCompare(b.path);
  });

rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

const totalDirectoryFiles = directoryEntries.reduce((sum, dir) => sum + dir.sourceFiles, 0);
const totalDirectoryLines = directoryEntries.reduce((sum, dir) => sum + dir.lines, 0);
const totalDirectoryImportantAnchors = directoryEntries.reduce((sum, dir) => sum + dir.importantAnchors, 0);

const lines = [];
lines.push('# Source Directory Index');
lines.push('');
lines.push('## Purpose');
lines.push('Provide a generated directory-level navigation layer over the restored source-file inventory.');
lines.push('');
lines.push('## Source Facts');
lines.push(`- Source directories indexed: ${directoryEntries.length}.`);
lines.push(`- Source files represented: ${totalDirectoryFiles}.`);
lines.push(`- Total source lines represented: ${totalDirectoryLines}.`);
lines.push(`- Important anchors represented: ${totalDirectoryImportantAnchors}.`);
lines.push('- The generator is `docs/04-file-index/generate-source-directory-index.mjs`.');
lines.push('- Source facts are derived from `docs/04-file-index/source-file-inventory/manifest.json`.');
lines.push('');
lines.push('## Directory Summary');
lines.push('');
lines.push('| Directory | Files | Lines | Important Anchors | Public Surface | Inferred Role |');
lines.push('| --- | ---: | ---: | ---: | ---: | --- |');
for (const dir of directoryEntries) {
  lines.push(`| \`${escapeMd(dir.path)}\` | ${dir.sourceFiles} | ${dir.lines} | ${dir.importantAnchors} | ${dir.publicSurface} | ${escapeMd(dir.role)} |`);
}
lines.push('');
lines.push('## Directories');
lines.push('');

for (const dir of directoryEntries) {
  lines.push(`### \`${dir.path}\``);
  lines.push('');
  lines.push(`- Files: ${dir.sourceFiles}`);
  lines.push(`- Lines: ${dir.lines}`);
  lines.push(`- Important anchors: ${dir.importantAnchors}`);
  lines.push(`- Public surface entries: ${dir.publicSurface}`);
  lines.push(`- Role: ${dir.role}`);
  lines.push('');
  lines.push('| File | Lines | Public Surface | First Important Anchors | Role |');
  lines.push('| --- | ---: | ---: | --- | --- |');
  for (const file of dir.files) {
    const anchors = firstAnchors(file) || 'No important anchors recorded.';
    lines.push(`| \`restored-src/src/${escapeMd(file.path)}\` | ${file.lines} | ${(file.publicSurface ?? []).length} | ${anchors} | ${escapeMd(file.role)} |`);
  }
  lines.push('');
}

writeFileSync(join(outDir, 'README.md'), `${lines.join('\n')}\n`);

const manifest = {
  generatedBy: 'docs/04-file-index/generate-source-directory-index.mjs',
  sourceInventoryManifest: 'docs/04-file-index/source-file-inventory/manifest.json',
  sourceDirectories: directoryEntries.length,
  sourceFiles: totalDirectoryFiles,
  totalLines: totalDirectoryLines,
  totalImportantAnchors: totalDirectoryImportantAnchors,
  directories: directoryEntries.map(dir => ({
    path: dir.path,
    sourceFiles: dir.sourceFiles,
    lines: dir.lines,
    publicSurface: dir.publicSurface,
    importantAnchors: dir.importantAnchors,
    role: dir.role,
    files: dir.files.map(file => ({
      path: file.path,
      lines: file.lines,
      publicSurface: (file.publicSurface ?? []).length,
      importantAnchors: (file.importantAnchors ?? []).slice(0, 3).map(anchor => ({
        line: anchor.line,
        name: anchor.name,
        kind: anchor.kind,
      })),
      role: file.role,
    })),
  })),
};

writeFileSync(join(outDir, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`Indexed ${directoryEntries.length} source directories into ${outDir}`);
