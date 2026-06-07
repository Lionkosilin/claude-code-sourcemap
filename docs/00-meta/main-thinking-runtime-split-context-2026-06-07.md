# Main Thinking Runtime Split Context - 2026-06-07

## Purpose
Record context for the completed extraction of thinking runtime option resolution from `restored-src/src/main.tsx` into a focused startup helper.

## Source Facts
- `restored-src/src/main.tsx:119` retains a type-only `ThinkingConfig` import for `logTenguInit(...)`.
- `restored-src/src/main.tsx:184` imports `prepareThinkingRuntime` from `./startup/thinkingRuntime.js`.
- `restored-src/src/main.tsx:1293` starts destructuring `thinkingEnabled` and `thinkingConfig`.
- `restored-src/src/main.tsx:1296` calls `prepareThinkingRuntime(...)`.
- `restored-src/src/main.tsx:1297` passes `options.thinking`.
- `restored-src/src/main.tsx:1298` passes `options.maxThinkingTokens`.
- `restored-src/src/startup/thinkingRuntime.ts:6` exports `prepareThinkingRuntime(...)`.
- `restored-src/src/startup/thinkingRuntime.ts:16` initializes `thinkingEnabled` with `shouldEnableThinkingByDefault()`.
- `restored-src/src/startup/thinkingRuntime.ts:26` handles `thinking === 'adaptive' || thinking === 'enabled'`.
- `restored-src/src/startup/thinkingRuntime.ts:31` handles `thinking === 'disabled'`.
- `restored-src/src/startup/thinkingRuntime.ts:37` reads `process.env.MAX_THINKING_TOKENS` before falling back to the CLI option.
- `restored-src/src/startup/thinkingRuntime.ts:41` enables fixed-budget thinking when `maxThinkingTokens > 0`.
- `restored-src/src/startup/thinkingRuntime.ts:47` disables thinking when `maxThinkingTokens === 0`.
- `restored-src/src/utils/thinking.ts` defines `ThinkingConfig` and `shouldEnableThinkingByDefault(...)`.

## Constraints
- Preserve `parseInt(process.env.MAX_THINKING_TOKENS, 10)` behavior exactly, including the current `NaN` no-op behavior.
- Preserve the distinction between `thinkingEnabled` app state and `thinkingConfig` API/session configuration.
- Do not move downstream telemetry, app-state construction, headless launch, direct-connect launch, or REPL launch in this split.
- Do not modify `package/`, `package 2/`, `package/cli.js`, or source-map artifacts.

## Primary Goal
Thinking option/env resolution now lives in `restored-src/src/startup/thinkingRuntime.ts` while `restored-src/src/main.tsx` remains the compatibility facade.

## Risks
- `options.thinking === 'enabled'` currently maps to adaptive config unless a max-token override is also supplied through the later branch path; preserve the current branch ordering.
- `MAX_THINKING_TOKENS` takes precedence over `options.maxThinkingTokens` only when the environment variable is truthy.
- Invalid environment values currently parse to `NaN` and do not change the default config.

## Open Questions
- Whether `options.thinking === 'enabled'` should produce `{ type: 'enabled' }` without a budget is a product question; this split must preserve current source behavior.
