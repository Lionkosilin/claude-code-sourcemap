# Source Function Index Context 2026-06-07

## Purpose
Record the context for adding per-file function and declaration line indexes to the documentation system.

## Source Facts
- `restored-src/src` currently contains 1947 `.ts` and `.tsx` files after the tools, commands helper, commands remote-filtering, commands dynamic-loading, commands skill-selector, commands built-in definitions, main deferred-prefetch, main migration, main startup telemetry, main settings flag, main Commander help, main root options, main root action preflight, main session-id validation, main file resource downloads, main prompt options, main teammate prompt, main permission mode, main dynamic MCP config, main Claude in Chrome setup, main enterprise MCP validation, main Chicago MCP setup, main channel flag parsing, main SDK SendUserMessage opt-in, main tool permission context, main MCP config promises, main input/output validation, main prompt/tool loading, main structured output, main setup/bootstrap, main replay-user-message setup, main non-interactive prefetch, main command/agent join, main CLI-agent merge, main-thread agent selection, main agent prompt/model, main teammate custom-agent prompt, main agent memory snapshot update, main post-onboarding auth refresh, main interactive force-login org validation, main non-interactive force-login org validation, main headless command filtering, main headless initial state, main headless permission checks, main headless MCP connection, main headless print runtime, main conditional root options, main MCP command, main direct-connect command, main auth command, main plugin command, main utility command, main auto-mode command, main bridge command, main doctor command, main update command, main install command, main ant-version command, and main ant-misc command splits.
- Existing documentation under `docs` has architecture, subsystem, file index, refactor plan, and handoff categories.
- The previous docs do not enumerate important declarations and line numbers for every restored source file.

## Key Files
- `restored-src/src`: source tree to index.
- `docs/04-file-index/source-function-index`: generated declaration index target.
- `docs/04-file-index/generate-source-function-index.mjs`: reproducible index generator.

## Main Interfaces
No runtime interfaces change. This task adds documentation and a documentation generator only.

## Runtime Flow
No product runtime flow changes.

## Dependencies
The generator depends only on Node.js built-in modules and local source files.

## Risks
- The generator uses text scanning rather than a full TypeScript AST, so it is an index for navigation rather than a semantic compiler model.
- Nested declarations are intentionally omitted to keep the index readable and stable.

## Refactor Notes
Future agents should regenerate the index after moving or splitting source files.

## Open Questions
- Whether a full AST index should be added later if this project introduces TypeScript parser dependencies.
