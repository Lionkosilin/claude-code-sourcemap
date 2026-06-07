# Source Function Index Technical 2026-06-07

## Purpose
Track the implementation subtasks for the per-file function and declaration index.

## Source Facts
- The index must represent every `.ts` and `.tsx` file under `restored-src/src`.
- The index should include line numbers for top-level declarations where detectable.

## Key Files
- `docs/04-file-index/generate-source-function-index.mjs`
- `docs/04-file-index/source-function-index/README.md`
- `docs/04-file-index/source-function-index/*.md`

## Main Interfaces
No product runtime interfaces change.

## Runtime Flow
No product runtime flow changes.

## Dependencies
Use read-only source scanning and generated Markdown output.

## Risks
- ❓ Text-based indexing can miss unusual declaration forms.
- ❓ Export aliases and anonymous default exports may need fallback labels.

## Refactor Notes
Task checklist:

- ✅ Create context and technical docs for this indexing pass.
- ✅ Add generator script.
- ✅ Generate grouped per-file indexes.
- ✅ Link the index from existing file-index docs.
- ✅ Verify every source file appears in the generated index.
- ✅ Verify documented symbols can be found by line-based scans.

## Open Questions
- ❓ Whether future work should index nested class methods as a separate, deeper report.
