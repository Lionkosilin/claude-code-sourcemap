# Root Action Preflight Index

## Purpose
Index the first default root action preflight helper extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/rootActionPreflight.ts`.

## Source Facts
- `restored-src/src/main.tsx` calls `prepareRootActionPrompt(prompt, options)` immediately after `profileCheckpoint('action_handler_start')`.
- `restored-src/src/startup/rootActionPreflight.ts` handles only `--bare`, prompt value `code`, and single-word prompt telemetry.
- `restored-src/src/main.tsx` still owns the rest of the default root action body.

## Function Index
| Line | Function | Purpose |
| ---: | --- | --- |
| 4 | `prepareRootActionPrompt` | Applies bare-mode env preflight, rewrites prompt `code`, logs prompt telemetry, and returns the prompt value used by later startup logic. |

## Behavior Index
| Line | Behavior | Runtime effect |
| ---: | --- | --- |
| 9 | `options.bare` check | Sets `process.env.CLAUDE_CODE_SIMPLE = '1'` before setup work runs. |
| 15 | `prompt === 'code'` check | Logs `tengu_code_prompt_ignored`, prints the existing yellow tip, and returns `undefined`. |
| 23 | single-word prompt check | Logs `tengu_single_word_prompt` with prompt length. |
| 29 | default return | Returns the unchanged prompt. |

## Refactor Notes
- Keep this helper synchronous; it is deliberately a small prelude before the larger assistant/session setup path.
- The next root action split should start after this helper call and before large setup branches only if direct dependencies are mapped first.

## Open Questions
- Whether assistant activation or CLI option normalization is the next safest root action subsection to extract remains unconfirmed.
