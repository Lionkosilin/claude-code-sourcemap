# Main Session ID Validation Split Context - 2026-06-07

## Purpose
Move the bounded `--session-id` validation block out of `restored-src/src/main.tsx` into a focused startup helper.

## Source Facts
- `restored-src/src/main.tsx` validates `sessionId` inside the default root action body.
- The validation block rejects `--session-id` with `--continue` or `--resume` unless `--fork-session` is also set.
- When `sdkUrl` is absent, the block validates UUID format with `validateUuid(sessionId)` and checks local reuse with `sessionIdExists(validatedSessionId)`.
- When `sdkUrl` is present, the block intentionally skips UUID validation and local existence checks because bridge/remote sessions use server-assigned tagged IDs.

## Constraints
- Keep later `setup(..., sessionId ? validateUuid(sessionId) : undefined, ...)` logic in `main.tsx`.
- Do not move broader option normalization or file download setup in this step.
- Preserve exact error messages and process exit behavior.

## Primary Goal
Extract `--session-id` validation into a startup helper that takes `sessionId`, minimal resume/fork flags, and `sdkUrl`.

## Risks
- The helper must not validate server-assigned SDK session IDs.
- The helper must preserve the special `--fork-session` allowance for resume/continue.

## Open Questions
- Whether later setup should reuse a validated UUID value instead of calling `validateUuid(sessionId)` again remains unconfirmed.
