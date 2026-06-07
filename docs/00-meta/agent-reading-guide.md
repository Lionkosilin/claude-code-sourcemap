# Agent Reading Guide

## Purpose
Give future agents a fast and consistent way to enter the project without rereading the full source tree.

## Source Facts
- The highest-signal handoff file is `docs/06-agent-handoff/current-state.md`.
- Core entrypoints are `restored-src/src/entrypoints/cli.tsx` and `restored-src/src/main.tsx`.
- Core registries are `restored-src/src/commands.ts` and `restored-src/src/tools.ts`.

## Key Files
- Start with `docs/06-agent-handoff/current-state.md`.
- Then read `docs/02-architecture/high-level-architecture.md`.
- For edits, read the matching file in `docs/03-core-systems`.
- For file-level navigation, read `docs/04-file-index/source-file-inventory/README.md`.
- For refactors, read `docs/05-refactor-plans/refactor-roadmap.md` first.

## Main Interfaces
- Command shape: `restored-src/src/types/command.ts`.
- Tool context and tool types: `restored-src/src/Tool.ts`.
- Permission types: `restored-src/src/types/permissions.ts`.

## Runtime Flow
Recommended reading flow:
1. Handoff state.
2. Source map and restored layout.
3. Architecture overview.
4. Source file inventory entry for the target files.
5. Relevant core system.
6. Refactor plan and verification checklist.

## Dependencies
This guide depends on the current docs layout and the restored source paths.

## Risks
- Reading only a single subsystem can miss cross-cutting concerns in permissions, settings, plugins, and telemetry.

## Refactor Notes
When assigning another agent, give it one subsystem doc, `docs/06-agent-handoff/current-state.md`, `docs/06-agent-handoff/verification-checklist.md`, and the relevant `source-file-inventory` group.

## Open Questions
- None for reading order.
