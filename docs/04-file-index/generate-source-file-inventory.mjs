#!/usr/bin/env node
import { mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = dirname(fileURLToPath(import.meta.url));
const repoRoot = join(scriptDir, '..', '..');
const sourceRoot = join(repoRoot, 'restored-src', 'src');
const outDir = join(scriptDir, 'source-file-inventory');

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

function countLines(text) {
  return (text.match(/\n/g) ?? []).length;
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

function matchAnchor(trimmed, depth) {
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
  if (objectFunction && depth > 0) return { kind: 'object function property', category: 'nested feature', name: objectFunction[1], depth };

  const accessor = trimmed.match(/^(?:public\s+|private\s+|protected\s+|static\s+|readonly\s+|override\s+|abstract\s+)*([gs]et)\s+([A-Za-z_$][A-Za-z0-9_$]*)\s*\(/);
  if (accessor && depth > 0) return { kind: `${accessor[1]} accessor`, category: 'method/accessor', name: accessor[2], depth };

  const method = trimmed.match(/^(?:public\s+|private\s+|protected\s+|static\s+|readonly\s+|override\s+|abstract\s+|async\s+)*([A-Za-z_$][A-Za-z0-9_$]*)\s*(?:<[^>{}]+>)?\s*\([^;{}]*\)\s*(?::\s*[^{}]+)?\s*(?:=>)?\s*\{/);
  if (method && depth > 0 && !RESERVED_METHOD_WORDS.has(method[1])) {
    const lower = trimmed.toLowerCase();
    if (!SKIP_PREFIXES.some(prefix => lower.startsWith(prefix))) return { kind: 'method/function body', category: 'nested feature', name: method[1], depth };
  }

  const interfaceMethod = trimmed.match(/^([A-Za-z_$][A-Za-z0-9_$]*)\s*(?:<[^>{}]+>)?\s*\([^;{}]*\)\s*:\s*[^;]+;?$/);
  if (interfaceMethod && depth > 0 && !RESERVED_METHOD_WORDS.has(interfaceMethod[1])) return { kind: 'interface/type method signature', category: 'type member', name: interfaceMethod[1], depth };

  return null;
}

function extractAnchors(text) {
  const lines = text.split(/\r?\n/);
  const anchors = [];
  const seen = new Set();
  const state = { inBlockComment: false };
  let depth = 0;

  lines.forEach((rawLine, index) => {
    const line = stripCommentsFromLine(rawLine, state);
    const trimmed = line.trim();
    const anchor = matchAnchor(trimmed, depth);
    if (anchor) {
      const key = `${index + 1}:${anchor.kind}:${anchor.name}`;
      if (!seen.has(key)) {
        seen.add(key);
        anchors.push({ line: index + 1, ...anchor });
      }
    }
    depth = Math.max(0, depth + countBraceDelta(line));
  });
  return anchors;
}

function extractImportSpecifiers(text) {
  const specs = [];
  const patterns = [
    /import\s+(?:type\s+)?[\s\S]*?\s+from\s+['"]([^'"]+)['"]/g,
    /export\s+(?:type\s+)?[\s\S]*?\s+from\s+['"]([^'"]+)['"]/g,
    /import\(\s*['"]([^'"]+)['"]\s*\)/g,
    /require\(\s*['"]([^'"]+)['"]\s*\)/g,
  ];
  for (const pattern of patterns) {
    for (const match of text.matchAll(pattern)) specs.push(match[1]);
  }
  return [...new Set(specs)].sort();
}

function extractPublicSurface(text, anchors) {
  const exportedAnchors = anchors.filter(anchor => anchor.kind.startsWith('export') || anchor.category === 'default export');
  const reExports = [];
  for (const match of text.matchAll(/^export\s+(?:type\s+)?\{([^}]+)\}(?:\s+from\s+['"][^'"]+['"])?/gm)) {
    for (const part of match[1].split(',')) {
      const name = part.trim().replace(/^type\s+/, '').split(/\s+as\s+/).pop()?.trim();
      if (name) reExports.push({ line: text.slice(0, match.index).split(/\r?\n/).length, name, kind: 're-export' });
    }
  }
  return [
    ...exportedAnchors.map(anchor => ({ line: anchor.line, name: anchor.name, kind: anchor.kind })),
    ...reExports,
  ].sort((a, b) => a.line - b.line || a.name.localeCompare(b.name));
}

function internalDependencyGroups(specifiers) {
  const groups = new Map();
  for (const spec of specifiers) {
    let key = null;
    if (spec.startsWith('src/')) key = spec.slice(4).split('/')[0] || '(root)';
    else if (spec.startsWith('.')) key = 'relative';
    if (!key) continue;
    groups.set(key, (groups.get(key) ?? 0) + 1);
  }
  return [...groups.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

function groupFor(path) {
  return GROUPS.find(([, predicate]) => predicate(path))[0];
}

function escapeMd(text) {
  return String(text).replace(/\|/g, '\\|');
}

function inferRole(path, anchors, publicSurface, specifiers) {
  const base = path.split('/').pop() ?? path;
  const dir = path.includes('/') ? path.split('/').slice(0, -1).join('/') : '(root)';
  const exportedNames = publicSurface.map(item => item.name).filter(name => name !== 'default').slice(0, 4);
  const hasReact = specifiers.some(spec => spec === 'react' || spec.includes('/react'));
  const hasInk = specifiers.some(spec => spec.includes('ink') || spec.includes('components/'));
  const hasZod = specifiers.some(spec => spec === 'zod' || spec.includes('/zod'));
  const hasTool = path.startsWith('tools/') || specifiers.some(spec => spec.includes('Tool'));
  const hasCommand = path.startsWith('commands/') || path === 'commands.ts';

  if (path === 'main.tsx') return 'Inference: full CLI startup and runtime orchestration facade.';
  if (path === 'commands.ts') return 'Inference: command registry facade and command loading coordination.';
  if (path === 'tools.ts') return 'Inference: tool registry facade and tool pool composition entry.';
  if (path.startsWith('commands/registry/')) return `Inference: command registry helper for ${dir}.`;
  if (path.startsWith('entrypoints/')) return `Inference: CLI or SDK entrypoint support for ${base}.`;
  if (path.startsWith('screens/') || (hasReact && hasInk)) return `Inference: Ink/React UI surface for ${dir}.`;
  if (path.startsWith('components/') || hasReact) return `Inference: React component or UI helper for ${dir}.`;
  if (path.startsWith('hooks/')) return `Inference: React hook or stateful UI integration for ${dir}.`;
  if (hasCommand) return `Inference: slash command implementation or command registry support for ${dir}.`;
  if (hasTool) return `Inference: tool implementation, tool UI, or tool registry support for ${dir}.`;
  if (path.startsWith('services/api/')) return `Inference: API client or API data helper for ${dir}.`;
  if (path.startsWith('services/mcp/')) return `Inference: MCP client/server integration support for ${dir}.`;
  if (path.startsWith('services/')) return `Inference: service-layer implementation for ${dir}.`;
  if (path.startsWith('utils/')) return `Inference: shared utility module for ${dir}.`;
  if (path.startsWith('types/') || hasZod) return `Inference: type, schema, or validation definitions for ${dir}.`;
  if (path.startsWith('constants/')) return `Inference: constants or product configuration values for ${dir}.`;
  if (path.startsWith('bridge/') || path.startsWith('remote/')) return `Inference: remote bridge or remote session support for ${dir}.`;
  if (path.startsWith('plugins/') || path.startsWith('skills/')) return `Inference: extension system support for ${dir}.`;
  if (path.startsWith('migrations/')) return `Inference: startup or settings migration helper for ${dir}.`;
  if (exportedNames.length > 0) return `Inference: exports ${exportedNames.map(name => `\`${name}\``).join(', ')} for ${dir}.`;
  if (anchors.length > 0) return `Inference: internal implementation module for ${dir} with detected anchors such as \`${anchors[0].name}\`.`;
  return `Inference: source module in ${dir}; no high-confidence function anchor was detected.`;
}

function compactAnchors(anchors) {
  const ranked = anchors
    .map(anchor => ({
      ...anchor,
      score: (anchor.depth === 0 ? 5 : 0)
        + (anchor.kind.startsWith('export') ? 4 : 0)
        + (anchor.category.includes('type') ? 1 : 0)
        - Math.min(anchor.depth, 4),
    }))
    .sort((a, b) => b.score - a.score || a.line - b.line)
    .slice(0, 12)
    .sort((a, b) => a.line - b.line);
  return ranked;
}

function renderFileSection(file) {
  const lines = [];
  lines.push(`### \`${file.path}\``);
  lines.push('');
  lines.push(`- Source: \`restored-src/src/${file.path}\``);
  lines.push(`- Lines: ${file.lines}`);
  lines.push(`- Role: ${file.role}`);
  lines.push(`- Public surface: ${file.publicSurface.length === 0 ? 'No direct exported surface detected.' : file.publicSurface.slice(0, 12).map(item => `line ${item.line} \`${escapeMd(item.name)}\``).join('; ')}${file.publicSurface.length > 12 ? `; plus ${file.publicSurface.length - 12} more` : ''}`);
  lines.push(`- Internal dependencies: ${file.dependencyGroups.length === 0 ? 'No internal import groups detected.' : file.dependencyGroups.slice(0, 8).map(([group, count]) => `\`${group}\` (${count})`).join(', ')}${file.dependencyGroups.length > 8 ? `, plus ${file.dependencyGroups.length - 8} more groups` : ''}`);
  lines.push('');

  if (file.importantAnchors.length === 0) {
    lines.push('- Important anchors: No feature anchors detected by the generator.');
    lines.push('');
    return lines.join('\n');
  }

  lines.push('| Line | Depth | Kind | Name |');
  lines.push('| ---: | ---: | --- | --- |');
  for (const anchor of file.importantAnchors) {
    lines.push(`| ${anchor.line} | ${anchor.depth} | ${escapeMd(anchor.kind)} | \`${escapeMd(anchor.name)}\` |`);
  }
  lines.push('');
  return lines.join('\n');
}

const files = walk(sourceRoot)
  .map(fullPath => {
    const path = relative(sourceRoot, fullPath).replaceAll('\\', '/');
    const text = readFileSync(fullPath, 'utf8');
    const anchors = extractAnchors(text);
    const specifiers = extractImportSpecifiers(text);
    const publicSurface = extractPublicSurface(text, anchors);
    return {
      fullPath,
      path,
      group: groupFor(path),
      lines: countLines(text),
      anchors,
      importantAnchors: compactAnchors(anchors),
      publicSurface,
      specifiers,
      dependencyGroups: internalDependencyGroups(specifiers),
      role: '',
    };
  })
  .sort((a, b) => a.path.localeCompare(b.path));

for (const file of files) file.role = inferRole(file.path, file.anchors, file.publicSurface, file.specifiers);

rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

const grouped = new Map();
for (const file of files) {
  if (!grouped.has(file.group)) grouped.set(file.group, []);
  grouped.get(file.group).push(file);
}

const totalLines = files.reduce((sum, file) => sum + file.lines, 0);
const totalAnchors = files.reduce((sum, file) => sum + file.anchors.length, 0);
const totalImportantAnchors = files.reduce((sum, file) => sum + file.importantAnchors.length, 0);
const filesWithAnchors = files.filter(file => file.anchors.length > 0).length;
const filesWithExports = files.filter(file => file.publicSurface.length > 0).length;

const readme = [];
readme.push('# Source File Inventory');
readme.push('');
readme.push('## Purpose');
readme.push('Provide a generated per-file inventory for every `.ts` and `.tsx` file under `restored-src/src`, including file role inference, important line anchors, public surface, and internal dependency groups.');
readme.push('');
readme.push('## Source Facts');
readme.push(`- Indexed source files: ${files.length}.`);
readme.push(`- Total source lines: ${totalLines}.`);
readme.push(`- Files with detected feature anchors: ${filesWithAnchors}.`);
readme.push(`- Files with detected public surface: ${filesWithExports}.`);
readme.push(`- Detected feature anchors before compaction: ${totalAnchors}.`);
readme.push(`- Important anchors retained in this inventory: ${totalImportantAnchors}.`);
readme.push('- The generator is `docs/04-file-index/generate-source-file-inventory.mjs`.');
readme.push('- File roles are marked as inference because they are derived from local source text and paths.');
readme.push('');
readme.push('## Inventory Files');
for (const [group, groupFiles] of grouped) {
  readme.push(`- [${group}.md](${group}.md): ${groupFiles.length} files.`);
}
readme.push('');
readme.push('## Method');
readme.push('The generator scans local source text for imports, exports, top-level declarations, nested methods, and type members. It then keeps a compact set of important anchors per file, prioritizing public and top-level entries.');
readme.push('');
readme.push('## Risks');
readme.push('- Role descriptions are heuristic and must be checked against source before behavior changes.');
readme.push('- Some source-map recovery gaps can leave import specifiers without corresponding recovered files.');
readme.push('- The inventory is optimized for agent navigation, not full semantic analysis.');
readme.push('');
writeFileSync(join(outDir, 'README.md'), `${readme.join('\n')}\n`);

for (const [group, groupFiles] of grouped) {
  const lines = [];
  lines.push(`# Source File Inventory: ${group}`);
  lines.push('');
  lines.push('## Purpose');
  lines.push(`List file roles, important anchors, and dependency groups for files in the \`${group}\` group.`);
  lines.push('');
  lines.push('## Source Facts');
  lines.push(`- Files in this group: ${groupFiles.length}.`);
  lines.push(`- Files with detected feature anchors: ${groupFiles.filter(file => file.anchors.length > 0).length}.`);
  lines.push(`- Files with detected public surface: ${groupFiles.filter(file => file.publicSurface.length > 0).length}.`);
  lines.push(`- Source lines in this group: ${groupFiles.reduce((sum, file) => sum + file.lines, 0)}.`);
  lines.push('');
  lines.push('## Files');
  lines.push('');
  for (const file of groupFiles) lines.push(renderFileSection(file));
  writeFileSync(join(outDir, `${group}.md`), `${lines.join('\n')}\n`);
}

const manifest = {
  generatedBy: relative(repoRoot, fileURLToPath(import.meta.url)).replaceAll('\\', '/'),
  sourceRoot: 'restored-src/src',
  sourceFiles: files.length,
  totalLines,
  filesWithAnchors,
  filesWithExports,
  totalAnchors,
  totalImportantAnchors,
  groups: Object.fromEntries([...grouped.entries()].map(([group, groupFiles]) => [group, groupFiles.length])),
  files: files.map(file => ({
    path: file.path,
    lines: file.lines,
    group: file.group,
    role: file.role,
    publicSurface: file.publicSurface,
    importantAnchors: file.importantAnchors.map(({ line, depth, kind, name }) => ({ line, depth, kind, name })),
    dependencyGroups: file.dependencyGroups,
  })),
};
writeFileSync(join(outDir, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`);

if (files.some(file => !statSync(file.fullPath).isFile())) {
  throw new Error('Inventory included a missing source file');
}

console.log(`Inventoried ${files.length} source files into ${outDir}`);
