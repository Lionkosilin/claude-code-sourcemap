# Source Anchor Lookup Index Technical Checklist - 2026-06-07

## Task
Generate a reverse lookup index from important anchor names to source files and line numbers.

## Checklist
- ✅ Inspect inventory manifest anchor fields.
- ✅ Confirm retained important anchor count and duplicate-name behavior.
- ✅ Add `docs/04-file-index/generate-source-anchor-index.mjs`.
- ✅ Generate `docs/04-file-index/source-anchor-index/README.md`.
- ✅ Generate grouped anchor lookup Markdown files and manifest.
- ✅ Link the generated anchor lookup from important files, handoff state, and verification checklist.
- ✅ Extend `docs/04-file-index/validate-source-indexes.mjs` to validate anchor lookup coverage.
- ✅ Run generation, validator, docs path/line checks, and package artifact parity.

## Source Facts
- `docs/04-file-index/source-file-inventory/manifest.json` currently has 12910 retained important anchors.
- Those retained anchors currently have 10035 unique names.
- Duplicate names are expected for common props, generated temporary names, callbacks, schema names, and default exports.

## Implementation Notes
- Use retained important anchors rather than all feature anchors to keep the reverse index focused.
- Preserve exact file path and line number for every occurrence.
- Group names by normalized first character for readable Markdown chunks.

## Verification Evidence
- ✅ `node docs/04-file-index/generate-source-anchor-index.mjs`: indexed 12910 retained important anchors into `docs/04-file-index/source-anchor-index`.
- ✅ Anchor lookup manifest reports 10035 unique anchor names, 728 duplicate anchor names, and all 1973 source files represented.
- ✅ `node docs/04-file-index/validate-source-indexes.mjs` passed with 12910 anchor occurrences, 10035 unique anchor names, 728 duplicate anchor names, 12910 anchor lookup Markdown rows, and 0 errors.
- ✅ Docs path validation checked 359 Markdown files and 21913 repository path refs with 0 missing refs.
- ✅ Docs line-ref validation checked 444 `path:line` refs with 0 errors.
- ✅ Package artifact comparison confirmed `package/cli.js`, `package/cli.js.map`, and `package/package.json` match the corresponding files under `package 2`.
- ❓ No project-level build or typecheck was run because the repository root has no `package.json` or `tsconfig.json`; `package/package.json` only exposes a guarded `prepare` script.
- ❓ `git status --short` cannot report a worktree diff because this directory is not a Git repository.
