# Main Ant Version Commands Split Context - 2026-06-07

## Purpose
Move the ant-only `up` and `rollback [target]` Commander registrations out of `restored-src/src/main.tsx` while preserving command order and feature gating.

## Source Facts
- Before this split, `restored-src/src/main.tsx` registered `up` in an `if ("external" === 'ant')` block immediately after `registerUpdateCommand(program)`.
- Before this split, `restored-src/src/main.tsx` registered `rollback [target]` in a second `if ("external" === 'ant')` block immediately after `up`.
- `up` dynamically imports `up` from `src/cli/up.js`; no corresponding restored source file exists under `restored-src/src/cli`.
- `rollback [target]` dynamically imports `rollback` from `src/cli/rollback.js`; no corresponding restored source file exists under `restored-src/src/cli`.
- `rollback [target]` has options `-l, --list`, `--dry-run`, and `--safe`.

## Constraints
- Preserve the exact `"external" === 'ant'` gates.
- Preserve command order: update, ant version commands, install, larger ant-only command block.
- Preserve dynamic import specifiers `src/cli/up.js` and `src/cli/rollback.js`.
- Do not move the larger ant-only `log`, `error`, `export`, `task`, or `completion` commands in this split.
- Do not modify `package/`, `package 2/`, or sourcemap originals.

## Expected Output
- A new `restored-src/src/startup/antVersionCommands.ts` helper.
- `restored-src/src/main.tsx` delegates `up` and `rollback [target]` registration to that helper.
- A new `docs/04-file-index/ant-version-commander-index.md` records the moved commands and line anchors.
- Handoff, audit, refactor plan, and generated indexes are updated after the split.

## Risks
- The string literal gate is a compile-time/runtime feature boundary; changing it would alter exposed commands.
- `rollback [target]` has typed option parameters that should remain equivalent.
- Moving these commands across `install [target]` would change help ordering.

## Open Questions
- No build or smoke-test script exists beyond manual/static verification from local package scripts.
- The `src/cli/up.js` and `src/cli/rollback.js` dynamic imports are present in the original `package/cli.js.map` `../src/main.tsx` source but their source files are not present in `package/cli.js.map` sources.
