# Main Root Options Split Technical Checklist - 2026-06-07

## Task
Extract the root `claude` base option registration chain from `restored-src/src/main.tsx` into a startup helper.

## Checklist
- ✅ Confirm the source block starts at `program.name('claude')`.
- ✅ Confirm the source block ends before `.action(async (prompt, options) => {`.
- ✅ Confirm direct dependencies: `Option`, `InvalidArgumentError`, and `PERMISSION_MODES`.
- ✅ Create a new startup helper for root base option registration.
- ✅ Replace the inline root option chain in `restored-src/src/main.tsx` with a helper call.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Verify `restored-src/src/main.tsx` export parity against `package/cli.js.map`.
- ✅ Verify Commander registration counts and line anchors.
- ✅ Update handoff, audit, and refactor docs with the new split.

## Source Facts
- `restored-src/src/main.tsx` currently keeps the root action body inline.
- `restored-src/src/startup/rootOptions.ts` registers 64 root base options.
- `docs/04-file-index/main-commander-index.md` now shows zero command registrations, zero option registrations, and one action handler in `main.tsx`.
- `PERMISSION_MODES` is imported in `restored-src/src/startup/rootOptions.ts` and used by the root `--permission-mode <mode>` option.

## Implementation Notes
- The helper should mutate the existing Commander program and return nothing.
- Keep `program.action(...).version(...)` in `main.tsx` so the huge default action body does not move.
- Keep `registerConditionalRootOptions(program)` after `.version(...)`, matching the existing order.

## Verification Evidence
- Created `restored-src/src/startup/rootOptions.ts` with `registerRootOptions(program: CommanderCommand): void`.
- `restored-src/src/main.tsx` now calls `registerRootOptions(program);` before `program.action(...)` and no longer contains `program.name('claude')`, `new Option(...)`, `InvalidArgumentError`, or `PERMISSION_MODES`.
- Root option parity check found 64 root option/addOption calls in the original sourcemap source block and 64 in `restored-src/src/startup/rootOptions.ts`.
- Generated indexes now cover 1935 `.ts` and `.tsx` source files.
- Source-function index: 12570 rows.
- Source-feature-line index: 18128 rows.
- Source-file inventory: 11815 rows.
- Commander index: 0 command registrations, 0 option registrations, and 1 action handler in `restored-src/src/main.tsx`.
- Root options index: `docs/04-file-index/root-options-index.md` lists moved option groups, parsers, and line anchors.
- Export parity against `package/cli.js.map`: `restored-src/src/main.tsx` keeps 2 exports and `restored-src/src/commands.ts` keeps 26 exports, with no missing or added names.
- Generated line-anchor validation checked 42386 generated rows with zero out-of-range rows.
- Focused Commander validation checked `docs/04-file-index/root-options-index.md` plus the remaining Commander indexes with zero out-of-range rows.
- Documentation path validation checked 3357 source/doc references with zero missing references.
- recovered-symbol scan found only intentional source symbol names from recovered code: `TODO_WRITE_TOOL_NAME` and `TODO_REMINDER_CONFIG`.
- `package/cli.js`, `package/cli.js.map`, and `package/package.json` remain byte-identical to their `package 2` counterparts.
- No local build or TypeScript check script is available; `package/package.json` only defines a guarded `prepare` script.
