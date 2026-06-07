# Main Teammate Custom Agent Prompt Split Context - 2026-06-07

## Purpose
Record the context for extracting tmux teammate custom-agent prompt and memory telemetry handling from `restored-src/src/main.tsx`.

## Source Facts
- The bounded block starts after initial/advisor model setup in `restored-src/src/main.tsx`.
- The block ends before `maybeActivateBrief(options)` in `restored-src/src/main.tsx`.
- The block runs only when `isAgentSwarmsEnabled()` is true and `storedTeammateOpts` has `agentId`, `agentName`, `teamName`, and `agentType`.
- The block finds the custom teammate agent by matching `agentDefinitions.activeAgents` against `storedTeammateOpts.agentType`.
- Built-in agents are intentionally skipped because their `getSystemPrompt(...)` requires a `toolUseContext`.
- Non-built-in agents call `getSystemPrompt()` with no args.
- When the selected teammate agent has `memory`, the block emits `logEvent('tengu_agent_memory_loaded', ...)`.
- The memory telemetry payload uses source `teammate`.
- When `customPrompt` exists, the block appends `# Custom Agent Instructions` to `appendSystemPrompt`.
- When the requested teammate agent is missing, the block logs through `logForDebugging(...)`.

## Constraints
- Preserve the complete teammate identity gate: `agentId`, `agentName`, `teamName`, and `agentType`.
- Preserve built-in agent skip behavior.
- Preserve memory telemetry source value `teammate`.
- Preserve ant-only `agent_type` analytics payload behavior.
- Preserve blank-line separation when appending custom agent instructions after an existing `appendSystemPrompt`.
- Do not move general teammate addendum handling from `restored-src/src/startup/teammatePrompt.ts`.
- Do not move agent memory snapshot update handling from later interactive setup.
- Do not modify `package/`, `package 2/`, or sourcemap artifacts.

## Primary Goal
Move only the tmux teammate custom-agent prompt and memory telemetry block into a focused startup helper.

## Risks
- Calling built-in agent `getSystemPrompt(...)` without `toolUseContext` would change runtime behavior.
- Moving this together with memory snapshot update handling would mix two different agent-memory flows.
- Losing the `agent_type` privacy guard would change analytics behavior.

## Open Questions
- Whether `TeammateOptions` extraction itself should move out of `restored-src/src/main.tsx` remains unconfirmed.
