# Claude CLI Reverse Engineering Docs

## Purpose
This directory is the agent-readable documentation system for the restored Claude CLI source tree.

## Source Facts
- The repository root README states that this project is an unofficial reconstruction from the public npm package and source map analysis.
- The restored source tree is under `restored-src/src`.
- The package input files are under `package` and `package 2`.
- The source map extraction script is `extract-sources.js`.

## Key Files
- `docs/00-meta/agent-reading-guide.md`: recommended reading order for future agents.
- `docs/06-agent-handoff/current-state.md`: shortest handoff for continuing work.
- `docs/04-file-index/important-files-index.md`: quick index of important source files.
- `docs/04-file-index/source-file-inventory/README.md`: generated per-file source inventory for all restored source files.
- `docs/05-refactor-plans/refactor-roadmap.md`: staged refactor plan.

## Main Interfaces
This documentation layer does not define runtime interfaces.

## Runtime Flow
No runtime flow. These files are static reverse-engineering notes.

## Dependencies
The docs depend on facts from `README.md`, `extract-sources.js`, `package/cli.js.map`, and `restored-src/src`.

## Risks
- This source tree is reconstructed, so directory layout may not match Anthropic's original internal repository.
- Some feature-gated files may exist only for internal or build-time configurations.

## Refactor Notes
Use the docs before modifying `restored-src/src`. Update the relevant doc in the same change as any later source refactor.

## Open Questions
- Which recovered modules are build artifacts versus original authored modules is not fully proven.
