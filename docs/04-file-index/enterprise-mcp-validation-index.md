# Enterprise MCP Validation Index

## Purpose
Index the enterprise MCP compatibility validation helper extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/enterpriseMcpValidation.ts`.

## Source Facts
- `restored-src/src/main.tsx` derives `strictMcpConfig` at line 996 and calls `validateEnterpriseMcpConfigCompatibility(...)` at line 997.
- `restored-src/src/startup/enterpriseMcpValidation.ts` imports `chalk`, `areMcpConfigsAllowedWithEnterpriseMcpConfig`, `doesEnterpriseMcpConfigExist`, and `ScopedMcpServerConfig`.
- `restored-src/src/main.tsx` still owns later `strictMcpConfig` usage in MCP config promises and later session configuration.
- `restored-src/src/main.tsx` still calls `doesEnterpriseMcpConfigExist()` later when deciding whether to fetch Claude.ai MCP configs.

## Function Index
| Line | Function | Purpose |
| ---: | --- | --- |
| 8 | `validateEnterpriseMcpConfigCompatibility` | Enforces enterprise MCP restrictions for `--strict-mcp-config` and dynamic MCP configs. |

## Behavior Index
| Line | Behavior | Runtime effect |
| ---: | --- | --- |
| 14 | enterprise config existence check | Skips validation when no enterprise MCP config exists. |
| 16 | strict config rejection | Rejects `--strict-mcp-config` when enterprise MCP config is present. |
| 24 | dynamic config compatibility check | Rejects dynamic MCP config entries that are not allowed with enterprise MCP config. |
| 28 | dynamic config error write | Preserves red stderr output before `process.exit(1)`. |

## Refactor Notes
- Keep this helper called before Chicago MCP setup because Chicago MCP intentionally sits after enterprise MCP validation.
- Keep `strictMcpConfig` derivation in `restored-src/src/main.tsx` while later MCP promises still consume it.

## Open Questions
- Whether later MCP config promise construction should be extracted after this validation remains unconfirmed.
