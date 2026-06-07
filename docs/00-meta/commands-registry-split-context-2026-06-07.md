# Commands Registry Split Context 2026-06-07

## Purpose
Record context for a compatible source split of helper logic behind `restored-src/src/commands.ts`.

## Source Facts
- `restored-src/src/commands.ts` is a central command registry and facade imported widely across the source tree.
- It exports command types, command loading helpers, remote/bridge safety helpers, lookup helpers, and description formatting.
- The safest first split is pure helper extraction: availability checks and command lookup/formatting.

## Key Files
- `restored-src/src/commands.ts`
- `restored-src/src/commands/registry/availability.ts`
- `restored-src/src/commands/registry/lookup.ts`

## Main Interfaces
Must remain compatible:
- `meetsAvailabilityRequirement`
- `findCommand`
- `hasCommand`
- `getCommand`
- `formatDescriptionWithSource`
- existing type re-exports from `commands.ts`

## Runtime Flow
No command loading behavior should change. `commands.ts` remains the public import path and re-exports extracted helpers.

## Dependencies
Availability depends on auth/provider state. Lookup and formatting depend on command types, command names, and setting source display names.

## Risks
- `commands.ts` has many feature-gated imports and dynamic loaders; this split avoids moving those.
- Command ordering and memoization must not change.

## Refactor Notes
Do not move `COMMANDS`, `INTERNAL_ONLY_COMMANDS`, remote-safe sets, or dynamic loaders in this step.

## Open Questions
- Whether command list construction should be split in a later step after stronger verification exists.

