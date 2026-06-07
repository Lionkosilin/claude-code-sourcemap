# Main Resume Launch Dispatch Split Context - 2026-06-07

## Current State
- `restored-src/src/main.tsx` still owns the large default root action body.
- The resume branch already loads or processes resume data before line 2350.
- Lines 2350-2388 currently normalize processed resume or teleport messages, launch the REPL when resume data exists, or launch the interactive resume chooser when no concrete resume data exists.
- `restored-src/src/replLauncher.tsx` exports `launchRepl(...)`.
- `restored-src/src/dialogLaunchers.tsx` exports `launchResumeChooser(...)`.
- `restored-src/src/utils/sessionRestore.ts` exports `ProcessedResume`.

## Constraints
- Do not modify `package/`, `package 2/`, or sourcemap package artifacts.
- Preserve existing `main.tsx` runtime behavior and order.
- Keep earlier resume loading, teleport handling, and error paths in `main.tsx`.
- Do not split SSH launch until the missing `./ssh/createSSHSession.js` source/signature gap is resolved.
- Use real restored source paths and verified imports only.

## Primary Goal
Move the final resume launch-or-chooser dispatch out of `restored-src/src/main.tsx` into a focused startup helper while keeping the previous call semantics intact.

## Source Facts
- `launchRepl(root, appProps, replProps, renderAndRun)` is defined in `restored-src/src/replLauncher.tsx`.
- `launchResumeChooser(root, appProps, worktreePathsPromise, resumeProps)` is defined in `restored-src/src/dialogLaunchers.tsx`.
- `ProcessedResume` includes `messages`, optional file snapshots, optional content replacements, optional agent display metadata, optional restored agent definition, and `initialState`.
- The teleport fallback in `main.tsx` converts raw message arrays into a resume-like launch object before launching the REPL.

## Inference
- A helper can own the final dispatch without owning the earlier resume loading or remote/teleport decision tree.
- Passing activation callbacks keeps `maybeActivateProactive(options)` and `maybeActivateBrief(options)` local to `main.tsx`.

## Risks
- Resume chooser props and REPL props overlap but are not identical.
- Moving too much of the resume branch would pull in many ant-only and teleport-specific dependencies.
- The restored source tree lacks some type-only import targets, so the helper should derive types from existing callable signatures where possible.
