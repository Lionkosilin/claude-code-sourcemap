# Reverse Engineering Context 2026-06-07

## Purpose
Record the current state, constraints, and primary goal for the Claude CLI reverse-engineering documentation phase.

## Source Facts
- `README.md` says the repository is unofficial and reconstructed from npm package and source map analysis.
- `package/package.json` identifies the package as `@anthropic-ai/claude-code` version `2.1.88`.
- `extract-sources.js` reads `package/cli.js.map` and writes recovered files into `restored-src`.
- `package/cli.js.map` contains 4756 `sources` and 4756 `sourcesContent` entries.
- `restored-src/src` originally contained 1884 recovered `.ts` and `.tsx` files; it currently contains 1973 files and about 515283 total lines after the documented registry and startup splits, including the fresh-session launch split.

## Key Files
- `README.md`: project provenance and warning.
- `extract-sources.js`: recovery script.
- `restored-src/src/entrypoints/cli.tsx`: lightweight CLI bootstrap.
- `restored-src/src/main.tsx`: full CLI startup and runtime orchestration.

## Main Interfaces
No new runtime interfaces are introduced in this phase.

## Runtime Flow
This phase documents source structure and runtime behavior. It does not change runtime behavior.

## Dependencies
Documentation is based on local source inspection only.

## Risks
- The source map recovery may preserve file names and contents while still differing from the original internal monorepo structure.
- Some imports are build-time feature-gated through `bun:bundle` `feature(...)`.

## Refactor Notes
Do not start source refactors before the docs identify the interface boundary and verification path for the target subsystem.

## Open Questions
- The original build configuration is not present in this repository.
