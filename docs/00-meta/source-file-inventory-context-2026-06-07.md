# Source File Inventory Context 2026-06-07

## Purpose
Record the context for adding a per-file inventory that is easier for future agents to read than raw symbol tables.

## Source Facts
- `docs/04-file-index/source-function-index` covers every `.ts` and `.tsx` file under `restored-src/src`.
- `docs/04-file-index/source-feature-line-index` covers every `.ts` and `.tsx` file under `restored-src/src`.
- Both existing indexes focus on line anchors; they do not give each file a compact role summary or dependency overview.
- `restored-src/src` currently contains 1947 `.ts` and `.tsx` files.

## Key Files
- `restored-src/src`: source tree to inventory.
- `docs/04-file-index/generate-source-file-inventory.mjs`: new reproducible inventory generator.
- `docs/04-file-index/source-file-inventory`: generated inventory target.

## Main Interfaces
No runtime interfaces change. This task adds documentation and a documentation generator only.

## Runtime Flow
No product runtime flow changes.

## Dependencies
The generator should depend only on Node.js built-in modules and local source files.

## Risks
- Role summaries are heuristic inferences from path, imports, exports, and file names.
- Text-based anchor scanning is useful for navigation but is not a TypeScript compiler model.

## Refactor Notes
Future agents should read this inventory before opening large source files, then verify behavior in source before editing.

## Open Questions
- Whether a later AST-backed report should replace the text scanner if parser dependencies are introduced.
