# MCP Config Promises Index

## Purpose
Index the MCP config promise setup helper extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/mcpConfigPromises.ts`.

## Source Facts
- `restored-src/src/main.tsx` calls `prepareMcpConfigPromises(...)` at line 980 after tool permission context preparation.
- `restored-src/src/startup/mcpConfigPromises.ts` imports Claude.ai MCP fetch, local MCP config loading, enterprise policy filtering, `isBareMode`, `plural`, and debug logging.
- `restored-src/src/main.tsx` still awaits `mcpConfigPromise` later before MCP resource prefetch.
- `restored-src/src/main.tsx` still passes `claudeaiConfigPromise` to later non-interactive and direct-connect MCP paths.
- `restored-src/src/main.tsx` reads `getMcpConfigResolvedMs()` for the later startup timing log.

## Function Index
| Line | Function | Purpose |
| ---: | --- | --- |
| 14 | `PreparedMcpConfigPromises` | Return type carrying both config promises, start time, and a live resolved-duration getter. |
| 21 | `prepareMcpConfigPromises` | Starts Claude.ai and local MCP config promises early while preserving policy and bare-mode gates. |

## Behavior Index
| Line | Behavior | Runtime effect |
| ---: | --- | --- |
| 34 | Claude.ai promise creation | Starts connector config fetch only when non-interactive, non-strict, non-enterprise, and non-bare. |
| 42 | `fetchClaudeAIMcpConfigsIfEligible` | Fetches Claude.ai MCP configs for eligible non-interactive sessions. |
| 46 | `filterMcpServersByPolicy` | Applies enterprise policy to fetched Claude.ai configs. |
| 48 | blocked warning | Preserves stderr warning for policy-blocked Claude.ai MCP servers. |
| 58 | MCP loading log | Preserves early startup debug log before local MCP config loading. |
| 59 | `mcpConfigStart` | Captures start time for later awaited-at logging. |
| 64 | local MCP promise creation | Uses empty config under strict or bare mode, otherwise reads local Claude Code MCP configs. |
| 68 | `getClaudeCodeMcpConfigs` | Loads local MCP config files with dynamic MCP configs supplied. |
| 69 | resolved duration write | Updates helper-local `mcpConfigResolvedMs` after local config promise resolves. |
| 77 | resolved duration getter | Returns a live getter so `main.tsx` does not capture a stale primitive. |

## Refactor Notes
- Keep downstream MCP resource prefetch and merged config assembly in `main.tsx` until their call graph is separately mapped.
- Keep `doesEnterpriseMcpConfigExist()` available in `main.tsx` because later code still uses it.

## Open Questions
- Whether MCP resource prefetch should be the next bounded root action helper remains unconfirmed.
