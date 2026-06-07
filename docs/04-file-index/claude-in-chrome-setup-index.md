# Claude In Chrome Setup Index

## Purpose
Index the Claude in Chrome setup helper extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/claudeInChromeSetup.ts`.

## Source Facts
- `restored-src/src/main.tsx` calls `prepareClaudeInChromeSetup(...)` at line 943 after initial dynamic MCP config preparation.
- `restored-src/src/startup/claudeInChromeSetup.ts` imports Claude in Chrome setup APIs, prompt hints, subscriber checks, analytics logging, debug logging, and `setChromeFlagOverride`.
- `restored-src/src/main.tsx` still receives `enableClaudeInChrome` from this helper for `showSetupScreens(...)`.
- `restored-src/src/main.tsx` still owns enterprise MCP validation after Claude in Chrome setup.
- `restored-src/src/main.tsx` still owns Chicago MCP setup after enterprise MCP validation.

## Function Index
| Line | Function | Purpose |
| ---: | --- | --- |
| 19 | `PreparedClaudeInChromeSetup` | Return type carrying updated dynamic MCP config, append system prompt, and `enableClaudeInChrome`. |
| 24 | `prepareClaudeInChromeSetup` | Applies explicit or auto Claude in Chrome setup, mutating allowed tools and returning updated MCP config, prompt text, and enable flag. |

## Behavior Index
| Line | Behavior | Runtime effect |
| ---: | --- | --- |
| 33 | `setChromeFlagOverride` | Preserves explicit CLI flag inheritance for teammates. |
| 34 | explicit enable check | Applies CLI/env/config enable logic plus ant-or-subscriber gating. |
| 37 | auto-enable check | Enables auto path only when explicit path is inactive and auto gate allows it. |
| 43 | setup analytics | Logs explicit Claude in Chrome setup attempt. |
| 50 | `setupClaudeInChrome` | Gets Chrome MCP config, allowed tools, and system prompt. |
| 55 | allowed tool mutation | Preserves original `allowedTools.push(...)` side effect. |
| 57 | explicit prompt prepend | Preserves Chrome system prompt ordering before existing appended prompt text. |
| 62 | failure analytics | Logs explicit setup failure before diagnostics and exit. |
| 73 | auto setup | Gets Chrome MCP config for silent auto-enable path. |
| 78 | hint selection | Chooses WebBrowser-aware hint when the feature and Bun WebView are present. |
| 84 | auto prompt append | Preserves skill hint ordering after existing appended prompt text. |
| 87 | silent auto failure | Keeps auto-enable failures non-fatal. |
| 97 | return enable flag | Preserves later setup-screen behavior that depends on `enableClaudeInChrome`. |

## Refactor Notes
- Keep enterprise MCP validation after this helper because Chrome MCP config must be visible to that check.
- Keep Chicago MCP setup separate because it intentionally runs after enterprise MCP validation.

## Open Questions
- Whether later setup-screen orchestration should be extracted after more of the root action body is mapped remains unconfirmed.
