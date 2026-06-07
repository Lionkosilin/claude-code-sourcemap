# Main Force Login Org Validation Split Context - 2026-06-07

## Purpose
Record the context for extracting interactive force-login organization validation from `restored-src/src/main.tsx`.

## Source Facts
- Before this split, `restored-src/src/main.tsx` handled interactive force-login organization validation at lines 1231-1237.
- The block runs only in the interactive setup-screen branch after post-onboarding auth refresh handling.
- The block calls `validateForceLoginOrg()` from `restored-src/src/utils/auth.ts`.
- `restored-src/src/utils/auth.ts` exports `validateForceLoginOrg()` at line 1923 and returns `OrgValidationResult`.
- On invalid validation result, the block calls `exitWithError(root, orgValidation.message)` from `restored-src/src/interactiveHelpers.tsx`.
- `restored-src/src/interactiveHelpers.tsx` exports `exitWithError(...)` at line 52.
- `restored-src/src/main.tsx` also validates force-login org for non-interactive sessions at lines 1544-1550; that path writes to stderr and exits directly.

## Constraints
- Preserve the interactive-only placement after onboarding.
- Preserve use of `exitWithError(...)` so Ink renders the error after the root exists.
- Do not change the non-interactive validation path.
- Do not modify `package/`, `package 2/`, or source-map artifacts.

## Primary Goal
Move the interactive force-login org validation into a focused startup helper and update line indexes/handoff docs.

## Risks
- Interactive and non-interactive validation surface errors differently; merging them would change behavior.
- `exitWithError(...)` returns `Promise<never>`, so the helper should preserve that fatal path without adding fallback behavior.
