# Restored Source Layout

## Purpose
Describe the recovered source layout under `restored-src/src`.

## Source Facts
- `restored-src/src` originally contained 1884 recovered `.ts` and `.tsx` files; it currently contains 1919 files after the tools, commands helper, commands remote-filtering, commands dynamic-loading, commands skill-selector, commands built-in definitions, main deferred-prefetch, main migration, main startup telemetry, main settings flag, main Commander help, main root options, main root action preflight, main session-id validation, main file resource downloads, main prompt options, main teammate prompt, main permission mode, main conditional root options, main MCP command, main direct-connect command, main auth command, main plugin command, main utility command, main auto-mode command, main bridge command, main doctor command, main update command, main install command, main ant-version command, and main ant-misc command splits.
- The top-level source groups include `commands`, `tools`, `services`, `utils`, `components`, `hooks`, `ink`, `bridge`, `skills`, `plugins`, `entrypoints`, `screens`, and `types`.
- The largest top-level groups by file count are `utils`, `components`, `commands`, `tools`, `services`, `hooks`, and `ink`.

## Key Files
- `restored-src/src/main.tsx`: full CLI runtime startup.
- `restored-src/src/entrypoints/cli.tsx`: lightweight bootstrap and fast-path dispatcher.
- `restored-src/src/commands.ts`: command registry and loaders.
- `restored-src/src/tools.ts`: compatibility facade for tool registry exports.

## Main Interfaces
- Command interface: `restored-src/src/types/command.ts`.
- Tool interface and context: `restored-src/src/Tool.ts`.
- Permission type interface: `restored-src/src/types/permissions.ts`.

## Runtime Flow
The recovered layout separates many feature implementations into directories, but several central files still aggregate large amounts of behavior. Startup and runtime composition flow through the entrypoints and registries.

## Dependencies
The restored tree imports external package sources from `restored-src/node_modules` as recovered by the source map.

## Risks
- Directory names are useful but not guaranteed to match original package ownership boundaries.
- Large files may combine multiple responsibilities due to authored design or build/recovery artifacts.

## Refactor Notes
Use existing directory groups as the first refactor boundary. Avoid inventing a new layout before mapping current imports.

## Open Questions
- Which recovered dependency files should remain documented versus ignored as vendor content.
