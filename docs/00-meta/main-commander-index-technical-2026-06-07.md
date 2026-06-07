# Main Commander Index Technical Checklist - 2026-06-07

## Scope
Generate a Commander-specific line index for `restored-src/src/main.tsx`.

## Task Checklist
- ✅ Inspect `restored-src/src/main.tsx` Commander registration boundaries.
- ✅ Decide to generate an index before attempting Commander source movement.
- ✅ Create context documentation for the index.
- ✅ Add `docs/04-file-index/generate-main-commander-index.mjs`.
- ✅ Generate `docs/04-file-index/main-commander-index.md`.
- ✅ Verify referenced source lines exist.
- ✅ Verify docs path references and hygiene.
- ✅ Update handoff and refactor docs.

## Compatibility Requirements
- This step must not change runtime source behavior.
- Generated line references must point to existing lines in `restored-src/src/main.tsx`.
- The index must distinguish source facts from inference where applicable.

## Verification Evidence
- ✅ Generator run detected 52 command registrations, 149 option registrations, and 46 action handlers.
- ✅ Generated table line references checked: 247 rows, 0 line errors.
- ✅ Docs path references checked: 98 Markdown files, 0 path errors.
- ✅ Docs hygiene found no placeholder markers or Chinese residuals.

## Risks
- Commander chains can register multiple options on one line, so line-level indexing may list several entries for the same source line.
- Regex-based extraction is a navigation aid, not a full TypeScript or Commander semantic model.

## Notes
No product runtime behavior change is intended in this step.
