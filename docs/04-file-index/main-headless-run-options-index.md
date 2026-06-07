# Main Headless Run Options Index

## Purpose
Index the headless `runHeadless(...)` options object helper extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/headlessRunOptions.ts`.

## Source Facts
- `restored-src/src/main.tsx` imports `prepareHeadlessRunOptions(...)` at line 196.
- `restored-src/src/main.tsx` calls `prepareHeadlessRunOptions(...)` at line 1587 after `prepareHeadlessPrintRuntime(...)`.
- `restored-src/src/main.tsx` passes the returned `headlessRunOptions` into `runHeadless(...)` at line 1616.
- `restored-src/src/startup/headlessRunOptions.ts` imports `HeadlessPrintRunner` from `restored-src/src/startup/headlessPrintRuntime.ts`.
- `restored-src/src/startup/headlessRunOptions.ts` derives `HeadlessRunOptions` from `Parameters<HeadlessPrintRunner>[7]`.
- `restored-src/src/cli/print.ts` exports `runHeadless(...)` at line 455 and declares the options parameter at lines 463-492.

## Function Index
| Line | Function | Purpose |
| ---: | --- | --- |
| 5 | `prepareHeadlessRunOptions` | Builds the `runHeadless(...)` options object from explicit headless branch inputs. |

## Behavior Index
| Line | Behavior | Runtime effect |
| ---: | --- | --- |
| 3 | derived option type | Uses the real `runHeadless(...)` parameter type instead of duplicating the interface. |
| 34 | `continue` input alias | Accepts `continueOption` because `continue` is an object property but awkward as a binding name. |
| 62 | options object | Returns the full object passed as `runHeadless(...)` parameter 8. |
| 63 | continue mapping | Maps `continueOption` back to the `continue` option field. |
| 73 | task budget coercion | Preserves `taskBudgetTotal ? { total: taskBudgetTotal } : undefined`. |
| 86 | fork session coercion | Preserves `forkSession || false`. |
| 87 | resume position coercion | Preserves `resumeSessionAt || undefined`. |
| 93 | hooks promise | Passes `sessionStartHooksPromise` through to headless runtime options. |

## Refactor Notes
- Keep this helper separate from `prepareHeadlessPrintRuntime(...)`; one imports the runner, the other builds options for it.
- Keep the actual `runHeadless(...)` invocation in `restored-src/src/main.tsx` until positional arguments are mapped separately.
- If `runHeadless(...)` exports a named options type later, replace `Parameters<HeadlessPrintRunner>[7]` with that official type.

## Open Questions
- Whether the next split should wrap the positional `runHeadless(...)` invocation remains unconfirmed.
