# Main Auth Commands Split Technical Checklist - 2026-06-07

## Task
Move the contiguous `claude auth` Commander registration group out of `restored-src/src/main.tsx` while preserving command behavior.

## Checklist
- ✅ Confirmed the source block starts at `const auth = program.command('auth')` in `restored-src/src/main.tsx`.
- ✅ Confirmed the source block ends after `auth.command('logout')`.
- ✅ Confirmed direct dependencies: `createSortedHelpConfig` and dynamic auth handler imports.
- ✅ Create a new startup helper for auth command registration.
- ✅ Replace the inline auth command block in `restored-src/src/main.tsx` with a helper call.
- ✅ Verify helper imports and moved dynamic import paths.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Verify `restored-src/src/main.tsx` export parity against `package/cli.js.map`.
- ✅ Verify generated line anchors and docs paths.
- ✅ Update handoff, audit, and refactor docs with the new split.

## Source Facts
- `authLogin` is exported by `restored-src/src/cli/handlers/auth.ts`.
- `authStatus` is exported by `restored-src/src/cli/handlers/auth.ts`.
- `authLogout` is exported by `restored-src/src/cli/handlers/auth.ts`.
- The command options are `--email`, `--sso`, `--console`, `--claudeai`, `--json`, and `--text`.

## Implementation Notes
- The helper accepts the root Commander program and registers the `auth` command family.
- Dynamic imports use `../cli/handlers/auth.js` from the new `startup` directory and resolve to `restored-src/src/cli/handlers/auth.ts` in the restored source tree.
- Later plugin/marketplace command-family registration remains in `main.tsx` for a separate bounded split.
- Preserve option destructuring names, especially `console: useConsole`.

## Verification Evidence
- ✅ Helper extraction complete: `restored-src/src/startup/authCommands.ts` has 43 lines.
- ✅ `restored-src/src/main.tsx` currently has about 3064 lines after later compatible splits.
- ✅ Generated indexes now cover 1935 `.ts` and `.tsx` source files.
- ✅ Source-function index: 12570 rows.
- ✅ Source-feature-line index: 18128 rows.
- ✅ Source-file inventory: 11815 rows.
- ✅ Main Commander index: 40 command registrations, 108 option registrations, 36 action handlers in `restored-src/src/main.tsx`.
- ✅ Auth Commander index: `docs/04-file-index/auth-commander-index.md` lists moved auth commands and options.
- ✅ Export parity against `package/cli.js.map`: `restored-src/src/main.tsx` keeps 2 exports and `restored-src/src/commands.ts` keeps 26 exports, with no missing or added names.
- ✅ Generated line-anchor validation completed with 0 errors across 42351 rows.
- ✅ Focused Commander indexes validated with 0 line errors: `docs/04-file-index/main-commander-index.md`, `docs/04-file-index/conditional-root-options-index.md`, `docs/04-file-index/mcp-commander-index.md`, and `docs/04-file-index/auth-commander-index.md`.
