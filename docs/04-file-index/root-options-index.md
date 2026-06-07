# Root Options Index

## Purpose
Index the root `claude` base option registration now extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/rootOptions.ts`.

## Source Facts
- `restored-src/src/main.tsx` calls `registerRootOptions(program)` before attaching the default root action handler.
- `restored-src/src/startup/rootOptions.ts` owns `program.name('claude')`, root description, root `[prompt]` argument, base help option, and 64 root base option registrations.
- `docs/04-file-index/main-commander-index.md` now shows zero command registrations, zero option registrations, and one action handler in `restored-src/src/main.tsx`.
- Conditional root options still live in `restored-src/src/startup/conditionalRootOptions.ts`.

## Root Setup Index
| Line | Item | Source |
| ---: | --- | --- |
| 4 | Helper export | `registerRootOptions(program: CommanderCommand): void` |
| 5 | Root command metadata | `program.name('claude')`, description, and `[prompt]` argument. |
| 8 | Root help/debug start | Inherited `-h, --help` plus `-d, --debug [filter]`. |

## Option Group Index
| Line | Options |
| ---: | --- |
| 13 | `-d2e, --debug-to-stderr`; `--debug-file <path>`; `--verbose`; `-p, --print`; `--bare`; `--init`; `--init-only`; `--maintenance`; `--output-format <format>`; `--json-schema <schema>`; `--include-hook-events`; `--include-partial-messages`; `--input-format <format>`; `--mcp-debug`; `--dangerously-skip-permissions`; `--allow-dangerously-skip-permissions`; `--thinking <mode>`; `--max-thinking-tokens <tokens>`; `--max-turns <turns>`; `--max-budget-usd <amount>`. |
| 19 | `--task-budget <tokens>`. |
| 25 | `--replay-user-messages`; `--enable-auth-status`; `--allowedTools, --allowed-tools <tools...>`; `--tools <tools...>`; `--disallowedTools, --disallowed-tools <tools...>`; `--mcp-config <configs...>`; `--permission-prompt-tool <tool>`; `--system-prompt <prompt>`; `--system-prompt-file <file>`; `--append-system-prompt <prompt>`; `--append-system-prompt-file <file>`; `--permission-mode <mode>`; `-c, --continue`; `-r, --resume [value]`; `--fork-session`; `--prefill <text>`; `--deep-link-origin`; `--deep-link-repo <slug>`; `--deep-link-last-fetch <ms>`. |
| 28 | `--from-pr [value]`; `--no-session-persistence`; `--resume-session-at <message id>`; `--rewind-files <user-message-id>`. |
| 30 | `--model <model>`; `--effort <level>`. |
| 37 | `--agent <agent>`; `--betas <betas...>`; `--fallback-model <model>`; `--workload <tag>`; `--settings <file-or-json>`; `--add-dir <directories...>`; `--ide`; `--strict-mcp-config`; `--session-id <uuid>`; `-n, --name <name>`; `--agents <json>`; `--setting-sources <sources>`. |
| 43 | `--plugin-dir <path>`; `--disable-slash-commands`; `--chrome`; `--no-chrome`; `--file <specs...>`. |

## Parser Index
| Line | Parser | Behavior |
| ---: | --- | --- |
| 13 | `--max-budget-usd <amount>` | Converts to positive number or throws. |
| 19 | `--task-budget <tokens>` | Converts to positive integer or throws. |
| 25 | `--permission-mode <mode>` | Restricts choices to `PERMISSION_MODES`. |
| 25 | `--deep-link-last-fetch <ms>` | Converts finite numeric timestamp or returns `undefined`. |
| 30 | `--effort <level>` | Lowercases and restricts values to `low`, `medium`, `high`, or `max`. |
| 43 | `--plugin-dir <path>` | Collects repeated single-value flags into a string array. |

## Refactor Notes
- Keep this helper before `program.action(...)` in `main.tsx`; the action relies on the root argument and options being registered first.
- Do not merge this with `conditionalRootOptions.ts`; that helper is feature/build gated and runs after `.version(...)`.
- The next `main.tsx` extraction should target the default root action body in smaller phases, not more option registration.

## Open Questions
- Whether root action extraction should begin with print-mode setup, resume setup, deep-link setup, or REPL launch remains unconfirmed.
