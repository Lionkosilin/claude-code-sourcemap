# Startup And Entrypoints

## Purpose
Explain how the CLI starts and how fast paths differ from the full runtime path.

## Source Facts
- `restored-src/src/entrypoints/cli.tsx` sets `COREPACK_ENABLE_AUTO_PIN` and handles fast paths before importing the full CLI.
- `restored-src/src/entrypoints/cli.tsx` handles fast paths such as `--version`, `--claude-in-chrome-mcp`, `--chrome-native-host`, bridge/remote-control, daemon, background sessions, templates, and runner modes.
- `restored-src/src/main.tsx` has `export async function main()`.
- `restored-src/src/main.tsx` defines `initializeEntrypoint` and an internal `run`.
- `restored-src/src/startup/deferredPrefetches.ts` implements `startDeferredPrefetches`, which remains re-exported from `main.tsx`.
- `restored-src/src/startup/migrations.ts` implements `runMigrations`, including the current migration version constant.

## Key Files
- `restored-src/src/entrypoints/cli.tsx`: minimal bootstrap.
- `restored-src/src/main.tsx`: full CLI startup.
- `restored-src/src/startup/deferredPrefetches.ts`: deferred background startup prefetches.
- `restored-src/src/startup/migrations.ts`: startup migration orchestration.
- `restored-src/src/entrypoints/init.ts`: initialization helpers imported by `main.tsx`.
- `restored-src/src/bootstrap/state.ts`: session/global startup state.

## Main Interfaces
- `main()` exported from `restored-src/src/main.tsx`.
- `startDeferredPrefetches()` re-exported from `restored-src/src/main.tsx` and implemented in `restored-src/src/startup/deferredPrefetches.ts`.
- `runMigrations()` implemented in `restored-src/src/startup/migrations.ts` and called from `restored-src/src/main.tsx`.

## Runtime Flow
The bootstrap entrypoint evaluates minimal environment changes and special CLI arguments. If no fast path matches, it imports the full CLI. The full startup path initializes settings and policy state, applies migrations, loads commands/tools, prepares session state, and dispatches into interactive or non-interactive execution.

## Dependencies
Startup depends on `bun:bundle` feature flags, settings, auth, managed settings, policy limits, plugins, skills, MCP, model selection, and terminal rendering.

## Risks
- Moving imports can change startup cost or side-effect order.
- Some modules intentionally use dynamic import or `require` to avoid circular dependencies or preserve dead-code elimination.

## Refactor Notes
The first compatible startup splits are complete: deferred prefetch implementation lives under `restored-src/src/startup/deferredPrefetches.ts`, and migration orchestration lives under `restored-src/src/startup/migrations.ts`. Future startup splits should continue keeping import timing explicit.

## Open Questions
- Which fast paths are present only in internal builds depends on build-time feature flags.
