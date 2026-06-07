# Source Index Validator Technical Checklist - 2026-06-07

## Task
Add a reusable validation script for generated source indexes.

## Checklist
- ✅ Confirm generated index directory structure.
- ✅ Confirm current coverage facts from generated README files and manifest.
- ✅ Add `docs/04-file-index/validate-source-indexes.mjs`.
- ✅ Validate source inventory manifest coverage and no missing important anchors.
- ✅ Validate generated Markdown sections and line anchors against real source line counts.
- ✅ Validate generated README counts against manifest/generated Markdown.
- ✅ Run the validator and record output.
- ✅ Run package artifact parity and environment checks.

## Source Facts
- `docs/04-file-index/source-feature-line-index/README.md` reports 1973 indexed files and 21027 detected feature anchors.
- `docs/04-file-index/source-file-inventory/README.md` reports 1973 indexed files and 12910 retained important anchors.
- `docs/04-file-index/source-file-inventory/manifest.json` is the generated machine-readable inventory.
- `docs/04-file-index/source-function-index/README.md` reports 12652 detected top-level declarations.

## Implementation Notes
- Use Node.js built-in modules only.
- Print a compact JSON summary on success.
- Exit non-zero and print examples if any generated path or line anchor is invalid.

## Verification Evidence
- ✅ `node docs/04-file-index/validate-source-indexes.mjs` passed with 1973 source files, 1973 manifest files, 278 source directories, 12910 anchor occurrences, 10035 unique anchor names, 728 duplicate anchor names, 1973 files with anchors, 0 files without important anchors, 21027 feature anchors, 12910 retained important anchors, and 12652 top-level declarations.
- ✅ The validator checked 5919 generated Markdown file sections, 46589 table anchors, 6710 inline line refs, and 12910 anchor lookup Markdown rows with 0 errors.
- ✅ Docs path validation checked 359 Markdown files and 21913 repository path refs with 0 missing refs.
- ✅ Docs line-ref validation checked 444 `path:line` refs with 0 errors.
- ✅ Package artifact comparison confirmed `package/cli.js`, `package/cli.js.map`, and `package/package.json` match the corresponding files under `package 2`.
- ❓ No project-level build or typecheck was run because the repository root has no `package.json` or `tsconfig.json`; `package/package.json` only exposes a guarded `prepare` script.
- ❓ `git status --short` cannot report a worktree diff because this directory is not a Git repository.
