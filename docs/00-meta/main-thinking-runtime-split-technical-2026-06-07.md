# Main Thinking Runtime Split Technical Checklist - 2026-06-07

## Task
Extract thinking runtime option and environment resolution from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm `ThinkingConfig` and `shouldEnableThinkingByDefault(...)` source.
- ✅ Confirm current option/env branch ordering.
- ✅ Add `restored-src/src/startup/thinkingRuntime.ts`.
- ✅ Replace inline thinking runtime assembly in `restored-src/src/main.tsx`.
- ✅ Remove now-local-only imports from `restored-src/src/main.tsx`.
- ✅ Add focused file index for thinking runtime.
- ✅ Update handoff, audit, and refactor docs.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Verify generated line anchors, focused indexes, docs paths, placeholder-marker scan, source references, and package artifact equality.

## Source Facts
- `restored-src/src/main.tsx:184` imports `prepareThinkingRuntime` from `./startup/thinkingRuntime.js`.
- `restored-src/src/main.tsx:1296` calls `prepareThinkingRuntime(...)`.
- `restored-src/src/utils/thinking.ts` defines the thinking helper and type used by this block.
- `restored-src/src/startup/thinkingRuntime.ts:6` exports `prepareThinkingRuntime(...)`.
- `restored-src/src/startup/thinkingRuntime.ts:16` initializes `thinkingEnabled` with `shouldEnableThinkingByDefault()`.
- `restored-src/src/startup/thinkingRuntime.ts:26` handles explicit adaptive/enabled thinking mode.
- `restored-src/src/startup/thinkingRuntime.ts:31` handles explicit disabled thinking mode.
- `restored-src/src/startup/thinkingRuntime.ts:37` reads `process.env.MAX_THINKING_TOKENS`.
- `restored-src/src/startup/thinkingRuntime.ts:37` gives `process.env.MAX_THINKING_TOKENS` precedence over `maxThinkingTokens` when the environment variable is truthy.
- `restored-src/src/startup/thinkingRuntime.ts:56` returns `thinkingEnabled` and `thinkingConfig`.
- `restored-src/src/main.tsx` has 2140 lines after the split.
- `restored-src/src/startup/thinkingRuntime.ts` has 60 lines after the split.

## Implementation Notes
- Return `{ thinkingEnabled, thinkingConfig }` from the new helper.
- Keep the helper pure except reading `process.env.MAX_THINKING_TOKENS`, matching the existing source.
- Type the helper input narrowly as `{ thinking?: string; maxThinkingTokens?: number }`.

## Verification Evidence
- ✅ `node docs/04-file-index/generate-source-function-index.mjs`: indexed 1973 source files and 12652 top-level declarations.
- ✅ `node docs/04-file-index/generate-source-feature-line-index.mjs`: indexed 1973 source files and 21027 feature anchors.
- ✅ `node docs/04-file-index/generate-source-file-inventory.mjs`: inventoried 1973 source files, 515283 total lines, and 12910 retained important anchors.
- ✅ `node docs/04-file-index/generate-main-commander-index.mjs`: regenerated `docs/04-file-index/main-commander-index.md` with one remaining action.
- ✅ Generated index validation passed for 5907 file sections and 42748 anchors across the function, feature-line, and file-inventory index trees.
- ✅ Focused docs path validation passed for 7 docs, 1175 concrete refs, and 41 line refs.
- ✅ All-docs path validation passed for 308 Markdown docs, 6475 concrete refs, and 239 line refs.
- ✅ Source reference scan found `prepareThinkingRuntime(...)`, `shouldEnableThinkingByDefault(...)`, `MAX_THINKING_TOKENS`, `thinkingEnabled`, `thinkingConfig`, and `ThinkingConfig` in real source files.
- ✅ Placeholder/stale-state scan found no unresolved current-split placeholder markers or old source-stat values.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` remain identical to their `package 2` counterparts.
- ❓ Runtime build/typecheck was not run because this workspace only exposes package manifests under `package/` and `package 2/`, with no root `package.json` or `tsconfig.json`.
- ❓ `git status --short` could not run because this directory is not a git repository.
