# Main Non-Interactive Force Login Org Validation Split Context - 2026-06-07

## Purpose
Record the context for extracting non-interactive force-login organization validation from `restored-src/src/main.tsx`.

## Source Facts
- Before this split, `restored-src/src/main.tsx` handled non-interactive force-login organization validation at lines 1539-1544.
- The block runs in the headless/non-interactive branch after session-start hook setup and before headless command filtering.
- The block calls `validateForceLoginOrg()` from `restored-src/src/utils/auth.ts`.
- `restored-src/src/utils/auth.ts` exports `OrgValidationResult` at line 1911 and `validateForceLoginOrg()` at line 1923.
- On invalid validation result, the block writes `orgValidation.message + '\n'` to `process.stderr` and then calls `process.exit(1)`.
- Interactive force-login organization validation already lives in `restored-src/src/startup/forceLoginOrgValidation.ts` and uses Ink `exitWithError(...)` instead of direct stderr/process exit.

## Constraints
- Preserve the non-interactive stderr/process-exit presentation path.
- Preserve placement after `profileCheckpoint('before_validateForceLoginOrg')`.
- Do not merge this helper with the interactive helper because their error surfaces differ.
- Do not modify `package/`, `package 2/`, or source-map artifacts.

## Primary Goal
Move the non-interactive force-login org validation into a focused startup helper and update line indexes/handoff docs.

## Risks
- Returning instead of exiting on invalid org would allow headless execution to continue under the wrong organization.
- Using `exitWithError(...)` here would introduce interactive Ink behavior into the headless path.
