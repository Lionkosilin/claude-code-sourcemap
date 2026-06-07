# Main Force Login Org Validation Split Technical Checklist - 2026-06-07

## Task
Extract interactive force-login organization validation from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm source block starts after post-onboarding auth refresh handling.
- ✅ Confirm source block ends before the interactive setup branch closes.
- ✅ Confirm direct dependencies: `root`, `validateForceLoginOrg`, and `exitWithError`.
- ✅ Confirm non-interactive force-login org validation remains separate and unchanged.
- ✅ Create a new startup helper for interactive force-login org validation.
- ✅ Replace inline validation block in `restored-src/src/main.tsx` with helper call.
- ✅ Check moved direct imports from `restored-src/src/main.tsx`; keep imports that still have other call sites.
- ✅ Add focused file index for the new helper.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Update handoff, audit, and refactor docs with the new split.
- ✅ Verify generated line anchors, focused indexes, docs paths, placeholder scan, stale-stats scan, source references, and package artifact equality.

## Source Facts
- `validateForceLoginOrg` is exported by `restored-src/src/utils/auth.ts`.
- `OrgValidationResult` is exported by `restored-src/src/utils/auth.ts`.
- `exitWithError` is exported by `restored-src/src/interactiveHelpers.tsx`.
- `Root` is exported as a type by `restored-src/src/ink.ts`.

## Implementation Notes
- The helper should accept `root`.
- The helper should call `validateForceLoginOrg()` and then `exitWithError(root, message)` when invalid.
- Keep `validateForceLoginOrg` and `exitWithError` imports in `restored-src/src/main.tsx` if later call sites still need them.
- Keep non-interactive stderr/process-exit validation in `restored-src/src/main.tsx`.

## Verification Evidence
- ✅ Added `restored-src/src/startup/forceLoginOrgValidation.ts` with `validateInteractiveForceLoginOrg(root)`.
- ✅ `restored-src/src/main.tsx` imports `validateInteractiveForceLoginOrg(...)` and calls it after `processPostOnboardingAuthRefresh(...)`.
- ✅ `validateForceLoginOrg` no longer remains directly imported by `restored-src/src/main.tsx`; later non-interactive validation now uses `restored-src/src/startup/nonInteractiveForceLoginOrgValidation.ts`.
- ✅ `exitWithError` remains directly imported by `restored-src/src/main.tsx` because later fatal interactive paths still call it.
- ✅ Added `docs/04-file-index/main-force-login-org-validation-index.md`.
- ✅ Current regenerated source-function index: 1942 source files, 12580 rows.
- ✅ Current regenerated source-feature-line index: 1942 source files, 18142 feature anchors.
- ✅ Current regenerated source-file inventory: 1942 source files, 11829 important-anchor rows, 513819 total source lines.
- ✅ Regenerated Commander index: 0 command registrations, 0 option registrations, 1 action handler remains in `restored-src/src/main.tsx`.
- ✅ Current generated line-anchor validation checked 42551 rows with 0 errors.
- ✅ Current focused index validation checked 47 docs and 454 rows with 0 errors.
- ✅ Current docs path validation checked 227 Markdown files and 4721 path refs with 0 errors.
- ✅ Stale current-stats scan found no old current-state counts.
- ✅ Placeholder scan found only intentional recovered source symbol names: `TODO_WRITE_TOOL_NAME` and `TODO_REMINDER_CONFIG`.
- ✅ Source reference scan confirmed `validateInteractiveForceLoginOrg`, `validateForceLoginOrg`, `OrgValidationResult`, `exitWithError`, and `Root` locations.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` remain byte-identical to `package 2` copies.
- ❓ Runtime/build verification remains unavailable: no root `package.json`, no package manifest under `restored-src`, no `tsconfig*.json`, and `package/package.json` only exposes the guarded `prepare` script.
