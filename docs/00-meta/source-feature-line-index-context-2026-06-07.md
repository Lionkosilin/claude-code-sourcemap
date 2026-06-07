# Source Feature Line Index Context 2026-06-07

## Purpose
Record the context for the deeper per-file feature and line-number index.

## Source Facts
- The existing `source-function-index` covers every `.ts` and `.tsx` file but intentionally lists only top-level declarations.
- The active objective requires important functions/features and corresponding lines for each file.
- No TypeScript parser package is available in the workspace, so this pass uses a documented text scanner.

## Key Files
- `docs/04-file-index/generate-source-feature-line-index.mjs`: generator for the deeper index.
- `docs/04-file-index/source-feature-line-index`: generated Markdown output.
- `restored-src/src`: indexed source tree.

## Main Interfaces
No product runtime interfaces change.

## Runtime Flow
No product runtime flow changes.

## Dependencies
The generator depends only on Node.js built-in modules and local source files.

## Risks
- Text scanning is not equivalent to TypeScript AST analysis.
- The index is a navigation artifact, not a source of semantic truth.
- Some generated rows may be broad "feature anchors" rather than callable functions.

## Refactor Notes
Use the feature index to identify candidate files and lines, then inspect the actual source before changing behavior.

## Open Questions
- Whether future work should install or vendor a TypeScript AST parser for a semantic index.

