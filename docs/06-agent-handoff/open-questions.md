# Open Questions

## Purpose
Centralize unresolved questions for future agents.

## Source Facts
- The repository does not include the original internal build configuration.
- The package metadata does not expose a normal build/test script beyond the guarded `prepare` script.
- The current workspace is not a git repository.

## Key Files
- `package/package.json`
- `README.md`
- `extract-sources.js`
- `restored-src/src/main.tsx`

## Main Interfaces
No runtime interface is defined by this file.

## Runtime Flow
No runtime flow.

## Dependencies
Answers depend on future local inspection, runtime experiments, or external provenance information.

## Risks
- Assuming original repository structure from recovered paths can mislead refactors.
- Assuming all feature-gated code is externally reachable can mislead documentation.

## Refactor Notes
Resolve these before major source movement:
- What command should validate TypeScript syntax for the restored source.
- Which runtime smoke test should validate `entrypoints/cli.tsx` and `main.tsx`.
- Which modules are generated, vendored, or authored.
- Whether command/tool ordering is cache-sensitive or user-visible.
- Which feature flags are relevant to the public npm package.

## Open Questions
- What is the intended long-term target layout for cleaned source.
- Should vendor and `node_modules` recovered sources be excluded from future docs.
- Should a generated import graph be committed under `docs`.

