# Source Feature Line Index Technical 2026-06-07

## Purpose
Track implementation of the deeper per-file feature and line-number index.

## Source Facts
- `restored-src/src` currently has 1973 `.ts` and `.tsx` files after the documented registry and startup splits, including the fresh-session launch split.
- The deeper index should represent every source file.
- The deeper index should include top-level and nested feature anchors where detectable by source text.

## Key Files
- `docs/04-file-index/generate-source-feature-line-index.mjs`
- `docs/04-file-index/source-feature-line-index/README.md`
- `docs/04-file-index/source-feature-line-index/*.md`

## Main Interfaces
No runtime interfaces change.

## Runtime Flow
No runtime flow changes.

## Dependencies
Uses local source scanning through Node.js built-in modules.

## Risks
- ❓ Text-based scanning can miss unusual syntax.
- ❓ Text-based scanning can include broad anchors that are not independently callable.

## Refactor Notes
Task checklist:

- ✅ Document why a deeper index is needed.
- ✅ Add deeper feature-line generator.
- ✅ Generate grouped feature-line indexes.
- ✅ Link deeper index from existing docs and handoff.
- ✅ Verify every source file appears in the deeper index.
- ✅ Verify generated line anchors point to source lines containing the indexed name.

## Open Questions
- ❓ Whether nested class methods should later be separated from object methods in a semantic AST report.
