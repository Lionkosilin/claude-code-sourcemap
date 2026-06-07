# Main Headless Commands Split Context - 2026-06-07

## Purpose
Record the context for extracting headless/non-interactive command filtering from `restored-src/src/main.tsx`.

## Source Facts
- Before this split, `restored-src/src/main.tsx` created `commandsHeadless` at line 1545.
- The block runs in the non-interactive branch after `validateNonInteractiveForceLoginOrg()` and before `getDefaultAppState()`.
- The block depends on `disableSlashCommands` and `commands`.
- `commandsHeadless` is later passed to `runHeadless(...)` at line 1752.
- `restored-src/src/types/command.ts` exports `Command` at line 205.
- `Command` is a `CommandBase` intersection with prompt, local, or local-JSX command variants.
- Prompt commands can set `disableNonInteractive`; local commands can set `supportsNonInteractive`.

## Constraints
- Preserve the existing filtering behavior exactly: disable all commands when `disableSlashCommands` is true.
- Preserve inclusion of prompt commands unless `disableNonInteractive` is true.
- Preserve inclusion of local commands only when `supportsNonInteractive` is true.
- Do not modify `package/`, `package 2/`, or source-map artifacts.

## Primary Goal
Move headless command filtering into a focused startup helper and update line indexes/handoff docs.

## Risks
- Changing boolean precedence would alter which slash commands are available to headless mode.
- Including `local-jsx` commands would expand non-interactive command behavior beyond the current source facts.
