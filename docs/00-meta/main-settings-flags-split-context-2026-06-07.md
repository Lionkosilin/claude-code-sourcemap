# Main Settings Flags Split Context - 2026-06-07

## Current State
`restored-src/src/main.tsx` remains the main startup facade after several bounded startup extractions. It still defines `loadSettingsFromFlag`, `loadSettingSourcesFromFlag`, and `eagerLoadSettings` inline near the top of the file.

## Constraints
- Preserve `main()` and `startDeferredPrefetches()` exports from `restored-src/src/main.tsx`.
- Preserve the timing of `eagerLoadSettings()` inside `main()` before `run()`.
- Preserve `profileCheckpoint('eagerLoadSettings_start')` and `profileCheckpoint('eagerLoadSettings_end')`.
- Do not change settings flag names, error text, temp-file behavior, cache reset behavior, or process exit behavior.
- Use real source paths only.

## Primary Goal
Move settings flag parsing and eager settings loading from `restored-src/src/main.tsx` into `restored-src/src/startup/settingsFlags.ts`, keeping `main.tsx` as the startup facade.

## Source Facts
- `restored-src/src/main.tsx` defines `loadSettingsFromFlag(settingsFile)`.
- `restored-src/src/main.tsx` defines `loadSettingSourcesFromFlag(settingSourcesArg)`.
- `restored-src/src/main.tsx` defines `eagerLoadSettings()`.
- `restored-src/src/main.tsx` calls `eagerLoadSettings()` before `run()`.

## Inferred Conclusions
- The settings flag helper group can move because it has no top-level side effects and is invoked from one existing call site.
- Keeping this code in `startup/settingsFlags.ts` follows the local startup module pattern.

## Open Questions
- Whether there are product tests for `--settings` JSON-string temp-file behavior is unknown in this restored source tree.
