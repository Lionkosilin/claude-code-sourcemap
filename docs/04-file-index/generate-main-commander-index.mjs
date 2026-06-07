import fs from 'fs'
import path from 'path'

const rootDir = path.resolve(new URL('../..', import.meta.url).pathname)
const sourcePath = path.join(rootDir, 'restored-src/src/main.tsx')
const outputPath = path.join(rootDir, 'docs/04-file-index/main-commander-index.md')

const source = fs.readFileSync(sourcePath, 'utf8')
const lines = source.split('\n')

function lineNumberAt(index) {
  let line = 1
  for (let i = 0; i < index; i++) {
    if (source.charCodeAt(i) === 10) line++
  }
  return line
}

function sourceLine(line) {
  return (lines[line - 1] ?? '').trim()
}

function firstStringArgFromIndex(openParenIndex) {
  const rest = source.slice(openParenIndex + 1)
  const match = rest.match(/^\s*(['"`])([\s\S]*?)\1/)
  return match?.[2] ?? ''
}

function snippetAround(index, max = 140) {
  const line = sourceLine(lineNumberAt(index)).replace(/\s+/g, ' ')
  return line.length > max ? `${line.slice(0, max - 3)}...` : line
}

function isCommentOnlyMatch(index) {
  const trimmed = sourceLine(lineNumberAt(index)).trim()
  return trimmed.startsWith('//') || trimmed.startsWith('*') || trimmed.startsWith('/*')
}

const commandRegistrations = []

const rootNameMatch = /program\.name\(\s*(['"`])([\s\S]*?)\1\s*\)/g.exec(source)
if (rootNameMatch) {
  commandRegistrations.push({
    index: rootNameMatch.index,
    line: lineNumberAt(rootNameMatch.index),
    owner: 'program',
    command: rootNameMatch[2],
    kind: 'root',
    snippet: snippetAround(rootNameMatch.index),
  })
}

const commandRegex = /([A-Za-z_$][\w$]*|program)\.command\(/g
for (const match of source.matchAll(commandRegex)) {
  const command = firstStringArgFromIndex(match.index + match[0].length - 1)
  commandRegistrations.push({
    index: match.index,
    line: lineNumberAt(match.index),
    owner: match[1],
    command,
    kind: 'subcommand',
    snippet: snippetAround(match.index),
  })
}

commandRegistrations.sort((a, b) => a.index - b.index)

function commandFor(index) {
  let current = commandRegistrations[0]
  for (const registration of commandRegistrations) {
    if (registration.index <= index) current = registration
    else break
  }
  return current
}

const optionEntries = []

const optionRegex = /\.option\(\s*(['"`])([\s\S]*?)\1/g
for (const match of source.matchAll(optionRegex)) {
  if (isCommentOnlyMatch(match.index)) continue
  const command = commandFor(match.index)
  optionEntries.push({
    line: lineNumberAt(match.index),
    command: command?.command ?? '',
    owner: command?.owner ?? '',
    method: 'option',
    option: match[2].replace(/\s+/g, ' '),
    snippet: snippetAround(match.index),
  })
}

const addOptionRegex = /\.addOption\(\s*new Option\(\s*(['"`])([\s\S]*?)\1/g
for (const match of source.matchAll(addOptionRegex)) {
  if (isCommentOnlyMatch(match.index)) continue
  const command = commandFor(match.index)
  optionEntries.push({
    line: lineNumberAt(match.index),
    command: command?.command ?? '',
    owner: command?.owner ?? '',
    method: 'addOption',
    option: match[2].replace(/\s+/g, ' '),
    snippet: snippetAround(match.index),
  })
}

optionEntries.sort((a, b) => a.line - b.line || a.option.localeCompare(b.option))

const actionEntries = []
const actionRegex = /\.action\(/g
for (const match of source.matchAll(actionRegex)) {
  const command = commandFor(match.index)
  actionEntries.push({
    line: lineNumberAt(match.index),
    command: command?.command ?? '',
    owner: command?.owner ?? '',
    snippet: snippetAround(match.index),
  })
}

function escapeCell(value) {
  return String(value).replace(/\|/g, '\\|').replace(/\n/g, ' ')
}

function table(headers, rows) {
  const headerLine = `| ${headers.join(' | ')} |`
  const separator = `| ${headers.map(() => '---').join(' | ')} |`
  const body = rows.map(row => `| ${row.map(escapeCell).join(' | ')} |`)
  return [headerLine, separator, ...body].join('\n')
}

const commandOptionCounts = new Map()
for (const entry of optionEntries) {
  const key = `${entry.owner}:${entry.command}:${entry.line <= 716 ? 'root' : 'sub'}`
  commandOptionCounts.set(key, (commandOptionCounts.get(key) ?? 0) + 1)
}

const commandRows = commandRegistrations.map(command => {
  const count = optionEntries.filter(entry => entry.command === command.command && entry.owner === command.owner && entry.line >= command.line).length
  const action = actionEntries.find(entry => entry.command === command.command && entry.owner === command.owner && entry.line >= command.line)
  return [
    command.line,
    command.kind,
    command.owner,
    command.command,
    count,
    action?.line ?? '',
    command.snippet,
  ]
})

const optionRows = optionEntries.map(entry => [
  entry.line,
  entry.owner,
  entry.command,
  entry.method,
  `\`${entry.option}\``,
  entry.snippet,
])

const actionRows = actionEntries.map(entry => [
  entry.line,
  entry.owner,
  entry.command,
  entry.snippet,
])

const markdown = `# Main Commander Index

## Purpose
Provide a generated line index for Commander command registration in \`restored-src/src/main.tsx\`.

## Source Facts
- Source file: \`restored-src/src/main.tsx\`.
- Detected command registrations: ${commandRegistrations.length}.
- Detected option registrations: ${optionEntries.length}.
- Detected action handlers: ${actionEntries.length}.
- Generator: \`docs/04-file-index/generate-main-commander-index.mjs\`.

## Inferred Use
This index is a navigation aid for later agents. It helps locate any Commander registrations that still remain in \`main.tsx\` after focused startup helper splits.

## Risks
- The generator uses text scanning, not TypeScript AST or Commander runtime introspection.
- Multiple option registrations can occur on the same source line.
- Command context is assigned to the nearest preceding command registration, which is useful for navigation but not a full semantic model.

## Command Registrations

${table(['Line', 'Kind', 'Owner', 'Command', 'Options After Line', 'First Action Line', 'Source Snippet'], commandRows)}

## Option Registrations

${table(['Line', 'Owner', 'Nearest Command', 'Method', 'Option', 'Source Snippet'], optionRows)}

## Action Handlers

${table(['Line', 'Owner', 'Nearest Command', 'Source Snippet'], actionRows)}
`

fs.writeFileSync(outputPath, markdown)
console.log(`Wrote ${outputPath}`)
console.log(JSON.stringify({
  commands: commandRegistrations.length,
  options: optionEntries.length,
  actions: actionEntries.length,
}, null, 2))
