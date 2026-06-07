# Main Commander Index

## Purpose
Provide a generated line index for Commander command registration in `restored-src/src/main.tsx`.

## Source Facts
- Source file: `restored-src/src/main.tsx`.
- Detected command registrations: 0.
- Detected option registrations: 0.
- Detected action handlers: 1.
- Generator: `docs/04-file-index/generate-main-commander-index.mjs`.

## Inferred Use
This index is a navigation aid for later agents. It helps locate any Commander registrations that still remain in `main.tsx` after focused startup helper splits.

## Risks
- The generator uses text scanning, not TypeScript AST or Commander runtime introspection.
- Multiple option registrations can occur on the same source line.
- Command context is assigned to the nearest preceding command registration, which is useful for navigation but not a full semantic model.

## Command Registrations

| Line | Kind | Owner | Command | Options After Line | First Action Line | Source Snippet |
| --- | --- | --- | --- | --- | --- | --- |

## Option Registrations

| Line | Owner | Nearest Command | Method | Option | Source Snippet |
| --- | --- | --- | --- | --- | --- |

## Action Handlers

| Line | Owner | Nearest Command | Source Snippet |
| --- | --- | --- | --- |
| 667 |  |  | program.action(async (prompt, options) => { |
