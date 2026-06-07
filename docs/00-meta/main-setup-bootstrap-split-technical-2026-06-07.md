# Main Setup Bootstrap Split Technical Checklist - 2026-06-07

## Task
Extract root action setup/bootstrap orchestration from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm source block starts after structured output handling.
- ✅ Confirm source block ends after `action_after_setup`.
- ✅ Confirm returned values: `preSetupCwd`, `commandsPromise`, and `agentDefsPromise`.
- ✅ Confirm dependencies: `feature(...)`, `getCwd(...)`, `getCommands(...)`, `getAgentDefinitionsWithOverrides(...)`, `initBuiltinPlugins(...)`, `initBundledSkills(...)`, `validateUuid(...)`, `profileCheckpoint(...)`, `logForDebugging(...)`, and setup options.
- ✅ Create a new startup helper for setup/bootstrap orchestration.
- ✅ Replace inline block in `restored-src/src/main.tsx` with helper call.
- ✅ Remove no-longer-needed imports from `restored-src/src/main.tsx`.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Add focused file index for the new helper.
- ✅ Verify generated line anchors, focused indexes, docs paths, placeholder scan, package artifact equality, and facade exports.
- ✅ Update handoff, audit, and refactor docs with the new split.

## Source Facts
- `setup(...)` is exported by `restored-src/src/setup.ts`.
- `getCommands(...)` is exported by `restored-src/src/commands.ts`.
- `getAgentDefinitionsWithOverrides(...)` and `AgentDefinitionsResult` are exported by `restored-src/src/tools/AgentTool/loadAgentsDir.ts`.
- `Command` is exported by `restored-src/src/types/command.ts`.
- `PermissionMode` is exported by `restored-src/src/types/permissions.ts`.
- `validateUuid(...)` is exported by `restored-src/src/utils/uuid.ts`.

## Implementation Notes
- The helper should keep `setup()` as a dynamic import.
- The helper should return optional promises rather than awaiting command/agent loading.
- Keep replay-user-message handling in `restored-src/src/main.tsx`.

## Verification Evidence
- ✅ Added `restored-src/src/startup/setupBootstrap.ts`.
- ✅ `restored-src/src/main.tsx` calls `prepareSetupBootstrap(...)` at line 1020 after structured output handling and before replay-user-message handling.
- ✅ `restored-src/src/main.tsx` no longer imports `initBuiltinPlugins(...)` or `initBundledSkills(...)` directly.
- ✅ `prepareSetupBootstrap(...)` keeps `setup()` as a dynamic import from `restored-src/src/setup.ts`.
- ✅ `prepareSetupBootstrap(...)` returns `preSetupCwd`, `commandsPromise`, and `agentDefsPromise` for later use in `restored-src/src/main.tsx`.
- ✅ Added focused index `docs/04-file-index/setup-bootstrap-index.md`.
- ✅ Regenerated source-function index: 1935 source files, 12570 rows.
- ✅ Regenerated source-feature-line index: 1935 source files, 18128 feature anchors.
- ✅ Regenerated source-file inventory: 1935 source files, 11815 important-anchor rows, 513599 total source lines.
- ✅ Regenerated Commander index: 0 command registrations, 0 option registrations, 1 action handler.
- ✅ Generated line-anchor validation checked 42513 rows with 0 errors.
- ✅ Focused moved-index validation checked 33 focused indexes, including `docs/04-file-index/setup-bootstrap-index.md`, with 0 errors.
- ✅ Docs path validation checked 206 Markdown files with 0 errors.
- ✅ Stale-stat phrase scan found no legacy count references after updating older evidence.
- ✅ placeholder scan found only intentional recovered source symbol names: `TODO_WRITE_TOOL_NAME` and `TODO_REMINDER_CONFIG`.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` remain byte-identical to the corresponding `package 2` files.
- ✅ Facade export validation checked `main()`, `startDeferredPrefetches`, `getCommands(...)`, `getTools`, and `getAllBaseTools` with 0 errors.
- ❓ Runtime/build verification remains limited because this workspace has no identified TypeScript config or package script for the restored source tree.
