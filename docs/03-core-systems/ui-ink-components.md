# UI Ink Components

## Purpose
Document the terminal UI stack built around React and Ink-style components.

## Source Facts
- `restored-src/src/replLauncher.tsx` exports `launchRepl`.
- `restored-src/src/interactiveHelpers.tsx` exports `renderAndRun`.
- `restored-src/src/components/App.tsx` exports `App`.
- `restored-src/src/screens/REPL.tsx` exports `REPL`.
- `restored-src/src/screens/REPL.tsx` imports `PromptInput`, `useCanUseTool`, and many UI/session helpers.
- `restored-src/src/ink` contains terminal rendering internals.

## Key Files
- `restored-src/src/replLauncher.tsx`: wraps `REPL` in `App`.
- `restored-src/src/interactiveHelpers.tsx`: render helpers and setup screens.
- `restored-src/src/components/App.tsx`: top-level app wrapper.
- `restored-src/src/screens/REPL.tsx`: main interactive screen.
- `restored-src/src/components/PromptInput/PromptInput.tsx`: prompt input UI.

## Main Interfaces
- `launchRepl(root, appProps, replProps, renderAndRun)`.
- `renderAndRun(root, element)`.
- `App`.
- `REPL`.

## Runtime Flow
The full CLI startup builds app and REPL props, then calls `launchRepl`. `launchRepl` dynamically imports `REPL`, wraps it in `App`, and renders through `renderAndRun`. The REPL owns prompt input, message display, permission overlays, local JSX commands, query submission, bridge integration, and session UI state.

## Dependencies
UI depends on terminal rendering, React state, command registry, tool registry, permissions, app state, settings, model state, notifications, and session history.

## Risks
- `REPL.tsx` is very large and contains both UI and orchestration logic.
- UI state and query state are interdependent.
- Performance comments in `REPL.tsx` indicate render churn and memory retention have been actively managed.

## Refactor Notes
Extract UI-only components separately from query/session orchestration. Avoid moving callbacks that intentionally reduce render scope without measuring impact.

## Open Questions
- The custom `ink` implementation needs a separate focused analysis before renderer-level refactors.

