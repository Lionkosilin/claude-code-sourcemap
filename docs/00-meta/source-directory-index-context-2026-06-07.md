# Source Directory Index Context - 2026-06-07

## Current State
The generated source-file inventory already covers every restored source file with role inference, public surface, dependency groups, and important anchors. The hand-written `docs/04-file-index/directories-index.md` only maps broad top-level responsibilities and does not enumerate the 278 actual source directories.

## Constraints
- Do not modify `package/`, `package 2/`, `package/cli.js`, or sourcemap artifacts.
- Do not modify product runtime source under `restored-src/src`.
- Use `docs/04-file-index/source-file-inventory/manifest.json` as the source of truth.
- Keep directory roles and summaries explicitly marked as generated/inferred.

## Primary Goal
Add a generated directory-level index that lets future agents navigate from a directory to its files, line counts, roles, and first important line anchors.

## Scope
The generated directory index should:
- Include every directory represented by restored source files.
- Include every restored source file exactly once under its containing directory.
- Link back to `restored-src/src` paths and line anchors.
- Preserve the detailed per-file source inventory as the authoritative deep index.

## Non-Goals
- No semantic ownership inference beyond path and generated role heuristics.
- No source refactor.
- No compiler-based import graph.
