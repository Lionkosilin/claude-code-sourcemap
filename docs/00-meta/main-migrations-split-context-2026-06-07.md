# Main Migrations Split Context 2026-06-07

## Purpose
Record context for extracting startup migration orchestration from `restored-src/src/main.tsx`.

## Source Facts
- `runMigrations` is private to `main.tsx`.
- `runMigrations` is called during startup before full command parsing continues.
- Migration imports in `main.tsx` are used only by `runMigrations`.

## Key Files
- `restored-src/src/main.tsx`
- `restored-src/src/startup/migrations.ts`
- `restored-src/src/migrations/*`

## Main Interfaces
No public runtime exports change.

## Runtime Flow
`main.tsx` should continue calling `runMigrations()` at the same startup point, but the implementation should live in `startup/migrations.ts`.

## Dependencies
Migration orchestration depends on global config, build-time feature flags, migration modules, and changelog migration utilities.

## Risks
- Migration order is behaviorally significant and must be preserved.
- Migration version must stay synchronized with the extracted implementation.

## Refactor Notes
Do not change migration order or version in this split.

## Open Questions
- Whether future model-string migrations should be documented in a dedicated migration guide.

