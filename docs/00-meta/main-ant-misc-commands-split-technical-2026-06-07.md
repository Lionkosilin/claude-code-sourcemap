# Main Ant Misc Commands Split Technical Checklist - 2026-06-07

## Task
Move ant-only `log`, `error`, `export`, `task`, and `completion <shell>` Commander registrations out of `restored-src/src/main.tsx` while preserving behavior.

## Checklist
- ✅ Confirmed the source block starts at the `if ("external" === 'ant')` after `registerInstallCommand(program)`.
- ✅ Confirmed the source block ends before `profileCheckpoint('run_before_parse')`.
- ✅ Confirmed direct dependencies: `Command`, `validateUuid`, `TASK_STATUSES`, and dynamic `../cli/handlers/ant.js` imports after movement.
- ✅ Create a new startup helper for ant misc command registration.
- ✅ Replace the inline ant misc block in `restored-src/src/main.tsx` with a helper call.
- ✅ Verify helper imports, moved dynamic import paths, and removed unused `TASK_STATUSES` import from `main.tsx`.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Verify `restored-src/src/main.tsx` export parity against `package/cli.js.map`.
- ✅ Verify generated line anchors, focused Commander indexes, and docs paths.
- ✅ Update handoff, audit, and refactor docs with the new split.

## Source Facts
- `validateUuid` is exported by `restored-src/src/utils/uuid.ts`.
- `TASK_STATUSES` is exported by `restored-src/src/utils/tasks.ts`.
- `main.tsx` still needs `validateUuid` outside this block, but `TASK_STATUSES` is only used by the moved `task update <id>` command.
- All moved command handlers are dynamically imported through the runtime `../cli/handlers/ant.js` specifier; no corresponding restored source file exists under `restored-src/src/cli/handlers`.

## Implementation Notes
- The helper should accept the root Commander program because `completionHandler` needs the same program object.
- Preserve the nested `if ("external" === 'ant')` around task command registration to reduce source-shape risk.
- Keep this as one command-family split; do not split individual task subcommands in the same step.

## Verification Evidence
- ✅ `restored-src/src/startup/antMiscCommands.ts` exists and has 108 lines using the generated-index newline split basis.
- ✅ `restored-src/src/main.tsx` currently has about 3064 lines after later compatible splits.
- ✅ Generated indexes now cover 1935 `.ts` and `.tsx` source files.
- ✅ Source-function index: 12570 rows.
- ✅ Source-feature-line index: 18128 rows.
- ✅ Source-file inventory: 11815 important-anchor rows.
- ✅ `docs/04-file-index/main-commander-index.md` reports 4 command registrations, 76 options, and 4 action handlers in `restored-src/src/main.tsx`.
- ✅ Focused Commander index validation includes `docs/04-file-index/ant-misc-commander-index.md` with 31 rows.
- ✅ Export parity against `package/cli.js.map` preserved `main.tsx` exports: 2 original and 2 current, no missing or added export names.
- ✅ `main.tsx` no longer contains inline `program.command('log')`, `program.command('error')`, `program.command('export')`, `taskCmd.command`, or `program.command('completion <shell>')` registrations.
- ✅ `main.tsx` no longer imports `TASK_STATUSES`; `restored-src/src/startup/antMiscCommands.ts` imports it from `restored-src/src/utils/tasks.ts`.
- ✅ Dynamic import check confirms `../cli/handlers/ant.js` remains an unresolved restored-source gap that was already present as `./cli/handlers/ant.js` in the original `../src/main.tsx` sourcemap source.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` still match the same files under `package 2`.
