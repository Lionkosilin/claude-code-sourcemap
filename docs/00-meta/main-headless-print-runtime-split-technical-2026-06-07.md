# Main Headless Print Runtime Split Technical Checklist - 2026-06-07

## Task
Extract headless deferred prefetch, session telemetry, and print runtime import from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm source block starts after headless MCP connection.
- ✅ Confirm source block ends before the `runHeadless(...)` invocation.
- ✅ Confirm direct dependencies: `isBareMode`, `startDeferredPrefetches`, `logSessionTelemetry`, `profileCheckpoint`, and dynamic `runHeadless` import.
- ✅ Confirm the long `runHeadless(...)` invocation remains outside this helper.
- ✅ Create a new startup helper for headless print runtime preparation.
- ✅ Replace inline prefetch/telemetry/import block in `restored-src/src/main.tsx` with helper call.
- ✅ Remove direct imports from `restored-src/src/main.tsx` if no call sites remain.
- ✅ Add focused file index for the new helper.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Update handoff, audit, and refactor docs with the new split.
- ✅ Verify generated line anchors, focused indexes, docs paths, placeholder scan, stale-stats scan, source references, and package artifact equality.

## Source Facts
- `runHeadless(...)` is exported by `restored-src/src/cli/print.ts` at line 455.
- `startDeferredPrefetches(...)` is exported by `restored-src/src/startup/deferredPrefetches.ts`.
- `logSessionTelemetry(...)` is exported by `restored-src/src/startup/telemetry.ts`.
- `isBareMode(...)` is exported by `restored-src/src/utils/envUtils.ts`.
- `profileCheckpoint(...)` is exported by `restored-src/src/utils/startupProfiler.ts`.

## Implementation Notes
- The helper should return `Promise<typeof import('../cli/print.js')['runHeadless']>`.
- Keep background housekeeping and SDK heap monitor dynamic imports fire-and-forget.
- Keep `logSessionTelemetry()` before `profileCheckpoint('before_print_import')`.
- Keep the print import profiler checkpoints inside the helper.
- Keep `runHeadless(...)` call-site arguments in `restored-src/src/main.tsx`.

## Verification Evidence
- ✅ `restored-src/src/startup/headlessPrintRuntime.ts` exports `prepareHeadlessPrintRuntime(...)` at line 9.
- ✅ `restored-src/src/main.tsx` imports `prepareHeadlessPrintRuntime(...)` at line 195 and calls it at line 1585.
- ✅ The long `runHeadless(...)` invocation remains in `restored-src/src/main.tsx` at line 1586.
- ✅ Regenerated source-function index: 1947 source files, 12586 top-level declarations.
- ✅ Regenerated source-feature-line index: 1947 source files, 18148 feature anchors.
- ✅ Regenerated source-file inventory: 1947 source files, 11836 important-anchor rows, 513942 total source lines.
- ✅ Regenerated Commander index: 0 commands, 0 options, 1 remaining action.
- ✅ Generated line-anchor validation checked 42570 rows with 0 errors.
- ✅ Focused index validation checked 49 files and 56 path/line refs with 0 errors.
- ✅ Docs path validation checked 242 Markdown files and 5086 path refs with 0 errors.
- ✅ Source reference scan confirmed `prepareHeadlessPrintRuntime`, `runHeadless`, `startDeferredPrefetches`, `logSessionTelemetry`, `isBareMode`, and `profileCheckpoint` exist.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` remain byte-identical to the matching files under `package 2`.
- ❌ No build/typecheck command was found: there is no root package manifest, no restored-source package manifest, and no TypeScript config file; `package/package.json` and `package 2/package.json` only define guarded `prepare` scripts.
