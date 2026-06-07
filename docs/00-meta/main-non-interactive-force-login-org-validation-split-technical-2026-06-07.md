# Main Non-Interactive Force Login Org Validation Split Technical Checklist - 2026-06-07

## Task
Extract non-interactive force-login organization validation from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm source block starts after `profileCheckpoint('before_validateForceLoginOrg')`.
- ✅ Confirm source block ends before headless command filtering.
- ✅ Confirm direct dependencies: `validateForceLoginOrg`, `process.stderr.write`, and `process.exit(1)`.
- ✅ Confirm interactive force-login org validation remains separate and unchanged.
- ✅ Create a new startup helper for non-interactive force-login org validation.
- ✅ Replace inline validation block in `restored-src/src/main.tsx` with helper call.
- ✅ Remove `validateForceLoginOrg` direct import from `restored-src/src/main.tsx` because no call sites remain.
- ✅ Add focused file index for the new helper.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Update handoff, audit, and refactor docs with the new split.
- ✅ Verify generated line anchors, focused indexes, docs paths, placeholder scan, stale-stats scan, source references, and package artifact equality.

## Source Facts
- `validateForceLoginOrg` is exported by `restored-src/src/utils/auth.ts`.
- `OrgValidationResult` is exported by `restored-src/src/utils/auth.ts`.
- The non-interactive branch uses direct stderr and process exit rather than Ink rendering.

## Implementation Notes
- The helper should call `validateForceLoginOrg()`.
- The helper should write the policy message to stderr and call `process.exit(1)` when invalid.
- Keep `getSubscriptionType` imported from `restored-src/src/utils/auth.ts` in `restored-src/src/main.tsx`.
- Do not alter `profileCheckpoint('before_validateForceLoginOrg')`; it should remain at the call site.

## Verification Evidence
- ✅ Added `restored-src/src/startup/nonInteractiveForceLoginOrgValidation.ts` with `validateNonInteractiveForceLoginOrg()`.
- ✅ `restored-src/src/main.tsx` imports `validateNonInteractiveForceLoginOrg(...)` and calls it after `profileCheckpoint('before_validateForceLoginOrg')`.
- ✅ `validateForceLoginOrg` direct import was removed from `restored-src/src/main.tsx`; `getSubscriptionType` remains imported from `restored-src/src/utils/auth.ts`.
- ✅ Added `docs/04-file-index/main-non-interactive-force-login-org-validation-index.md`.
- ✅ Regenerated source-function index: 1942 source files, 12580 rows.
- ✅ Regenerated source-feature-line index: 1942 source files, 18142 feature anchors.
- ✅ Regenerated source-file inventory: 1942 source files, 11829 important-anchor rows, 513819 total source lines.
- ✅ Regenerated Commander index: 0 command registrations, 0 option registrations, 1 action handler remains in `restored-src/src/main.tsx`.
- ✅ Generated line-anchor validation checked 42551 rows with 0 errors.
- ✅ Focused index validation checked 47 docs and 454 rows with 0 errors.
- ✅ Docs path validation checked 227 Markdown files and 4721 path refs with 0 errors.
- ✅ Stale current-stats scan found no old current-state counts after updating current docs.
- ✅ Placeholder scan found only intentional recovered source symbol names: `TODO_WRITE_TOOL_NAME` and `TODO_REMINDER_CONFIG`.
- ✅ Source reference scan confirmed `validateNonInteractiveForceLoginOrg`, `validateInteractiveForceLoginOrg`, `validateForceLoginOrg`, `OrgValidationResult`, `getSubscriptionType`, stderr write, and `process.exit(1)` locations.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` remain byte-identical to `package 2` copies.
- ❓ Runtime/build verification remains unavailable: no root `package.json`, no package manifest under `restored-src`, no `tsconfig*.json`, and `package/package.json` only exposes the guarded `prepare` script.
