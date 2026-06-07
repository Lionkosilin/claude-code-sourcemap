# Package Sources

## Purpose
Explain which package artifacts are used as source inputs for the restored Claude CLI tree.

## Source Facts
- `package/package.json` has `"name": "@anthropic-ai/claude-code"` and `"version": "2.1.88"`.
- `package/package.json` declares the CLI binary as `"claude": "cli.js"`.
- `package/cli.js` is the bundled CLI artifact.
- `package/cli.js.map` is the source map used by `extract-sources.js`.
- `package/README.md`, `package/LICENSE.md`, `package/bun.lock`, and `package/sdk-tools.d.ts` are package-side files.

## Key Files
- `package/cli.js`: bundled JavaScript executable entry.
- `package/cli.js.map`: source map containing recovered source content.
- `package/package.json`: npm metadata.
- `extract-sources.js`: extraction script.

## Main Interfaces
Package binary interface:
- `package/package.json` maps command `claude` to `cli.js`.

## Runtime Flow
At package runtime, `cli.js` is the executable artifact. For this repository's reverse engineering workflow, `extract-sources.js` reads `cli.js.map` and reconstructs files under `restored-src`.

## Dependencies
The npm package includes optional platform dependencies for Sharp packages and vendored binaries under `package/vendor`.

## Risks
- The bundled `cli.js` is not a clean authored source file.
- The recovered tree may include bundled dependency sources and internal feature-gated modules.

## Refactor Notes
Do not edit package artifacts when refactoring restored source. Treat them as immutable provenance inputs.

## Open Questions
- The original build pipeline that produced `cli.js` is not included.

