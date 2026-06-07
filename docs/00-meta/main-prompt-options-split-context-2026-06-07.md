# Main Prompt Options Split Context - 2026-06-07

## Purpose
Record the context for extracting fallback-model validation and system prompt option preparation from `restored-src/src/main.tsx`.

## Source Facts
- The bounded block starts after `const isNonInteractiveSession = getIsNonInteractiveSession();`.
- The block rejects `fallbackModel` when it equals `options.model`.
- The block resolves `systemPrompt` from `options.systemPrompt` or `options.systemPromptFile`.
- The block resolves `appendSystemPrompt` from `options.appendSystemPrompt` or `options.appendSystemPromptFile`.
- `restored-src/src/main.tsx` later mutates `appendSystemPrompt` with teammate, Chrome, custom instruction, proactive, and assistant addenda, so those later mutations should remain in `main.tsx`.

## Constraints
- Do not change `package/`, `package 2/`, or sourcemap artifacts.
- Preserve exact user-facing error text and exit behavior.
- Keep teammate-specific prompt addendum logic in `restored-src/src/main.tsx` for this split.

## Primary Goal
Move only fallback-model validation plus system/append system prompt file loading into a focused startup helper.

## Risks
- Moving later prompt addenda would pull lazy teammate, Chrome, and assistant dependencies into the helper and increase scope.
- `resolve`, `errorMessage`, and `getErrnoCode` remain used elsewhere in `restored-src/src/main.tsx`; only `readFileSync` is expected to move out completely.

## Open Questions
- Whether later prompt addendum composition should become a separate helper remains unconfirmed.
