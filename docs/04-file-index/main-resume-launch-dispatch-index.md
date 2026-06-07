# Main Resume Launch Dispatch Index

## Purpose
Track the moved resume launch-or-chooser dispatch that was extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/resumeLaunchDispatch.ts`.

## Source Facts
- `restored-src/src/startup/finalResumeDispatch.ts:1` imports `launchResumeDataOrChooser(...)`.
- `restored-src/src/startup/finalResumeDispatch.ts:38` calls `launchResumeDataOrChooser(...)`.
- `restored-src/src/startup/resumeLaunchDispatch.ts` imports `launchResumeChooser(...)` at line 2 and `launchRepl(...)` at line 3.
- `restored-src/src/startup/resumeLaunchDispatch.ts` imports `ProcessedResume` at line 5.

## Key Files
- `restored-src/src/main.tsx`: still owns resume branch orchestration and passes current option state to `launchFinalResumeDispatch(...)`.
- `restored-src/src/startup/finalResumeDispatch.ts`: owns final argument assembly before calling this lower-level dispatcher.
- `restored-src/src/startup/resumeLaunchDispatch.ts`: owns final resume data normalization, REPL launch, and chooser fallback.
- `restored-src/src/replLauncher.tsx`: provides `launchRepl(...)`.
- `restored-src/src/dialogLaunchers.tsx`: provides `launchResumeChooser(...)`.

## Main Interfaces
| Line | Interface | Role |
| --- | --- | --- |
| 15 | `prepareResumeLaunchData` | Converts a processed resume or teleport messages into launch data. |
| 39 | `launchResumeDataOrChooser` | Launches the REPL with resume data or opens the interactive chooser. |
| 56 | `sessionConfig` | Shared REPL/chooser props derived from launcher parameter types. |
| 75 | `resumeData` branch | Preserves proactive/brief activation and resumed REPL launch behavior. |
| 101 | `launchResumeChooser(...)` | Preserves chooser fallback with same-repo worktree discovery. |

## Runtime Flow
1. `main.tsx` completes resume, teleport, and file-download preparation.
2. `main.tsx` calls `launchFinalResumeDispatch(...)`.
3. `finalResumeDispatch.ts` calls `launchResumeDataOrChooser(...)`.
4. The helper prefers `processedResume`.
5. If no processed resume exists, the helper converts teleport `messages` into resume-like launch data.
6. If launch data exists, the helper activates proactive/brief callbacks and calls `launchRepl(...)`.
7. If launch data does not exist, the helper calls `launchResumeChooser(...)` with `getWorktreePaths(getOriginalCwd())`.

## Dependencies
- Upstream: `restored-src/src/startup/finalResumeDispatch.ts`, called by the `restored-src/src/main.tsx` default root action resume branch.
- Downstream: `launchRepl(...)`, `launchResumeChooser(...)`, `getWorktreePaths(...)`, `getOriginalCwd()`, and `ProcessedResume`.

## Risks
- Resume launch props and chooser props overlap but are not identical; keep type derivation from launcher signatures.
- Do not move earlier resume loading, teleport validation, or file download awaiting into this helper without a separate mapping pass.
- Proactive and brief activation remain callback-owned by `main.tsx` and are wrapped by `finalResumeDispatch.ts`; moving those helpers would require feature-gate review.

## Refactor Notes
- This split reduces `main.tsx` while preserving it as the root action coordinator.
- Earlier resume lookup/loading now has focused indexes; future work should target broader default root action body helpers.

## Open Questions
- Whether resume loading should be split by source type: continue, direct session ID, transcript file, ccshare, teleport, and interactive chooser.
