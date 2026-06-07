# Main Interactive Settings Validation Split Technical Checklist - 2026-06-07

## Task
Extract the interactive invalid-settings dialog handling from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm `launchInvalidSettingsDialog(...)` is exported by `restored-src/src/dialogLaunchers.tsx`.
- ✅ Confirm `getSettingsWithErrors()` is exported by `restored-src/src/utils/settings/settings.ts`.
- ✅ Confirm `gracefulShutdownSync(...)` is used as the dialog exit callback.
- ✅ Create a new startup helper for interactive settings validation.
- ✅ Replace the inline settings validation block in `restored-src/src/main.tsx`.
- ✅ Remove now-unused direct imports from `restored-src/src/main.tsx`.
- ✅ Add focused file index for the new helper.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Update handoff, audit, and refactor docs with the new split.
- ✅ Verify generated line anchors, focused indexes, docs paths, placeholder scan, source references, and package artifact equality.

## Source Facts
- The source block runs only when `!isNonInteractiveSession`.
- The source block filters `getSettingsWithErrors().errors` to exclude entries with `mcpErrorMetadata`.
- The source block launches `launchInvalidSettingsDialog(...)` only when filtered errors exist.
- The dialog `onExit` callback calls `gracefulShutdownSync(1)`.

## Implementation Notes
- Export `showInteractiveSettingsValidationDialog(...)` from `restored-src/src/startup/interactiveSettingsValidation.ts`.
- Type `root` from `Root` in `ink`.
- Keep `isNonInteractiveSession` as a boolean input rather than reading bootstrap state inside the helper.
- Keep the helper return type `Promise<void>`.

## Verification Evidence
- ✅ `restored-src/src/startup/interactiveSettingsValidation.ts` exports `showInteractiveSettingsValidationDialog(...)`.
- ✅ `restored-src/src/main.tsx` imports `showInteractiveSettingsValidationDialog(...)` and no longer imports `launchInvalidSettingsDialog(...)` or `getSettingsWithErrors()` directly.
- ✅ `docs/04-file-index/main-interactive-settings-validation-index.md` records the new helper and call-site line references.
- ✅ Regenerated source-function index: 1954 source files, 12595 top-level declarations.
- ✅ Regenerated source-feature-line index: 1954 source files, 18158 feature anchors.
- ✅ Regenerated source-file inventory: 1954 source files, 11847 important-anchor rows, 514242 total source lines.
- ✅ Regenerated `docs/04-file-index/main-commander-index.md`; `main.tsx` still retains 1 root action handler and no direct command/option registrations in that generated index.
- ✅ Generated line-anchor validation checked 42600 rows with 0 errors.
- ✅ Focused file-index validation checked 59 index files, 269 path refs, and 657 line refs with 0 errors.
- ✅ Documentation path validation checked 263 Markdown files and 5347 source/doc/package refs with glob-aware matching and 0 errors.
- ✅ Placeholder-marker scan for current split and handoff docs returned no matches.
- ✅ Source-reference scan confirmed `showInteractiveSettingsValidationDialog(...)` is imported and called from `restored-src/src/main.tsx`; invalid-settings dialog, settings error loading, MCP-error filtering, and exit shutdown callback now live in `restored-src/src/startup/interactiveSettingsValidation.ts`.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` still match `package 2/`.
- ❌ Runtime build/typecheck remains unavailable: only `package/package.json` and `package 2/package.json` exist, both expose only the guarded `prepare` script, and no root/restored `tsconfig.json` or package manifest is present.
