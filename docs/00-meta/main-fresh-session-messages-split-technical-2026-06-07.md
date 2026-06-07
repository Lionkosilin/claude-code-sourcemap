# Main Fresh Session Messages Split Technical Checklist - 2026-06-07

## Task
Extract fresh-session deep-link warning and initial-message assembly from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm `buildDeepLinkBanner(...)` source and signature.
- ✅ Confirm `createSystemMessage(...)` return can be used as the helper's message type.
- ✅ Confirm `buildDeepLinkBanner(...)` is only used by this block in `restored-src/src/main.tsx`.
- ✅ Add a focused startup helper for fresh-session initial message preparation.
- ✅ Replace inline deep-link banner and `initialMessages` assembly in `restored-src/src/main.tsx`.
- ✅ Remove now-local-only imports from `restored-src/src/main.tsx`.
- ✅ Add focused file index for the new helper.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Update handoff, audit, and refactor docs with the new split.
- ✅ Verify generated line anchors, focused indexes, docs paths, placeholder-marker scan, source references, and package artifact equality.

## Source Facts
- `buildDeepLinkBanner(info)` accepts `cwd`, optional `prefillLength`, optional `repo`, and optional `lastFetch`.
- `createSystemMessage(content, level, ...)` returns a system informational message.
- The fresh-session branch returns `undefined` when there is no deep-link banner and no hook messages.

## Implementation Notes
- Avoid importing missing `types/message.js`; derive the local message type from `ReturnType<typeof createSystemMessage>`.
- Keep telemetry inside the helper because it belongs to deep-link message preparation.
- Keep message preparation separate from REPL launch and `pendingHookMessages`; those are now owned by `restored-src/src/startup/freshSessionLaunch.ts`.

## Verification Evidence
- ✅ `restored-src/src/startup/freshSessionMessages.ts` derives `InitialMessage` from `ReturnType<typeof createSystemMessage>` at line 7.
- ✅ `restored-src/src/startup/freshSessionMessages.ts` exports `prepareFreshSessionInitialMessages(...)` at line 9.
- ✅ `restored-src/src/startup/freshSessionMessages.ts` preserves `feature('LODESTONE')` gating at line 29.
- ✅ `restored-src/src/startup/freshSessionMessages.ts` preserves `tengu_deep_link_opened` telemetry at line 31.
- ✅ `restored-src/src/startup/freshSessionMessages.ts` preserves banner-first/hook-only/undefined return behavior at lines 55-60.
- ✅ `restored-src/src/startup/freshSessionLaunch.ts` now imports and calls `prepareFreshSessionInitialMessages(...)` as part of the later fresh-session launch split.
- ✅ Generated source indexes were later regenerated for 1973 `.ts` and `.tsx` files after the fresh-session launch split.
- ✅ Source inventory total lines: 515283.
- ✅ Source function index top-level declarations: 12652.
- ✅ Source feature line index anchors: 21027.
- ✅ Source inventory important anchors: 12910.
- ✅ Generated index validation later passed for 5919 file sections and 53299 anchors across 3 generated index trees after the fresh-session launch split.
- ✅ Focused index validation later passed for 79 index files, 1047 source path refs, and 209 line refs after the fresh-session launch split.
- ✅ Docs path validation later passed for 327 Markdown files and 8955 repository path refs after the fresh-session launch split.
- ✅ Focused placeholder-marker scan found no unresolved placeholder markers in the current split, focused index, handoff, audit, or main split plan docs.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` remain identical to their `package 2` counterparts.
- ❓ Runtime build/typecheck was not run because this workspace only exposes package manifests under `package/` and `package 2/`, with no root `package.json` or `tsconfig.json`.
- ❓ `git status --short` could not run because this directory is not a git repository.
