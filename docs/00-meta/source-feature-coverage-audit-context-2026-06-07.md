# Source Feature Coverage Audit Context - 2026-06-07

## Current State
The generated source indexes cover `restored-src/src` after the fresh-session launch split. Before this audit, `docs/04-file-index/source-feature-line-index/README.md` and `docs/04-file-index/source-file-inventory/README.md` reported 1973 indexed source files and 1966 files with detected feature anchors. After the generator update, both generated indexes report 1973 indexed source files and 1973 files with detected feature anchors.

## Constraints
- Do not modify `package/`, `package 2/`, `package/cli.js`, or sourcemap artifacts.
- Do not change product runtime behavior in `restored-src/src`.
- Generated docs may be regenerated from `docs/04-file-index/generate-source-feature-line-index.mjs` and `docs/04-file-index/generate-source-file-inventory.mjs`.
- All conclusions must be based on local recovered source files and generated index outputs.

## Primary Goal
Close the remaining per-file feature-anchor coverage gap so every `.ts` and `.tsx` file under `restored-src/src` has at least one important line anchor or an explicitly documented reason.

## Known Gap
The pre-audit generated indexes left 7 files without detected feature anchors. Local inspection showed these were barrel re-export files, a default object command file, or small utility modules whose important line is a re-export/default export or ordinary constant.

The files were:
- `restored-src/src/commands/statusline.tsx`
- `restored-src/src/components/CustomSelect/index.ts`
- `restored-src/src/components/mcp/index.ts`
- `restored-src/src/components/Spinner/index.ts`
- `restored-src/src/components/wizard/index.ts`
- `restored-src/src/ink/termio.ts`
- `restored-src/src/utils/crypto.ts`

## Non-Goals
- No source refactor in this stage.
- No semantic TypeScript compiler analysis.
- No attempt to prove that generated anchors are exhaustive for every nested callback.
