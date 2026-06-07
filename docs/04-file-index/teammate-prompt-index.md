# Teammate Prompt Index

## Purpose
Index the teammate prompt addendum helper extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/teammatePrompt.ts`.

## Source Facts
- `restored-src/src/main.tsx` calls `appendTeammatePromptAddendum(...)` at line 933 after prompt option preparation.
- `restored-src/src/startup/teammatePrompt.ts` imports `isAgentSwarmsEnabled` and receives the addendum through a callback.
- `restored-src/src/main.tsx` still owns the lazy `getTeammatePromptAddendum()` require boundary.
- Later custom teammate agent prompt handling remains in `restored-src/src/main.tsx`.

## Function Index
| Line | Function | Purpose |
| ---: | --- | --- |
| 3 | `TeammatePromptOptions` | Minimal shape needed to decide whether teammate addendum applies. |
| 9 | `appendTeammatePromptAddendum` | Returns the original append prompt unless teammate identity is complete and agent swarms are enabled, otherwise appends the teammate system prompt addendum. |

## Behavior Index
| Line | Behavior | Runtime effect |
| ---: | --- | --- |
| 14 | feature and identity guard | Leaves `appendSystemPrompt` unchanged unless agent swarms are enabled and teammate identity fields are present. |
| 18 | addendum provider call | Preserves `main.tsx` lazy addendum loading through the callback. |
| 19 | string composition | Appends the teammate addendum with a blank-line separator or returns it as the first append prompt. |

## Refactor Notes
- Keep the addendum provider callback to avoid turning the lazy teammate prompt module into an eager import.
- Do not merge this with later custom teammate agent prompt logic until agent definition dependencies are mapped.

## Open Questions
- Whether later custom teammate agent prompt composition should be extracted separately remains unconfirmed.
