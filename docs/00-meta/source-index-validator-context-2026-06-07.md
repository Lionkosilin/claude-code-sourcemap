# Source Index Validator Context - 2026-06-07

## Current State
The generated source indexes now report 1973 restored `.ts` and `.tsx` files, 21027 feature anchors, and 12910 retained important anchors. The coverage audit confirmed that every restored source file has at least one generated feature or important anchor.

## Constraints
- Do not modify `package/`, `package 2/`, `package/cli.js`, or sourcemap artifacts.
- Do not modify product runtime source under `restored-src/src` for this validation task.
- Keep validation local and deterministic; use Node.js built-in modules only.
- The validator must check generated documentation against real files and line numbers rather than trusting README counts.

## Primary Goal
Create a reusable validator so future agents can re-check generated source indexes without reconstructing ad hoc terminal scripts.

## Scope
The validator should cover:
- Source inventory manifest coverage against `restored-src/src`.
- Per-file important-anchor coverage in the manifest.
- Generated Markdown section and table line references.
- README count consistency for generated source indexes.

## Non-Goals
- No semantic TypeScript compiler analysis.
- No runtime build/typecheck.
- No product source refactor.
