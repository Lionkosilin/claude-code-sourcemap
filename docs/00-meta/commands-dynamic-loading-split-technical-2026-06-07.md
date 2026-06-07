# Commands Dynamic Loading Split Technical 2026-06-07

## Purpose
Track implementation of the commands dynamic loading extraction.

## Source Facts
- `loadAllCommands` now lives in `restored-src/src/commands/registry/dynamicLoading.ts`.
- Existing callers do not import `loadAllCommands` directly; they call public facade functions from `restored-src/src/commands.ts`.

## Key Files
- `restored-src/src/commands.ts`
- `restored-src/src/commands/registry/dynamicLoading.ts`
- `docs/05-refactor-plans/commands-ts-split-plan.md`

## Main Interfaces
No public export names should be removed or renamed.

## Runtime Flow
Dynamic command source loading should keep the same order: bundled skills, built-in plugin skills, skill directory commands, workflow commands, plugin commands, plugin skills, then static built-ins.

## Dependencies
Use existing relative `.js` import style.

## Risks
- ❓ Verification remains limited by the absence of an identified local TypeScript compiler command.
- ❓ Moving memoized dynamic loading must preserve `loadAllCommands.cache?.clear?.()` behavior.

## Refactor Notes
Task checklist:

- ✅ Inspect current dynamic loading block.
- ✅ Create context and technical docs.
- ✅ Extract `getSkills`.
- ✅ Extract `getWorkflowCommands`.
- ✅ Extract memoized `loadAllCommands`.
- ✅ Keep `commands.ts` facade exports stable.
- ✅ Regenerate generated source indexes and inventory.
- ✅ Run available verification.

Verification evidence:

- ✅ Facade export parity with source-map original: 26 exports, 0 missing, 0 added.
- ✅ Internal unresolved target parity with source-map original: 13 targets in both sets, 0 missing, 0 added.
- ✅ Current source-function index coverage: 1935 source files, 12570 validated rows.
- ✅ Current source-feature-line index coverage: 1935 source files, 18128 validated rows.
- ✅ Current source-file inventory coverage: 1935 source files, 11815 validated important-anchor rows.
- ✅ `restored-src/src/commands.ts` is now about 498 lines after this split.

## Open Questions
- ❓ Whether a later smoke test can instantiate command loading without full CLI startup.
