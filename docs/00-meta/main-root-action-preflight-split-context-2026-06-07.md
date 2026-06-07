# Main Root Action Preflight Split Context - 2026-06-07

## Purpose
Move the first small preflight block from the default root action handler in `restored-src/src/main.tsx` into a focused startup helper.

## Source Facts
- `restored-src/src/main.tsx` now keeps only the default root action handler as Commander-owned logic.
- The default root action starts with `profileCheckpoint('action_handler_start')`.
- The first preflight block sets `process.env.CLAUDE_CODE_SIMPLE = '1'` when `options.bare` is set.
- The same block rewrites prompt value `code` to `undefined`, logs `tengu_code_prompt_ignored`, and prints a yellow tip.
- The same block logs `tengu_single_word_prompt` for single-word string prompts.

## Constraints
- Do not move assistant mode, setup, session, permission, MCP, print, resume, remote, teleport, or REPL launch logic in this step.
- Keep prompt rewriting behavior exactly equivalent.
- Keep `profileCheckpoint('action_handler_start')` in `main.tsx`.
- Do not modify package artifacts.

## Primary Goal
Create a helper that handles root action prompt/bare preflight and returns the possibly rewritten prompt.

## Risks
- The prompt value is later used by multiple branches, so the helper must return the modified value.
- Analytics event names must remain unchanged.
- Console warning output must remain intentional and only run for prompt `code`.

## Open Questions
- Which later root action section should be split after this: assistant activation, CLI option normalization, validation, or prompt/session setup.
