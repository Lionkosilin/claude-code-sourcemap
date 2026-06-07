# Commands Skill Selectors Split Technical 2026-06-07

## Purpose
Track implementation of the commands skill selector extraction.

## Source Facts
- The selector implementations now live in `restored-src/src/commands/registry/skillSelectors.ts`.
- `getSkillToolCommands` and `getSlashCommandToolSkills` are memoized.

## Key Files
- `restored-src/src/commands.ts`
- `restored-src/src/commands/registry/skillSelectors.ts`
- `docs/05-refactor-plans/commands-ts-split-plan.md`

## Main Interfaces
No public export names should be removed or renamed.

## Runtime Flow
The selectors should keep filtering the post-`getCommands` command list using the same prompt/source/model-invocation predicates.

## Dependencies
Use existing relative `.js` import style.

## Risks
- ❓ Verification remains limited by the absence of an identified local TypeScript compiler command.
- ❓ The new module must not import `commands.ts`, or it can create a facade cycle.

## Refactor Notes
Task checklist:

- ✅ Inspect current skill selector block.
- ✅ Create context and technical docs.
- ✅ Extract `getMcpSkillCommands`.
- ✅ Extract memoized skill-tool selectors through a dependency-injected factory.
- ✅ Keep `commands.ts` facade exports stable.
- ✅ Regenerate generated source indexes and inventory.
- ✅ Run available verification.

Verification evidence:

- ✅ Facade export parity with source-map original: 26 exports, 0 missing, 0 added.
- ✅ Internal unresolved target parity with source-map original: 13 targets in both sets, 0 missing, 0 added.
- ✅ Current source-function index coverage: 1935 source files, 12570 validated rows.
- ✅ Current source-feature-line index coverage: 1935 source files, 18128 validated rows.
- ✅ Current source-file inventory coverage: 1935 source files, 11815 validated important-anchor rows.
- ✅ `restored-src/src/commands.ts` is now about 435 lines after this split.

## Open Questions
- ❓ Whether later tests can assert exact SkillTool command inclusion rules.
