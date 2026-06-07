# Source Index Completion Audit Technical Checklist - 2026-06-07

## Task
Audit whether the source index system satisfies the active goal for per-file important functionality and line numbers.

## Checklist
- ✅ Derive concrete requirements from the active goal.
- ✅ Inspect generated manifests and README facts.
- ✅ Strengthen validator coverage for anchor lookup Markdown rows.
- ✅ Run final validator.
- ✅ Run docs path and docs line-reference validation.
- ✅ Run package artifact parity and environment checks.
- ✅ Decide whether the active source-indexing goal is complete.

## Requirements And Evidence

| Requirement | Evidence | Status |
| --- | --- | --- |
| Every restored `.ts`/`.tsx` file is represented. | `validate-source-indexes.mjs` reports 1973 source files and 1973 manifest files. | ✅ Proven |
| Every restored source file has at least one important functionality anchor. | `validate-source-indexes.mjs` reports 1973 files with anchors and 0 files without important anchors. | ✅ Proven |
| Important anchors include real source line numbers. | `validate-source-indexes.mjs` validates manifest anchor line bounds and generated Markdown table anchors. | ✅ Proven |
| File-level navigation exists. | `docs/04-file-index/source-file-inventory/README.md` and grouped inventory files cover every source file with role, public surface, dependency groups, and important anchors. | ✅ Proven |
| Directory-level navigation exists. | `docs/04-file-index/source-directory-index/README.md` represents 278 directories and every source file exactly once. | ✅ Proven |
| Name-based reverse lookup exists. | `docs/04-file-index/source-anchor-index/README.md` indexes retained important anchor names back to files and lines. | ✅ Proven |
| Top-level declaration line navigation exists. | `docs/04-file-index/source-function-index/README.md` reports 12652 detected top-level declarations. | ✅ Proven |
| Deeper feature/function/method line navigation exists. | `docs/04-file-index/source-feature-line-index/README.md` reports 21027 feature anchors. | ✅ Proven |
| Future agents can re-verify coverage. | `docs/04-file-index/validate-source-indexes.mjs` is the standard validation command. | ✅ Proven |
| Package artifacts were not changed. | `cmp` checks confirm `package` and `package 2` artifacts match. | ✅ Proven |
| Runtime build/typecheck passed. | No root `package.json` or `tsconfig.json`; `package/package.json` only has guarded `prepare`. | ❓ Not applicable / unavailable |

## Verification Evidence
- ✅ `node docs/04-file-index/validate-source-indexes.mjs` passed with 1973 source files, 1973 manifest files, 278 source directories, 12910 anchor occurrences, 10035 unique anchor names, 728 duplicate anchor names, 1973 files with anchors, 0 files without important anchors, 21027 feature anchors, 12910 retained important anchors, 12652 top-level declarations, 5919 generated Markdown sections, 46589 table anchors, 6710 inline line refs, 12910 anchor lookup rows, and 0 errors.
- ✅ Docs path validation checked 359 Markdown files and 21913 repository path refs with 0 missing refs.
- ✅ Docs line-reference validation checked 444 `path:line` refs with 0 errors.
- ✅ Package artifact comparison confirmed `package/cli.js`, `package/cli.js.map`, and `package/package.json` match the corresponding files under `package 2`.
- ✅ Environment inspection found no root `package.json` or `tsconfig.json`; only `package/package.json` and `package 2/package.json` exist.
- ✅ `package/package.json` only exposes a guarded `prepare` script.
- ❓ `git status --short` cannot report a worktree diff because this directory is not a Git repository.

## Conclusion
- ✅ The active source-indexing goal is complete: every restored source file has organized important functionality anchors with source line numbers, file-level navigation, directory-level navigation, reverse anchor-name lookup, and a reusable validator proving the coverage.
