# Source Feature Coverage Audit Technical Checklist - 2026-06-07

## Task
Improve generated per-file feature-anchor coverage for files that currently have no detected important line anchors.

## Checklist
- ✅ Confirm current generated index coverage counts.
- ✅ Identify files with no detected feature anchors.
- ✅ Inspect no-anchor files and classify why anchors are missing.
- ✅ Update generators to detect re-export barrels, default exports, and ordinary exported/internal constants used as module-level features.
- ✅ Regenerate source feature line and source file inventory docs.
- ✅ Verify all 1973 source files have at least one feature/important anchor or a documented exception.
- ✅ Run generated anchor validation, docs path validation, docs line-ref validation, stale marker scan, and package artifact parity.

## Source Facts
- `docs/04-file-index/source-feature-line-index/README.md` reports 1973 indexed files and 1966 files with detected feature anchors before this audit.
- `docs/04-file-index/source-file-inventory/README.md` reports 1973 indexed files and 1966 files with detected feature anchors before this audit.
- `docs/04-file-index/generate-source-feature-line-index.mjs` owns generated feature anchor detection.
- `docs/04-file-index/generate-source-file-inventory.mjs` owns generated inventory important-anchor detection.
- The no-anchor files before this audit were `restored-src/src/commands/statusline.tsx`, `restored-src/src/components/CustomSelect/index.ts`, `restored-src/src/components/mcp/index.ts`, `restored-src/src/components/Spinner/index.ts`, `restored-src/src/components/wizard/index.ts`, `restored-src/src/ink/termio.ts`, and `restored-src/src/utils/crypto.ts`.
- `docs/04-file-index/source-feature-line-index/README.md` now reports 1973 indexed files and 1973 files with detected feature anchors.
- `docs/04-file-index/source-file-inventory/README.md` now reports 1973 indexed files and 1973 files with detected feature anchors.
- `docs/04-file-index/source-feature-line-index/README.md` now reports 21027 detected feature anchors.
- `docs/04-file-index/source-file-inventory/README.md` now reports 12910 retained important anchors.

## Implementation Notes
- Keep the generator text-scanner approach; do not introduce a compiler dependency.
- Add narrow fallback anchors for real source lines that are useful to future agents: re-export lines, default exports, ordinary constants, and object methods.
- Preserve existing generated index grouping and file names.

## Verification Evidence
- ✅ `node docs/04-file-index/generate-source-feature-line-index.mjs`: indexed 1973 source files and 21027 feature anchors.
- ✅ `node docs/04-file-index/generate-source-file-inventory.mjs`: inventoried 1973 source files, 515283 total lines, and 12910 retained important anchors.
- ✅ Manifest coverage check found 1973 files with important anchors and 0 files without important anchors.
- ✅ Generated index validation checked 5919 file sections and 53299 line anchors across the generated index trees with 0 errors.
- ✅ Docs path validation checked 327 Markdown files and 8955 repository path refs with 0 missing refs.
- ✅ Docs line-ref validation checked 444 `path:line` refs with 0 errors.
- ✅ Focused file-index validation checked 79 top-level index files, 1047 source path refs, and 209 line refs with 0 errors.
- ✅ Package artifact comparison confirmed `package/cli.js`, `package/cli.js.map`, and `package/package.json` match the corresponding files under `package 2`.
- ❓ No project-level build or typecheck was run because the repository root has no `package.json` or `tsconfig.json`; `package/package.json` only exposes a guarded `prepare` script.
- ❓ `git status --short` cannot report a worktree diff because this directory is not a Git repository.
