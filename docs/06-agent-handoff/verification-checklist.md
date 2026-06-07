# Verification Checklist

## Purpose
Provide repeatable checks for the documentation phase and later source refactors.

## Source Facts
- The docs tree should contain the explicitly planned markdown files under `docs/00-meta` through `docs/06-agent-handoff`.
- The initial documentation phase should not modify `restored-src/src`, `package`, or `package 2`; later compatible source-refactor phases may modify `restored-src/src` only with facade-preserving checks.

## Key Files
- `docs/06-agent-handoff/current-state.md`
- `docs/04-file-index/important-files-index.md`
- `docs/05-refactor-plans/refactor-roadmap.md`

## Main Interfaces
No runtime interfaces change during documentation verification.

## Runtime Flow
No runtime flow changes during documentation verification.

## Dependencies
Verification uses read-only shell commands such as `find`, `rg`, and direct file inspection.

## Risks
- Since there is no `.git` metadata, detecting unintended source edits requires filesystem review rather than `git diff`.
- Text checks can confirm paths and symbols, but not runtime behavior.

## Refactor Notes
Documentation phase checks:
- Count markdown files under `docs`.
- Search for accidental placeholder markers.
- Spot-check that documented source paths exist.
- Spot-check that documented symbols exist in source.
- Confirm the generated source-function index represents every `.ts` and `.tsx` file under `restored-src/src`.
- Confirm the generated source-feature-line index represents every `.ts` and `.tsx` file under `restored-src/src`.
- Confirm the generated source-directory index represents every `.ts` and `.tsx` file exactly once under its containing directory.
- Confirm the generated source-anchor index represents every retained important anchor from the source-file inventory.
- Confirm generated feature-line rows point to source lines containing the indexed anchor name.
- Run `node docs/04-file-index/validate-source-indexes.mjs` to validate generated source index coverage, README counts, and line anchors.
- Read `docs/06-agent-handoff/current-state.md` as if starting cold.

Future source refactor checks:
- Record exact files touched.
- Preserve facade exports.
- Run available static or smoke checks.
- Update docs in the same change.
- Regenerate `docs/04-file-index/source-function-index`, `docs/04-file-index/source-feature-line-index`, `docs/04-file-index/source-file-inventory`, and any focused line index affected by the move.

## Open Questions
- Whether a future validator should also cover focused hand-written indexes outside the generated source index trees.
