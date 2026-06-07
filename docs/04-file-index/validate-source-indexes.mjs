#!/usr/bin/env node
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = dirname(fileURLToPath(import.meta.url));
const repoRoot = join(scriptDir, '..', '..');
const sourceRoot = join(repoRoot, 'restored-src', 'src');
const inventoryDir = join(scriptDir, 'source-file-inventory');
const featureDir = join(scriptDir, 'source-feature-line-index');
const functionDir = join(scriptDir, 'source-function-index');
const directoryDir = join(scriptDir, 'source-directory-index');
const anchorDir = join(scriptDir, 'source-anchor-index');
const manifestPath = join(inventoryDir, 'manifest.json');
const directoryManifestPath = join(directoryDir, 'manifest.json');
const anchorManifestPath = join(anchorDir, 'manifest.json');

function walkSources(dir) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkSources(full));
    else if (entry.isFile() && /\.(ts|tsx)$/.test(entry.name)) {
      out.push(relative(sourceRoot, full).replaceAll('\\', '/'));
    }
  }
  return out.sort();
}

function listMarkdownFiles(dir) {
  return readdirSync(dir)
    .filter(name => name.endsWith('.md'))
    .map(name => join(dir, name))
    .sort();
}

const sourceTextCache = new Map();
function sourceText(sourcePath) {
  const full = join(sourceRoot, sourcePath);
  if (!existsSync(full) || !statSync(full).isFile()) return null;
  if (!sourceTextCache.has(sourcePath)) sourceTextCache.set(sourcePath, readFileSync(full, 'utf8'));
  return sourceTextCache.get(sourcePath);
}

function sourceLineCount(sourcePath) {
  const text = sourceText(sourcePath);
  if (text === null) return null;
  return text.split(/\r?\n/).length;
}

function parseReadmeNumber(readmePath, label) {
  const text = readFileSync(readmePath, 'utf8');
  const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = text.match(new RegExp(`- ${escaped}: (\\d+)\\.`));
  if (!match) throw new Error(`Missing README count "${label}" in ${relative(repoRoot, readmePath)}`);
  return Number(match[1]);
}

function validateGeneratedMarkdownTree(dir, { validateNames = false } = {}) {
  const errors = [];
  let sections = 0;
  let tableAnchors = 0;
  let inlineLineRefs = 0;
  let currentSource = null;

  for (const file of listMarkdownFiles(dir)) {
    const relFile = relative(repoRoot, file).replaceAll('\\', '/');
    const lines = readFileSync(file, 'utf8').split(/\r?\n/);

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const section = line.match(/^### `([^`]+)`/);
      if (section) {
        currentSource = section[1];
        sections++;
        if (sourceLineCount(currentSource) === null) errors.push(`${relFile}:${i + 1} missing source ${currentSource}`);
        continue;
      }

      const source = line.match(/^- Source: `restored-src\/src\/([^`]+)`/);
      if (source) {
        currentSource = source[1];
        if (sourceLineCount(currentSource) === null) errors.push(`${relFile}:${i + 1} missing source ${currentSource}`);
        continue;
      }

      const row = line.match(/^\|\s*(\d+)\s*\|.*\|\s*`([^`]+)`\s*\|/);
      if (row && currentSource) {
        tableAnchors++;
        validateSourceLine({
          errors,
          relFile,
          markdownLine: i + 1,
          sourcePath: currentSource,
          sourceLine: Number(row[1]),
          name: row[2],
          validateNames,
        });
      }

      for (const match of line.matchAll(/\bline (\d+) `([^`]+)`/g)) {
        if (!currentSource) continue;
        inlineLineRefs++;
        validateSourceLine({
          errors,
          relFile,
          markdownLine: i + 1,
          sourcePath: currentSource,
          sourceLine: Number(match[1]),
          name: match[2],
          validateNames,
        });
      }
    }
  }

  return { sections, tableAnchors, inlineLineRefs, errors };
}

function validateSourceLine({ errors, relFile, markdownLine, sourcePath, sourceLine, name, validateNames }) {
  const text = sourceText(sourcePath);
  if (text === null) {
    errors.push(`${relFile}:${markdownLine} line ${sourceLine} for missing source ${sourcePath}`);
    return;
  }

  const sourceLines = text.split(/\r?\n/);
  if (sourceLine < 1 || sourceLine > sourceLines.length) {
    errors.push(`${relFile}:${markdownLine} line ${sourceLine} outside ${sourcePath} lines 1-${sourceLines.length}`);
    return;
  }

  if (!validateNames) return;
  if (!/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(name) && name !== 'default') return;
  if (!sourceLines[sourceLine - 1].includes(name)) {
    errors.push(`${relFile}:${markdownLine} line ${sourceLine} in ${sourcePath} does not contain indexed name ${name}`);
  }
}

function assertEqual(errors, label, actual, expected) {
  if (actual !== expected) errors.push(`${label}: expected ${expected}, got ${actual}`);
}

const errors = [];
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
const directoryManifest = existsSync(directoryManifestPath) ? JSON.parse(readFileSync(directoryManifestPath, 'utf8')) : null;
const anchorManifest = existsSync(anchorManifestPath) ? JSON.parse(readFileSync(anchorManifestPath, 'utf8')) : null;
const sourceFiles = walkSources(sourceRoot);
const manifestPaths = manifest.files.map(file => file.path).sort();
const duplicateManifestPaths = manifestPaths.filter((path, index) => index > 0 && path === manifestPaths[index - 1]);
const missingFromManifest = sourceFiles.filter(path => !manifestPaths.includes(path));
const extraInManifest = manifestPaths.filter(path => !sourceFiles.includes(path));
const filesWithoutImportantAnchors = manifest.files.filter(file => !file.importantAnchors || file.importantAnchors.length === 0).map(file => file.path);

assertEqual(errors, 'manifest.sourceFiles', manifest.sourceFiles, sourceFiles.length);
assertEqual(errors, 'manifest.files.length', manifest.files.length, sourceFiles.length);
if (duplicateManifestPaths.length > 0) errors.push(`duplicate manifest paths: ${duplicateManifestPaths.slice(0, 10).join(', ')}`);
if (missingFromManifest.length > 0) errors.push(`sources missing from manifest: ${missingFromManifest.slice(0, 10).join(', ')}`);
if (extraInManifest.length > 0) errors.push(`manifest paths missing from source tree: ${extraInManifest.slice(0, 10).join(', ')}`);
if (filesWithoutImportantAnchors.length > 0) errors.push(`files without important anchors: ${filesWithoutImportantAnchors.slice(0, 10).join(', ')}`);

let manifestImportantAnchors = 0;
for (const file of manifest.files) {
  const lineCount = sourceLineCount(file.path);
  if (lineCount === null) {
    errors.push(`manifest references missing source ${file.path}`);
    continue;
  }
  for (const anchor of file.importantAnchors ?? []) {
    manifestImportantAnchors++;
    if (anchor.line < 1 || anchor.line > lineCount) {
      errors.push(`manifest anchor ${file.path}:${anchor.line} outside 1-${lineCount}`);
    }
  }
}

assertEqual(errors, 'manifest.totalImportantAnchors', manifest.totalImportantAnchors, manifestImportantAnchors);

const featureReadme = join(featureDir, 'README.md');
const inventoryReadme = join(inventoryDir, 'README.md');
const functionReadme = join(functionDir, 'README.md');
assertEqual(errors, 'feature README indexed files', parseReadmeNumber(featureReadme, 'Indexed source files'), manifest.sourceFiles);
assertEqual(errors, 'feature README files with anchors', parseReadmeNumber(featureReadme, 'Files with detected feature anchors'), manifest.filesWithAnchors);
assertEqual(errors, 'feature README detected anchors', parseReadmeNumber(featureReadme, 'Detected feature anchors'), manifest.totalAnchors);
assertEqual(errors, 'inventory README indexed files', parseReadmeNumber(inventoryReadme, 'Indexed source files'), manifest.sourceFiles);
assertEqual(errors, 'inventory README total source lines', parseReadmeNumber(inventoryReadme, 'Total source lines'), manifest.totalLines);
assertEqual(errors, 'inventory README files with anchors', parseReadmeNumber(inventoryReadme, 'Files with detected feature anchors'), manifest.filesWithAnchors);
assertEqual(errors, 'inventory README retained anchors', parseReadmeNumber(inventoryReadme, 'Important anchors retained in this inventory'), manifest.totalImportantAnchors);

const featureTree = validateGeneratedMarkdownTree(featureDir, { validateNames: true });
const inventoryTree = validateGeneratedMarkdownTree(inventoryDir, { validateNames: false });
const functionTree = validateGeneratedMarkdownTree(functionDir, { validateNames: true });
errors.push(...featureTree.errors, ...inventoryTree.errors, ...functionTree.errors);

const functionDeclarations = parseReadmeNumber(functionReadme, 'Detected top-level declarations');

let directoryFiles = 0;
let directoryLines = 0;
let directoryImportantAnchors = 0;
let directoryFilePaths = [];
let directoryCount = 0;
let anchorOccurrences = 0;
let uniqueAnchorNames = 0;
let duplicateAnchorNames = 0;
let anchorMarkdownRows = 0;

if (directoryManifest === null) {
  errors.push('missing source directory index manifest');
} else {
  const directoryReadme = join(directoryDir, 'README.md');
  directoryCount = directoryManifest.directories.length;
  directoryFiles = directoryManifest.directories.reduce((sum, dir) => sum + dir.sourceFiles, 0);
  directoryLines = directoryManifest.directories.reduce((sum, dir) => sum + dir.lines, 0);
  directoryImportantAnchors = directoryManifest.directories.reduce((sum, dir) => sum + dir.importantAnchors, 0);
  directoryFilePaths = directoryManifest.directories.flatMap(dir => dir.files.map(file => file.path)).sort();
  const duplicateDirectoryFilePaths = directoryFilePaths.filter((path, index) => index > 0 && path === directoryFilePaths[index - 1]);
  const directoryMissingFiles = manifestPaths.filter(path => !directoryFilePaths.includes(path));
  const directoryExtraFiles = directoryFilePaths.filter(path => !manifestPaths.includes(path));

  assertEqual(errors, 'directory manifest sourceDirectories', directoryManifest.sourceDirectories, directoryManifest.directories.length);
  assertEqual(errors, 'directory manifest sourceFiles', directoryManifest.sourceFiles, manifest.sourceFiles);
  assertEqual(errors, 'directory manifest totalLines', directoryManifest.totalLines, manifest.totalLines);
  assertEqual(errors, 'directory manifest totalImportantAnchors', directoryManifest.totalImportantAnchors, manifest.totalImportantAnchors);
  assertEqual(errors, 'directory file total', directoryFiles, manifest.sourceFiles);
  assertEqual(errors, 'directory line total', directoryLines, manifest.totalLines);
  assertEqual(errors, 'directory important anchor total', directoryImportantAnchors, manifest.totalImportantAnchors);
  assertEqual(errors, 'directory README directory count', parseReadmeNumber(directoryReadme, 'Source directories indexed'), directoryManifest.sourceDirectories);
  assertEqual(errors, 'directory README source files', parseReadmeNumber(directoryReadme, 'Source files represented'), directoryManifest.sourceFiles);
  assertEqual(errors, 'directory README total lines', parseReadmeNumber(directoryReadme, 'Total source lines represented'), directoryManifest.totalLines);
  assertEqual(errors, 'directory README important anchors', parseReadmeNumber(directoryReadme, 'Important anchors represented'), directoryManifest.totalImportantAnchors);

  if (duplicateDirectoryFilePaths.length > 0) errors.push(`duplicate directory-index file paths: ${duplicateDirectoryFilePaths.slice(0, 10).join(', ')}`);
  if (directoryMissingFiles.length > 0) errors.push(`manifest files missing from directory index: ${directoryMissingFiles.slice(0, 10).join(', ')}`);
  if (directoryExtraFiles.length > 0) errors.push(`directory-index files missing from inventory manifest: ${directoryExtraFiles.slice(0, 10).join(', ')}`);
}

if (anchorManifest === null) {
  errors.push('missing source anchor index manifest');
} else {
  const anchorReadme = join(anchorDir, 'README.md');
  const inventoryAnchors = manifest.files.flatMap(file => (file.importantAnchors ?? []).map(anchor => ({
    name: anchor.name,
    file: file.path,
    line: anchor.line,
    depth: anchor.depth,
    kind: anchor.kind,
    directory: file.path.includes('/') ? file.path.split('/').slice(0, -1).join('/') : '(root)',
  })));
  const inventoryAnchorKeys = inventoryAnchors.map(anchor => `${anchor.name}\u0000${anchor.file}\u0000${anchor.line}\u0000${anchor.depth}\u0000${anchor.kind}`).sort();
  const lookupAnchorKeys = anchorManifest.anchors.map(anchor => `${anchor.name}\u0000${anchor.file}\u0000${anchor.line}\u0000${anchor.depth}\u0000${anchor.kind}`).sort();
  const manifestAnchorKeySet = new Set(lookupAnchorKeys);
  const markdownAnchorKeys = [];
  const missingLookupAnchors = inventoryAnchorKeys.filter((key, index) => key !== lookupAnchorKeys[index]);
  const extraLookupAnchors = lookupAnchorKeys.filter((key, index) => key !== inventoryAnchorKeys[index]);
  const inventoryNameCounts = new Map();
  for (const anchor of inventoryAnchors) inventoryNameCounts.set(anchor.name, (inventoryNameCounts.get(anchor.name) ?? 0) + 1);

  anchorOccurrences = anchorManifest.anchorOccurrences;
  uniqueAnchorNames = anchorManifest.uniqueAnchorNames;
  duplicateAnchorNames = anchorManifest.duplicateAnchorNames;

  assertEqual(errors, 'anchor manifest occurrences', anchorManifest.anchorOccurrences, inventoryAnchors.length);
  assertEqual(errors, 'anchor manifest unique names', anchorManifest.uniqueAnchorNames, inventoryNameCounts.size);
  assertEqual(errors, 'anchor manifest duplicate names', anchorManifest.duplicateAnchorNames, [...inventoryNameCounts.values()].filter(count => count > 1).length);
  assertEqual(errors, 'anchor manifest source files', anchorManifest.sourceFiles, new Set(inventoryAnchors.map(anchor => anchor.file)).size);
  assertEqual(errors, 'anchor README occurrences', parseReadmeNumber(anchorReadme, 'Anchor occurrences indexed'), anchorManifest.anchorOccurrences);
  assertEqual(errors, 'anchor README unique names', parseReadmeNumber(anchorReadme, 'Unique anchor names indexed'), anchorManifest.uniqueAnchorNames);
  assertEqual(errors, 'anchor README duplicate names', parseReadmeNumber(anchorReadme, 'Anchor names with multiple occurrences'), anchorManifest.duplicateAnchorNames);
  assertEqual(errors, 'anchor README source files', parseReadmeNumber(anchorReadme, 'Source files represented'), anchorManifest.sourceFiles);

  if (missingLookupAnchors.length > 0) errors.push(`anchor lookup missing inventory anchors: ${missingLookupAnchors.slice(0, 5).join(', ')}`);
  if (extraLookupAnchors.length > 0) errors.push(`anchor lookup has extra anchors: ${extraLookupAnchors.slice(0, 5).join(', ')}`);

  for (const anchor of anchorManifest.anchors) {
    const count = sourceLineCount(anchor.file);
    if (count === null) errors.push(`anchor lookup references missing source ${anchor.file}`);
    else if (anchor.line < 1 || anchor.line > count) errors.push(`anchor lookup line ${anchor.file}:${anchor.line} outside 1-${count}`);
  }

  for (const markdownFile of listMarkdownFiles(anchorDir).filter(file => !file.endsWith('/README.md'))) {
    const relFile = relative(repoRoot, markdownFile).replaceAll('\\', '/');
    const lines = readFileSync(markdownFile, 'utf8').split(/\r?\n/);
    for (let i = 0; i < lines.length; i++) {
      const row = lines[i].match(/^\| `([^`]+)` \| `restored-src\/src\/([^`]+)` \| (\d+) \| ([^|]+) \| `([^`]+)` \| (\d+) \|$/);
      if (!row) continue;
      anchorMarkdownRows++;
      const [, name, file, line, kind, , depth] = row;
      const key = `${name}\u0000${file}\u0000${Number(line)}\u0000${Number(depth)}\u0000${kind.trim()}`;
      markdownAnchorKeys.push(key);
      if (!manifestAnchorKeySet.has(key)) errors.push(`${relFile}:${i + 1} anchor row not found in anchor manifest: ${name} ${file}:${line}`);
      const count = sourceLineCount(file);
      if (count === null) errors.push(`${relFile}:${i + 1} anchor row references missing source ${file}`);
      else if (Number(line) < 1 || Number(line) > count) errors.push(`${relFile}:${i + 1} anchor row line ${file}:${line} outside 1-${count}`);
    }
  }

  const sortedMarkdownAnchorKeys = markdownAnchorKeys.sort();
  const missingMarkdownAnchors = lookupAnchorKeys.filter((key, index) => key !== sortedMarkdownAnchorKeys[index]);
  const extraMarkdownAnchors = sortedMarkdownAnchorKeys.filter((key, index) => key !== lookupAnchorKeys[index]);
  assertEqual(errors, 'anchor markdown rows', anchorMarkdownRows, anchorManifest.anchorOccurrences);
  if (missingMarkdownAnchors.length > 0) errors.push(`anchor Markdown missing manifest anchors: ${missingMarkdownAnchors.slice(0, 5).join(', ')}`);
  if (extraMarkdownAnchors.length > 0) errors.push(`anchor Markdown has extra anchors: ${extraMarkdownAnchors.slice(0, 5).join(', ')}`);
}

const summary = {
  sourceFiles: sourceFiles.length,
  manifestFiles: manifest.files.length,
  sourceDirectories: directoryCount,
  anchorOccurrences,
  uniqueAnchorNames,
  duplicateAnchorNames,
  filesWithAnchors: manifest.filesWithAnchors,
  filesWithoutImportantAnchors: filesWithoutImportantAnchors.length,
  totalFeatureAnchors: manifest.totalAnchors,
  retainedImportantAnchors: manifest.totalImportantAnchors,
  topLevelDeclarations: functionDeclarations,
  generatedMarkdown: {
    sections: featureTree.sections + inventoryTree.sections + functionTree.sections,
    tableAnchors: featureTree.tableAnchors + inventoryTree.tableAnchors + functionTree.tableAnchors,
    inlineLineRefs: featureTree.inlineLineRefs + inventoryTree.inlineLineRefs + functionTree.inlineLineRefs,
    anchorLookupRows: anchorMarkdownRows,
  },
  errors: errors.length,
};

if (errors.length > 0) {
  console.error(JSON.stringify({ ...summary, firstErrors: errors.slice(0, 20) }, null, 2));
  process.exit(1);
}

console.log(JSON.stringify(summary, null, 2));
