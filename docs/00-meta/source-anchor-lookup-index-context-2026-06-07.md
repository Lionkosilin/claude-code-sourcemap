# Source Anchor Lookup Index Context - 2026-06-07

## Current State
The generated file and directory indexes let agents navigate from a file or directory to important anchors and line numbers. They do not provide a reverse lookup from an anchor name, function name, type name, or constant name back to source files and line numbers.

## Constraints
- Do not modify `package/`, `package 2/`, `package/cli.js`, or sourcemap artifacts.
- Do not modify product runtime source under `restored-src/src`.
- Use `docs/04-file-index/source-file-inventory/manifest.json` as the source of truth for retained important anchors.
- Mark the generated lookup as a navigation aid, not a semantic compiler index.

## Primary Goal
Generate a reverse lookup index from retained important anchors to source files and line numbers so future agents can locate source by symbol-like names quickly.

## Scope
The generated anchor lookup should:
- Include every retained important anchor from the source-file inventory manifest.
- Preserve duplicate names by listing every file and line occurrence.
- Split Markdown output into manageable groups.
- Provide a machine-readable manifest for validation.

## Non-Goals
- No attempt to resolve TypeScript scope or import binding identity.
- No full-text search replacement.
- No source refactor.
