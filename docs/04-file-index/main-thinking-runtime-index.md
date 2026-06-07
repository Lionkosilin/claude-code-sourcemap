# Main Thinking Runtime Index

## Purpose
This file records the compatible extraction of thinking option and environment resolution from `restored-src/src/main.tsx` into `restored-src/src/startup/thinkingRuntime.ts`.

## Source Facts
- `restored-src/src/main.tsx:119` retains a type-only `ThinkingConfig` import for `logTenguInit(...)`.
- `restored-src/src/main.tsx:184` imports `prepareThinkingRuntime` from `./startup/thinkingRuntime.js`.
- `restored-src/src/main.tsx:1293` starts destructuring the helper result.
- `restored-src/src/main.tsx:1296` calls `prepareThinkingRuntime(...)`.
- `restored-src/src/main.tsx:1297` passes `options.thinking`.
- `restored-src/src/main.tsx:1298` passes `options.maxThinkingTokens`.
- `restored-src/src/startup/thinkingRuntime.ts:2` imports `shouldEnableThinkingByDefault(...)`.
- `restored-src/src/startup/thinkingRuntime.ts:3` imports `ThinkingConfig`.
- `restored-src/src/startup/thinkingRuntime.ts:6` exports `prepareThinkingRuntime(...)`.
- `restored-src/src/startup/thinkingRuntime.ts:16` initializes `thinkingEnabled` with `shouldEnableThinkingByDefault()`.
- `restored-src/src/startup/thinkingRuntime.ts:17` initializes `thinkingConfig`.
- `restored-src/src/startup/thinkingRuntime.ts:26` handles explicit `adaptive` and `enabled` thinking modes.
- `restored-src/src/startup/thinkingRuntime.ts:31` handles explicit `disabled` thinking mode.
- `restored-src/src/startup/thinkingRuntime.ts:37` reads `process.env.MAX_THINKING_TOKENS` before falling back to the CLI option.
- `restored-src/src/startup/thinkingRuntime.ts:41` enables fixed-budget thinking for positive token values.
- `restored-src/src/startup/thinkingRuntime.ts:47` disables thinking for zero token values.
- `restored-src/src/startup/thinkingRuntime.ts:56` returns `thinkingEnabled` and `thinkingConfig`.

## Key Files
- `restored-src/src/main.tsx`: retains startup orchestration and passes root option values into the helper.
- `restored-src/src/startup/thinkingRuntime.ts`: owns thinking runtime option and environment resolution.
- `restored-src/src/utils/thinking.ts`: provides `ThinkingConfig` and `shouldEnableThinkingByDefault(...)`.

## Main Interfaces
- `prepareThinkingRuntime(...)` is exported from `restored-src/src/startup/thinkingRuntime.ts`.
- The helper accepts `{ thinking?: string; maxThinkingTokens?: number }`.
- The helper returns `{ thinkingEnabled, thinkingConfig }`.

## Runtime Flow
1. `main.tsx` reaches the interactive/headless shared startup state assembly.
2. `main.tsx` calls `prepareThinkingRuntime(...)` with `options.thinking` and `options.maxThinkingTokens`.
3. The helper starts from `shouldEnableThinkingByDefault()`.
4. Explicit `adaptive` or `enabled` thinking mode sets adaptive config.
5. Explicit `disabled` thinking mode disables thinking.
6. Otherwise, `MAX_THINKING_TOKENS` takes precedence over the CLI token option when present.
7. Positive token values enable fixed-budget thinking, zero disables thinking, and invalid parsed values leave the default config unchanged.

## Dependencies
- Upstream caller: `restored-src/src/main.tsx`.
- Downstream default policy/type provider: `restored-src/src/utils/thinking.ts`.
- Downstream consumers of the returned values remain in `main.tsx`, including telemetry, app-state creation, REPL launch, direct-connect launch, remote launch, and headless launch.

## Risks
- Preserve current `options.thinking === 'enabled'` behavior, which maps to adaptive config unless max-token handling is reached through the non-explicit branch.
- Preserve `MAX_THINKING_TOKENS` truthiness and `parseInt(...)` semantics.
- Preserve the separate `thinkingEnabled` and `thinkingConfig` values because different downstream surfaces consume each one.

## Refactor Notes
- This helper is a pure startup-preparation extraction except for reading `process.env.MAX_THINKING_TOKENS`.
- Later splits can target adjacent diagnostics/cleanup setup or plugin startup bookkeeping.

## Open Questions
- Whether explicit `enabled` mode should mean fixed-budget thinking is not decided here; this index records current source behavior only.
