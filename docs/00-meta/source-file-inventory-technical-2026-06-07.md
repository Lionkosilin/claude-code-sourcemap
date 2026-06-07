# Source File Inventory Technical 2026-06-07

## Purpose
Track implementation of the generated per-file inventory.

## Source Facts
- Existing generated line indexes cover all 1973 `.ts` and `.tsx` files under `restored-src/src`.
- The new inventory should keep path references real and mark role descriptions as inference.

## Key Files
- `docs/04-file-index/generate-source-file-inventory.mjs`
- `docs/04-file-index/source-file-inventory/README.md`
- `docs/04-file-index/source-file-inventory/*.md`

## Main Interfaces
No product runtime interfaces change.

## Runtime Flow
No product runtime flow changes.

## Dependencies
Use read-only source scanning through Node.js built-in modules.

## Risks
- ❓ Heuristic summaries can be broad or imprecise.
- ❓ Files with only side effects, schema literals, or re-exports may have few detected anchors.

## Refactor Notes
Task checklist:

- ✅ Audit existing indexes for coverage.
- ✅ Create context and technical docs.
- ✅ Add source-file inventory generator.
- ✅ Generate grouped inventory docs.
- ✅ Link inventory from file index and handoff docs.
- ✅ Verify every source file appears in the inventory.
- ✅ Verify generated line anchors point to existing source lines.

Verification evidence:

- ✅ Inventory manifest source files: 1973.
- ✅ Inventory Markdown file sections: 1973.
- ✅ Missing or extra inventory paths versus `restored-src/src`: 0.
- ✅ Duplicate inventory paths: 0.
- ✅ Inventory important-anchor rows checked: 12910.
- ✅ Inventory line-reference errors: 0.
- ✅ Inventory total source lines on the generator basis: 515283.

## Open Questions
- ❓ Whether generated inventories should later include import graph fan-in counts.
