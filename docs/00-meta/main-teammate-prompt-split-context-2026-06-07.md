# Main Teammate Prompt Split Context - 2026-06-07

## Purpose
Record the context for extracting teammate prompt addendum composition from `restored-src/src/main.tsx`.

## Source Facts
- The bounded block starts after `preparePromptOptions(options, fallbackModel)`.
- The block checks `isAgentSwarmsEnabled()` and requires `storedTeammateOpts.agentId`, `storedTeammateOpts.agentName`, and `storedTeammateOpts.teamName`.
- The block gets `TEAMMATE_SYSTEM_PROMPT_ADDENDUM` through the existing lazy `getTeammatePromptAddendum()` helper in `restored-src/src/main.tsx`.
- Later custom teammate agent prompt handling remains much later in `restored-src/src/main.tsx` and should not move in this split.

## Constraints
- Preserve the lazy teammate prompt addendum import boundary in `restored-src/src/main.tsx`.
- Do not change `package/`, `package 2/`, or sourcemap artifacts.
- Keep the helper limited to string composition.

## Primary Goal
Move only the teammate addendum append decision into a focused startup helper.

## Risks
- Importing `teammatePromptAddendum` directly at startup could change lazy-loading behavior.
- Moving later custom teammate agent prompt handling would pull in agent definition dependencies and increase scope.

## Open Questions
- Whether the later custom teammate agent prompt branch should become a separate helper remains unconfirmed.
