# Main Agent Memory Snapshot Index

## Purpose
Index the pending custom-agent memory snapshot update helper extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/agentMemorySnapshotUpdate.ts`.

## Source Facts
- `restored-src/src/main.tsx` imports `processPendingAgentMemorySnapshotUpdate(...)` at line 192.
- `restored-src/src/main.tsx` calls `processPendingAgentMemorySnapshotUpdate(...)` at line 1220 after remote-control entitlement handling and before onboarding `/login` skip handling.
- `restored-src/src/startup/agentMemorySnapshotUpdate.ts` imports `feature` from `bun:bundle`.
- `restored-src/src/startup/agentMemorySnapshotUpdate.ts` imports `launchSnapshotUpdateDialog` from `restored-src/src/dialogLaunchers.tsx`.
- `restored-src/src/startup/agentMemorySnapshotUpdate.ts` imports `Root` from `restored-src/src/ink.ts`.
- `restored-src/src/startup/agentMemorySnapshotUpdate.ts` imports `AgentDefinition` and `isCustomAgent` from `restored-src/src/tools/AgentTool/loadAgentsDir.ts`.
- The helper dynamically imports the module specifier `../components/agents/SnapshotUpdateDialog.js`; that recovered source file is absent from `restored-src/src`, matching the pre-existing recovered call sites.

## Function Index
| Line | Function | Purpose |
| ---: | --- | --- |
| 9 | `processPendingAgentMemorySnapshotUpdate` | Runs the pending custom-agent memory snapshot update dialog, prepends the merge prompt when requested, clears the pending snapshot flag, and returns the updated input prompt. |

## Behavior Index
| Line | Behavior | Runtime effect |
| ---: | --- | --- |
| 18 | feature/custom-agent gate | Returns the existing prompt unless the snapshot feature is enabled and the main-thread agent is a custom agent with memory and a pending snapshot update. |
| 28 | agent alias | Keeps the narrowed custom-agent definition for dialog and side-effect handling. |
| 29 | stable agent type | Captures `agentType` before awaiting UI work. |
| 30 | stable memory scope | Captures `memory` before awaiting UI work. |
| 31 | stable snapshot timestamp | Captures the pending snapshot timestamp before launching the dialog. |
| 32 | snapshot dialog | Calls `launchSnapshotUpdateDialog(...)` with agent type, memory scope, and snapshot timestamp. |
| 39 | merge branch | Only builds a merge prompt when the user selects `merge`. |
| 40 | merge prompt import | Dynamically imports `buildMergePrompt` through the recovered bundled module specifier. |
| 43 | merge prompt build | Builds the agent-memory merge prompt from captured agent type and memory scope. |
| 44 | prompt prepend | Prepends the merge prompt to existing `inputPrompt` or uses it as the full prompt. |
| 47 | pending flag clear | Clears `agentDef.pendingSnapshotUpdate` after dialog handling. |
| 48 | return prompt | Returns the original or merged prompt to `restored-src/src/main.tsx`. |

## Refactor Notes
- Keep this helper inside the interactive setup-screen branch; it needs an Ink root.
- Keep `launchSnapshotUpdateDialog(...)` in `restored-src/src/dialogLaunchers.tsx`; it already centralizes one-off dialog wiring.
- Do not treat the missing recovered SnapshotUpdateDialog source file as a new interface; the only verified public behavior here is through existing source call sites.

## Open Questions
- Whether the missing SnapshotUpdateDialog recovered source can be restored from `package/cli.js.map` has not been confirmed.
