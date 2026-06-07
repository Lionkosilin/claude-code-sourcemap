# Dynamic MCP Config Preparation Index

## Purpose
Index the initial `--mcp-config` preparation helper extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/dynamicMcpConfigPreparation.ts`.

## Source Facts
- `restored-src/src/main.tsx` calls `prepareDynamicMcpConfig(...)` at line 938 before Claude in Chrome option handling.
- `restored-src/src/startup/dynamicMcpConfigPreparation.ts` imports `feature`, `mapValues`, `resolve`, MCP config parsing APIs, reserved-name helpers, debug logging, string pluralization, and MCP config types.
- `restored-src/src/main.tsx` still owns later `dynamicMcpConfig` mutations for Claude in Chrome and Chicago MCP.
- `restored-src/src/main.tsx` still owns enterprise MCP validation after Claude in Chrome setup and before Chicago MCP setup.

## Function Index
| Line | Function | Purpose |
| ---: | --- | --- |
| 22 | `prepareDynamicMcpConfig` | Parses CLI `--mcp-config` entries, enforces reserved-name and policy checks, and returns initial dynamic MCP server configs. |

## Behavior Index
| Line | Behavior | Runtime effect |
| ---: | --- | --- |
| 25 | initialize empty config | Preserves the original empty dynamic MCP config default. |
| 29 | trim CLI entries | Ignores empty `--mcp-config` strings before parsing. |
| 39 | call `safeParseJSON` | Treats JSON-looking entries as inline config objects. |
| 54 | resolve file path | Treats entries that do not parse as JSON as config file paths. |
| 76 | aggregate validation errors | Preserves stderr logging and `process.exit(1)` on invalid config. |
| 93 | collect non-SDK names | Exempts `type: 'sdk'` servers from reserved-name checks. |
| 97 | Claude in Chrome reserved check | Rejects CLI MCP configs using the reserved Claude in Chrome MCP name. |
| 99 | `CHICAGO_MCP` gate | Preserves lazy Computer Use reserved-name checking under the feature gate. |
| 120 | dynamic scope mapping | Adds `scope: 'dynamic'` while keeping SDK entries available downstream. |
| 131 | policy filter | Applies enterprise allow/deny policy before returning dynamic servers. |

## Refactor Notes
- Keep Claude in Chrome setup and Chicago MCP setup separate because they mutate `dynamicMcpConfig` at different points in the startup ordering.
- Later splits moved Claude in Chrome setup, enterprise MCP validation, and Chicago MCP setup into separate helpers; preserve their current call order in `restored-src/src/main.tsx`.

## Open Questions
- Whether downstream MCP config promise construction should become its own helper remains unconfirmed.
