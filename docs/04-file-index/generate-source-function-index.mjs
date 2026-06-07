#!/usr/bin/env node
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = dirname(fileURLToPath(import.meta.url));
const repoRoot = join(scriptDir, '..', '..');
const sourceRoot = join(repoRoot, 'restored-src', 'src');
const outDir = join(scriptDir, 'source-function-index');

const GROUPS = [
  ['core', path => !path.includes('/')],
  ['commands', path => path.startsWith('commands/')],
  ['tools', path => path.startsWith('tools/')],
  ['services', path => path.startsWith('services/')],
  ['utils', path => path.startsWith('utils/')],
  ['components', path => path.startsWith('components/')],
  ['hooks-ink-ui', path => path.startsWith('hooks/') || path.startsWith('ink/') || path.startsWith('screens/')],
  ['runtime-support', path => ['bridge/', 'cli/', 'entrypoints/', 'context/', 'state/', 'remote/', 'server/', 'tasks/'].some(prefix => path.startsWith(prefix))],
  ['extension-systems', path => ['plugins/', 'skills/', 'memdir/', 'outputStyles/', 'coordinator/', 'assistant/', 'buddy/'].some(prefix => path.startsWith(prefix))],
  ['types-constants-native-other', () => true],
];

const declarationPatterns = [
  [/^export\s+default\s+async\s+function\s+([A-Za-z0-9_$]+)/, 'export default async function'],
  [/^export\s+default\s+function\s+([A-Za-z0-9_$]+)/, 'export default function'],
  [/^export\s+async\s+function\s+([A-Za-z0-9_$]+)/, 'export async function'],
  [/^export\s+function\s+([A-Za-z0-9_$]+)/, 'export function'],
  [/^async\s+function\s+([A-Za-z0-9_$]+)/, 'async function'],
  [/^function\s+([A-Za-z0-9_$]+)/, 'function'],
  [/^export\s+class\s+([A-Za-z0-9_$]+)/, 'export class'],
  [/^class\s+([A-Za-z0-9_$]+)/, 'class'],
  [/^export\s+interface\s+([A-Za-z0-9_$]+)/, 'export interface'],
  [/^interface\s+([A-Za-z0-9_$]+)/, 'interface'],
  [/^export\s+type\s+([A-Za-z0-9_$]+)/, 'export type'],
  [/^type\s+([A-Za-z0-9_$]+)/, 'type'],
  [/^export\s+enum\s+([A-Za-z0-9_$]+)/, 'export enum'],
  [/^enum\s+([A-Za-z0-9_$]+)/, 'enum'],
  [/^export\s+(?:const|let|var)\s+([A-Za-z0-9_$]+)(?:\s*:\s*[^=]+)?\s*=\s*(?:async\s*)?\(/, 'export function constant'],
  [/^export\s+(?:const|let|var)\s+([A-Za-z0-9_$]+)(?:\s*:\s*[^=]+)?\s*=\s*(?:memoize\s*)?\(?\s*async\s*\(/, 'export async function constant'],
  [/^export\s+(?:const|let|var)\s+([A-Za-z0-9_$]+)(?:\s*:\s*[^=]+)?\s*=\s*(?:memoize\s*)?\(?\s*\(/, 'export function constant'],
  [/^export\s+(?:const|let|var)\s+([A-Za-z0-9_$]+)(?:\s*:\s*[^=]+)?\s*=/, 'export constant'],
  [/^(?:const|let|var)\s+([A-Za-z0-9_$]+)(?:\s*:\s*[^=]+)?\s*=\s*(?:async\s*)?\(/, 'function constant'],
  [/^(?:const|let|var)\s+([A-Za-z0-9_$]+)(?:\s*:\s*[^=]+)?\s*=\s*(?:memoize\s*)?\(?\s*async\s*\(/, 'async function constant'],
  [/^(?:const|let|var)\s+([A-Za-z0-9_$]+)(?:\s*:\s*[^=]+)?\s*=\s*(?:memoize\s*)?\(?\s*\(/, 'function constant'],
];

function walk(dir) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (entry.isFile() && /\.(ts|tsx)$/.test(entry.name)) out.push(full);
  }
  return out;
}

function updateDepth(line, depth) {
  let next = depth;
  let inString = false;
  let quote = '';
  let escaped = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (escaped) {
      escaped = false;
      continue;
    }
    if (inString) {
      if (ch === '\\') escaped = true;
      else if (ch === quote) inString = false;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') {
      inString = true;
      quote = ch;
      continue;
    }
    if (ch === '{') next++;
    else if (ch === '}') next = Math.max(0, next - 1);
  }
  return next;
}

function extractDeclarations(fullPath) {
  const text = readFileSync(fullPath, 'utf8');
  const lines = text.split(/\r?\n/);
  const declarations = [];
  let depth = 0;
  let inBlockComment = false;

  lines.forEach((rawLine, index) => {
    let line = rawLine;
    if (inBlockComment) {
      if (line.includes('*/')) {
        line = line.slice(line.indexOf('*/') + 2);
        inBlockComment = false;
      } else {
        return;
      }
    }
    while (line.includes('/*')) {
      const start = line.indexOf('/*');
      const end = line.indexOf('*/', start + 2);
      if (end === -1) {
        line = line.slice(0, start);
        inBlockComment = true;
        break;
      }
      line = `${line.slice(0, start)} ${line.slice(end + 2)}`;
    }

    const trimmed = line.trim();
    if (depth === 0 && trimmed && !trimmed.startsWith('//')) {
      for (const [pattern, kind] of declarationPatterns) {
        const match = trimmed.match(pattern);
        if (match) {
          declarations.push({
            line: index + 1,
            kind,
            name: match[1],
          });
          break;
        }
      }
      if (/^export\s+default\s+/.test(trimmed) && !declarations.some(item => item.line === index + 1)) {
        declarations.push({
          line: index + 1,
          kind: 'export default',
          name: 'default',
        });
      }
    }
    depth = updateDepth(line, depth);
  });

  return declarations;
}

function groupFor(path) {
  return GROUPS.find(([, predicate]) => predicate(path))[0];
}

function escapeMd(text) {
  return text.replace(/\|/g, '\\|');
}

function renderFileSection(file) {
  const lines = [];
  lines.push(`### \`${file.path}\``);
  lines.push('');
  if (file.declarations.length === 0) {
    lines.push('- No top-level declarations detected by the generator.');
    lines.push('');
    return lines.join('\n');
  }
  lines.push('| Line | Kind | Name |');
  lines.push('| ---: | --- | --- |');
  for (const decl of file.declarations) {
    lines.push(`| ${decl.line} | ${escapeMd(decl.kind)} | \`${escapeMd(decl.name)}\` |`);
  }
  lines.push('');
  return lines.join('\n');
}

const files = walk(sourceRoot)
  .map(fullPath => {
    const path = relative(sourceRoot, fullPath).replaceAll('\\', '/');
    return {
      fullPath,
      path,
      group: groupFor(path),
      declarations: extractDeclarations(fullPath),
    };
  })
  .sort((a, b) => a.path.localeCompare(b.path));

rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

const grouped = new Map();
for (const file of files) {
  if (!grouped.has(file.group)) grouped.set(file.group, []);
  grouped.get(file.group).push(file);
}

const readme = [];
readme.push('# Source Function Index');
readme.push('');
readme.push('## Purpose');
readme.push('Provide a generated per-file index of top-level declarations and line numbers for every `.ts` and `.tsx` file under `restored-src/src`.');
readme.push('');
readme.push('## Source Facts');
readme.push(`- Indexed source files: ${files.length}.`);
readme.push(`- Files with detected top-level declarations: ${files.filter(file => file.declarations.length > 0).length}.`);
readme.push(`- Detected top-level declarations: ${files.reduce((sum, file) => sum + file.declarations.length, 0)}.`);
readme.push('- The generator is `docs/04-file-index/generate-source-function-index.mjs`.');
readme.push('');
readme.push('## Index Files');
for (const [group, groupFiles] of grouped) {
  readme.push(`- [${group}.md](${group}.md): ${groupFiles.length} files.`);
}
readme.push('');
readme.push('## Method');
readme.push('The generator scans source text for top-level TypeScript and TSX declarations such as functions, classes, interfaces, types, enums, exported constants, and top-level arrow-function constants. It is optimized for navigation, not full semantic analysis.');
readme.push('');
readme.push('## Risks');
readme.push('- Nested class methods and nested helper declarations are not listed.');
readme.push('- Unusual formatting can hide declarations from the text scanner.');
readme.push('- Always inspect the referenced source file before editing an interface.');
readme.push('');
writeFileSync(join(outDir, 'README.md'), `${readme.join('\n')}\n`);

for (const [group, groupFiles] of grouped) {
  const lines = [];
  lines.push(`# Source Function Index: ${group}`);
  lines.push('');
  lines.push('## Purpose');
  lines.push(`List top-level declarations and line numbers for files in the \`${group}\` group.`);
  lines.push('');
  lines.push('## Source Facts');
  lines.push(`- Files in this group: ${groupFiles.length}.`);
  lines.push(`- Files with detected declarations: ${groupFiles.filter(file => file.declarations.length > 0).length}.`);
  lines.push(`- Detected declarations: ${groupFiles.reduce((sum, file) => sum + file.declarations.length, 0)}.`);
  lines.push('');
  lines.push('## Files');
  lines.push('');
  for (const file of groupFiles) lines.push(renderFileSection(file));
  writeFileSync(join(outDir, `${group}.md`), `${lines.join('\n')}\n`);
}

console.log(`Indexed ${files.length} source files into ${outDir}`);
