# Main Headless Commands Index

## Purpose
Index the headless command filtering helper extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/headlessCommands.ts`.

## Source Facts
- `restored-src/src/main.tsx` imports `prepareHeadlessCommands(...)` at line 195.
- `restored-src/src/main.tsx` calls `prepareHeadlessCommands(...)` at line 1547 after non-interactive force-login organization validation and before headless initial state creation.
- `restored-src/src/main.tsx` passes `commandsHeadless` to `runHeadless(...)` at line 1739.
- `restored-src/src/startup/headlessCommands.ts` imports the `Command` type from `restored-src/src/types/command.ts`.
- `restored-src/src/types/command.ts` exports `Command` at line 205.

## Function Index
| Line | Function | Purpose |
| ---: | --- | --- |
| 3 | `prepareHeadlessCommands` | Builds the non-interactive command list from all loaded commands and the `disableSlashCommands` option. |

## Behavior Index
| Line | Behavior | Runtime effect |
| ---: | --- | --- |
| 10 | slash-command disablement | Returns an empty list when `disableSlashCommands` is true. |
| 14 | command filtering | Keeps prompt commands unless `disableNonInteractive` is true, and keeps local commands only when `supportsNonInteractive` is true. |
| 16 | local command opt-in | Preserves the existing local-command non-interactive opt-in behavior. |

## Refactor Notes
- Keep local-JSX commands excluded unless a separate audit proves they are supported in headless mode.
- Keep this helper near other non-interactive startup helpers because its output is consumed only by the headless `runHeadless(...)` call.

## Open Questions
- Whether headless initial state creation should be the next bounded extraction remains unconfirmed.
