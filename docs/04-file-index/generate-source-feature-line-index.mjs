#!/usr/bin/env node
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = dirname(fileURLToPath(import.meta.url));
const repoRoot = join(scriptDir, '..', '..');
const sourceRoot = join(repoRoot, 'restored-src', 'src');
const outDir = join(scriptDir, 'source-feature-line-index');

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

const RESERVED_METHOD_WORDS = new Set([
  'if', 'for', 'while', 'switch', 'catch', 'function', 'return', 'throw', 'new',
  'else', 'do', 'try', 'finally', 'await', 'async', 'import', 'export', 'typeof',
]);

const SKIP_PREFIXES = [
  'if ', 'if(', 'for ', 'for(', 'while ', 'while(', 'switch ', 'switch(',
  'catch ', 'catch(', 'return ', 'throw ', 'new ', 'else ', 'do ', 'try ',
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

function stripCommentsFromLine(rawLine, state) {
  let line = rawLine;
  if (state.inBlockComment) {
    const end = line.indexOf('*/');
    if (end === -1) return '';
    line = line.slice(end + 2);
    state.inBlockComment = false;
  }

  let out = '';
  for (let i = 0; i < line.length; i++) {
    if (line[i] === '/' && line[i + 1] === '*') {
      const end = line.indexOf('*/', i + 2);
      if (end === -1) {
        state.inBlockComment = true;
        break;
      }
      i = end + 1;
      out += ' ';
      continue;
    }
    if (line[i] === '/' && line[i + 1] === '/') break;
    out += line[i];
  }
  return out;
}

function countBraceDelta(line) {
  let delta = 0;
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
    if (ch === '{') delta++;
    else if (ch === '}') delta--;
  }
  return delta;
}

function matchFeature(trimmed, depth) {
  if (!trimmed) return null;
  if (trimmed.startsWith('*') || trimmed.startsWith('//')) return null;
  const reExport = trimmed.match(/^export\s+(?:type\s+)?\{([^}]+)\}/);
  if (reExport) {
    const firstName = reExport[1]
      .split(',')
      .map(part => part.trim().replace(/^type\s+/, '').split(/\s+as\s+/).pop()?.trim())
      .find(Boolean);
    return {
      kind: trimmed.startsWith('export type') ? 'type re-export' : 're-export',
      category: 're-export',
      name: firstName ?? 'exports',
      depth,
    };
  }
  if (trimmed.startsWith('import ') || /^export\s+\*/.test(trimmed)) return null;

  const patterns = [
    [/^export\s+default\s+async\s+function\s+([A-Za-z0-9_$]+)/, 'export default async function', 'declaration'],
    [/^export\s+default\s+function\s+([A-Za-z0-9_$]+)/, 'export default function', 'declaration'],
    [/^export\s+async\s+function\s+([A-Za-z0-9_$]+)/, 'export async function', 'declaration'],
    [/^export\s+function\s+([A-Za-z0-9_$]+)/, 'export function', 'declaration'],
    [/^async\s+function\s+([A-Za-z0-9_$]+)/, 'async function', 'declaration'],
    [/^function\s+([A-Za-z0-9_$]+)/, 'function', 'declaration'],
    [/^export\s+class\s+([A-Za-z0-9_$]+)/, 'export class', 'type/class'],
    [/^class\s+([A-Za-z0-9_$]+)/, 'class', 'type/class'],
    [/^export\s+interface\s+([A-Za-z0-9_$]+)/, 'export interface', 'type/interface'],
    [/^interface\s+([A-Za-z0-9_$]+)/, 'interface', 'type/interface'],
    [/^export\s+type\s+([A-Za-z0-9_$]+)/, 'export type', 'type/type-alias'],
    [/^type\s+([A-Za-z0-9_$]+)/, 'type', 'type/type-alias'],
    [/^export\s+enum\s+([A-Za-z0-9_$]+)/, 'export enum', 'type/enum'],
    [/^enum\s+([A-Za-z0-9_$]+)/, 'enum', 'type/enum'],
    [/^export\s+(?:const|let|var)\s+([A-Za-z0-9_$]+)(?:\s*:\s*[^=]+)?\s*=\s*(?:memoize\s*)?\(?\s*async\s*\(/, 'export async function constant', 'function-valued constant'],
    [/^export\s+(?:const|let|var)\s+([A-Za-z0-9_$]+)(?:\s*:\s*[^=]+)?\s*=\s*(?:memoize\s*)?\(?\s*\(/, 'export function constant', 'function-valued constant'],
    [/^export\s+(?:const|let|var)\s+([A-Za-z0-9_$]+)(?:\s*:\s*[^=]+)?\s*=\s*async\s+(?:function\b)?/, 'export async function constant', 'function-valued constant'],
    [/^export\s+(?:const|let|var)\s+([A-Za-z0-9_$]+)(?:\s*:\s*[^=]+)?\s*=\s*function\b/, 'export function constant', 'function-valued constant'],
    [/^export\s+(?:const|let|var)\s+([A-Za-z0-9_$]+)(?:\s*:\s*[^=]+)?\s*=/, 'export constant', 'constant/exported value'],
    [/^(?:const|let|var)\s+([A-Za-z0-9_$]+)(?:\s*:\s*[^=]+)?\s*=\s*(?:memoize\s*)?\(?\s*async\s*\(/, 'async function constant', 'function-valued constant'],
    [/^(?:const|let|var)\s+([A-Za-z0-9_$]+)(?:\s*:\s*[^=]+)?\s*=\s*(?:memoize\s*)?\(?\s*\(/, 'function constant', 'function-valued constant'],
    [/^(?:const|let|var)\s+([A-Za-z0-9_$]+)(?:\s*:\s*[^=]+)?\s*=\s*async\s+(?:function\b)?/, 'async function constant', 'function-valued constant'],
    [/^(?:const|let|var)\s+([A-Za-z0-9_$]+)(?:\s*:\s*[^=]+)?\s*=\s*function\b/, 'function constant', 'function-valued constant'],
  ];

  for (const [pattern, kind, category] of patterns) {
    const match = trimmed.match(pattern);
    if (match) return { kind, category, name: match[1], depth };
  }

  const topLevelConstant = trimmed.match(/^(?:const|let|var)\s+([A-Za-z0-9_$]+)(?:\s*:\s*[^=]+)?\s*=/);
  if (topLevelConstant && depth === 0) {
    return { kind: 'constant', category: 'constant/internal value', name: topLevelConstant[1], depth };
  }

  const defaultMatch = trimmed.match(/^export\s+default\s+(.+)/);
  if (defaultMatch) return { kind: 'export default', category: 'default export', name: 'default', depth };

  const objectFunction = trimmed.match(/^([A-Za-z_$][A-Za-z0-9_$]*)\s*:\s*(?:async\s*)?(?:function\b|\([^)]*\)\s*=>|[A-Za-z_$][A-Za-z0-9_$]*\s*=>)/);
  if (objectFunction && depth > 0) {
    return { kind: 'object function property', category: 'nested feature', name: objectFunction[1], depth };
  }

  const accessor = trimmed.match(/^(?:public\s+|private\s+|protected\s+|static\s+|readonly\s+|override\s+|abstract\s+)*([gs]et)\s+([A-Za-z_$][A-Za-z0-9_$]*)\s*\(/);
  if (accessor && depth > 0) {
    return { kind: `${accessor[1]} accessor`, category: 'method/accessor', name: accessor[2], depth };
  }

  const method = trimmed.match(/^(?:public\s+|private\s+|protected\s+|static\s+|readonly\s+|override\s+|abstract\s+|async\s+)*([A-Za-z_$][A-Za-z0-9_$]*)\s*(?:<[^>{}]+>)?\s*\([^;{}]*\)\s*(?::\s*[^{}]+)?\s*(?:=>)?\s*\{/);
  if (method && depth > 0 && !RESERVED_METHOD_WORDS.has(method[1])) {
    const lower = trimmed.toLowerCase();
    if (!SKIP_PREFIXES.some(prefix => lower.startsWith(prefix))) {
      return { kind: 'method/function body', category: 'nested feature', name: method[1], depth };
    }
  }

  const interfaceMethod = trimmed.match(/^([A-Za-z_$][A-Za-z0-9_$]*)\s*(?:<[^>{}]+>)?\s*\([^;{}]*\)\s*:\s*[^;]+;?$/);
  if (interfaceMethod && depth > 0 && !RESERVED_METHOD_WORDS.has(interfaceMethod[1])) {
    return { kind: 'interface/type method signature', category: 'type member', name: interfaceMethod[1], depth };
  }

  return null;
}

function extractFeatures(fullPath) {
  const text = readFileSync(fullPath, 'utf8');
  const lines = text.split(/\r?\n/);
  const features = [];
  const seen = new Set();
  const state = { inBlockComment: false };
  let depth = 0;

  lines.forEach((rawLine, index) => {
    const line = stripCommentsFromLine(rawLine, state);
    const trimmed = line.trim();
    const currentDepth = depth;
    const feature = matchFeature(trimmed, currentDepth);
    if (feature) {
      const key = `${index + 1}:${feature.kind}:${feature.name}`;
      if (!seen.has(key)) {
        seen.add(key);
        features.push({
          line: index + 1,
          ...feature,
        });
      }
    }
    depth = Math.max(0, depth + countBraceDelta(line));
  });
  return features;
}

function groupFor(path) {
  return GROUPS.find(([, predicate]) => predicate(path))[0];
}

function escapeMd(text) {
  return String(text).replace(/\|/g, '\\|');
}

function renderFileSection(file) {
  const lines = [];
  lines.push(`### \`${file.path}\``);
  lines.push('');
  if (file.features.length === 0) {
    lines.push('- No feature anchors detected by the generator.');
    lines.push('');
    return lines.join('\n');
  }
  lines.push('| Line | Depth | Category | Kind | Name |');
  lines.push('| ---: | ---: | --- | --- | --- |');
  for (const feature of file.features) {
    lines.push(`| ${feature.line} | ${feature.depth} | ${escapeMd(feature.category)} | ${escapeMd(feature.kind)} | \`${escapeMd(feature.name)}\` |`);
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
      features: extractFeatures(fullPath),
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

const totalFeatures = files.reduce((sum, file) => sum + file.features.length, 0);
const filesWithFeatures = files.filter(file => file.features.length > 0).length;
const maxFeatures = [...files].sort((a, b) => b.features.length - a.features.length).slice(0, 15);

const readme = [];
readme.push('# Source Feature Line Index');
readme.push('');
readme.push('## Purpose');
readme.push('Provide a generated per-file index of important feature anchors and line numbers for every `.ts` and `.tsx` file under `restored-src/src`.');
readme.push('');
readme.push('## Source Facts');
readme.push(`- Indexed source files: ${files.length}.`);
readme.push(`- Files with detected feature anchors: ${filesWithFeatures}.`);
readme.push(`- Detected feature anchors: ${totalFeatures}.`);
readme.push('- The generator is `docs/04-file-index/generate-source-feature-line-index.mjs`.');
readme.push('- A `Depth` value of 0 usually means a top-level declaration; higher values indicate nested features such as class methods, object methods, callbacks, or type members.');
readme.push('');
readme.push('## Index Files');
for (const [group, groupFiles] of grouped) {
  readme.push(`- [${group}.md](${group}.md): ${groupFiles.length} files.`);
}
readme.push('');
readme.push('## Highest-Density Files');
for (const file of maxFeatures) {
  readme.push(`- \`${file.path}\`: ${file.features.length} anchors.`);
}
readme.push('');
readme.push('## Method');
readme.push('The generator scans source text for exported declarations, type declarations, function declarations, function-valued constants, class/object methods, accessors, and interface/type method signatures. It is designed for source navigation and reverse-engineering handoff, not compiler-grade semantic analysis.');
readme.push('');
readme.push('## Risks');
readme.push('- Some nested callbacks and unusual TypeScript syntax may be missed.');
readme.push('- Some object or method anchors may be broader than a single product feature.');
readme.push('- Always inspect the referenced source line and nearby code before editing behavior.');
readme.push('');
writeFileSync(join(outDir, 'README.md'), `${readme.join('\n')}\n`);

for (const [group, groupFiles] of grouped) {
  const lines = [];
  lines.push(`# Source Feature Line Index: ${group}`);
  lines.push('');
  lines.push('## Purpose');
  lines.push(`List feature anchors and line numbers for files in the \`${group}\` group.`);
  lines.push('');
  lines.push('## Source Facts');
  lines.push(`- Files in this group: ${groupFiles.length}.`);
  lines.push(`- Files with detected feature anchors: ${groupFiles.filter(file => file.features.length > 0).length}.`);
  lines.push(`- Detected feature anchors: ${groupFiles.reduce((sum, file) => sum + file.features.length, 0)}.`);
  lines.push('');
  lines.push('## Files');
  lines.push('');
  for (const file of groupFiles) lines.push(renderFileSection(file));
  writeFileSync(join(outDir, `${group}.md`), `${lines.join('\n')}\n`);
}

console.log(`Indexed ${files.length} source files with ${totalFeatures} feature anchors into ${outDir}`);
