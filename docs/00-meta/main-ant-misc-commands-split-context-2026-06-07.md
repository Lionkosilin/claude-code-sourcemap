# Main Ant Misc Commands Split Context - 2026-06-07

## Purpose
Move the remaining ant-only `log`, `error`, `export`, `task`, and `completion <shell>` Commander registrations out of `restored-src/src/main.tsx` while preserving command order, nested task subcommands, and feature gating.

## Source Facts
- Before this split, `restored-src/src/main.tsx` registered the remaining ant-only command block after `registerInstallCommand(program)`.
- The outer command block is gated by `if ("external" === 'ant')`.
- The block defines a local `validateLogId(value: string)` helper that calls `validateUuid(value)` and otherwise returns `Number(value)`.
- Before this split, `log`, `error`, `export`, and `completion <shell>` dynamically imported handlers from `./cli/handlers/ant.js`.
- After this split, the helper imports the same runtime handler module through `../cli/handlers/ant.js`.
- The nested `task` command creates `taskCmd` and registers `create <subject>`, `list`, `get <id>`, `update <id>`, and `dir` subcommands.
- `task update <id>` uses `TASK_STATUSES.join(', ')` from `restored-src/src/utils/tasks.ts`.
- `completion <shell>` passes the root Commander program to `completionHandler(shell, opts, program)`.

## Constraints
- Preserve the exact `"external" === 'ant'` outer gate and the nested task gate.
- Preserve command order inside the block.
- Preserve all command names, argument names, descriptions, options, action parameter types, and dynamic handler imports.
- Adjust dynamic imports from `./cli/handlers/ant.js` to `../cli/handlers/ant.js` because the helper will live under `restored-src/src/startup`.
- Do not modify `package/`, `package 2/`, or sourcemap originals.

## Expected Output
- A new `restored-src/src/startup/antMiscCommands.ts` helper.
- `restored-src/src/main.tsx` delegates the remaining ant-only command block to that helper.
- A new `docs/04-file-index/ant-misc-commander-index.md` records moved commands, task subcommands, options, and runtime wiring.
- Handoff, audit, refactor plan, and generated indexes are updated after the split.

## Risks
- The nested `taskCmd` registration can be mis-indexed if it is split into multiple helpers too early.
- `completionHandler` depends on receiving the same root `program` object.
- Removing `TASK_STATUSES` from `main.tsx` is safe only if no remaining `main.tsx` code references it.

## Open Questions
- No build or smoke-test script exists beyond manual/static verification from local package scripts.
