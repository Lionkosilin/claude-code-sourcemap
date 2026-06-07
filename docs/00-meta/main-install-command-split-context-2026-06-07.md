# Main Install Command Split Context - 2026-06-07

## Purpose
Move the `install [target]` Commander registration out of `restored-src/src/main.tsx` while preserving current CLI behavior and facade exports.

## Source Facts
- Before this split, `restored-src/src/main.tsx` called `registerDoctorCommand(program)` and `registerUpdateCommand(program)` before the inline `install [target]` command block.
- Before this split, the inline install command started at `restored-src/src/main.tsx` line 3709 in the generated index context.
- The install command registers one option: `--force`.
- The install command action dynamically imports `installHandler` from `./cli/handlers/util.js`.
- `installHandler` is exported by `restored-src/src/cli/handlers/util.tsx`.

## Constraints
- Preserve `main.tsx` exports: `main()` and `startDeferredPrefetches()`.
- Preserve the command name, optional target argument, description, `--force` option, action parameter types, and dynamic import behavior.
- Do not modify `package/`, `package 2/`, or sourcemap originals.
- Do not combine this split with ant-only command extraction.

## Expected Output
- A new `restored-src/src/startup/installCommand.ts` helper.
- `restored-src/src/main.tsx` delegates install command registration to that helper.
- A new `docs/04-file-index/install-commander-index.md` records the moved command and line anchors.
- Handoff, audit, refactor plan, and generated indexes are updated after the split.

## Risks
- Changing the dynamic import specifier may alter bundler/runtime resolution.
- Moving the command before or after ant-only gates could affect help ordering.
- The handler file is `.tsx`, while the dynamic import uses `.js`; keep the same runtime specifier.

## Open Questions
- No build or smoke-test script exists beyond manual/static verification from local package scripts.
