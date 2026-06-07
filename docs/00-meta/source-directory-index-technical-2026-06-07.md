# Source Directory Index Technical Checklist - 2026-06-07

## Task
Generate a directory-level source index from the source-file inventory manifest.

## Checklist
- ✅ Inspect existing `docs/04-file-index/directories-index.md`.
- ✅ Confirm `docs/04-file-index/source-file-inventory/manifest.json` has per-file paths, roles, public surface, and important anchors.
- ✅ Add `docs/04-file-index/generate-source-directory-index.mjs`.
- ✅ Generate `docs/04-file-index/source-directory-index/README.md`.
- ✅ Generate `docs/04-file-index/source-directory-index/manifest.json`.
- ✅ Link the generated directory index from important files, handoff state, and verification checklist.
- ✅ Update the source index validator to check directory-index coverage.
- ✅ Run generators and validation.

## Source Facts
- `docs/04-file-index/source-file-inventory/manifest.json` currently lists 1973 source files.
- The current manifest-derived directory count is 278.
- `docs/04-file-index/directories-index.md` is a hand-written top-level overview, not a generated full directory inventory.

## Implementation Notes
- Use Node.js built-in modules only.
- Keep the generated directory index compact enough for lookup but complete enough to include every source file once.
- Include the first few important anchors per file; defer full anchor lists to `source-file-inventory`.

## Verification Evidence
- ✅ `node docs/04-file-index/generate-source-directory-index.mjs`: indexed 278 source directories into `docs/04-file-index/source-directory-index`.
- ✅ Directory index manifest represents 1973 source files, 515283 source lines, and 12910 retained important anchors.
- ✅ `node docs/04-file-index/validate-source-indexes.mjs` passed with 1973 source files, 278 source directories, 1973 files with anchors, 0 files without important anchors, 21027 feature anchors, and 12910 retained important anchors.
- ✅ The validator confirmed each inventory file appears exactly once in the directory index.
- ✅ Docs path validation checked 327 Markdown files and 8955 repository path refs with 0 missing refs.
- ✅ Docs line-ref validation checked 444 `path:line` refs with 0 errors.
