# Main CLI Agent Merge Split Context - 2026-06-07

## Purpose
Record the context for extracting CLI `--agents` JSON parsing and agent-definition merging from `restored-src/src/main.tsx`.

## Source Facts
- The bounded block starts after `joinCommandsAndAgents(...)` in `restored-src/src/main.tsx`.
- The block ends before main-thread agent lookup from `agentCli` or settings.
- The block initializes CLI agents from `agentDefinitionsResult.activeAgents` type shape.
- When `agentsJson` is present, the block parses it with `safeParseJSON(...)` from `restored-src/src/utils/json.ts`.
- If parsing returns a value, the block calls `parseAgentsFromJson(parsedAgents, 'flagSettings')` from `restored-src/src/tools/AgentTool/loadAgentsDir.ts`.
- The block catches parsing errors and calls `logError(error)` from `restored-src/src/utils/log.ts`.
- The block appends CLI agents to `agentDefinitionsResult.allAgents` and recomputes `activeAgents` with `getActiveAgentsFromList(...)`.

## Constraints
- Preserve silent no-op behavior when `agentsJson` is absent or JSON parsing returns null.
- Preserve catch-and-log behavior around CLI JSON parsing.
- Preserve `flagSettings` as the source for CLI agents.
- Preserve merge order: existing agents first, CLI agents last.
- Do not move main-thread agent lookup, analytics, persistence, or system-prompt selection in this split.
- Do not modify `package/`, `package 2/`, or sourcemap artifacts.

## Primary Goal
Move only CLI agent JSON parsing and agent-definition merge into a focused startup helper.

## Risks
- Changing merge order could change which duplicate agent definition wins in `getActiveAgentsFromList(...)`.
- Swallowing or rethrowing parse errors differently could change diagnostics.
- Moving main-thread agent selection into this helper would broaden the split beyond parsing and merge behavior.

## Open Questions
- Whether main-thread agent lookup and logging should become the next bounded helper remains unconfirmed.
