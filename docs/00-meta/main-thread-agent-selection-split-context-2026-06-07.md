# Main Thread Agent Selection Split Context - 2026-06-07

## Purpose
Record the context for extracting main-thread agent lookup, agent telemetry, session persistence, and non-interactive custom-agent system-prompt fallback from `restored-src/src/main.tsx`.

## Source Facts
- The bounded block starts after `mergeCliAgents(...)` in `restored-src/src/main.tsx`.
- The block ends before initial prompt prepending in `restored-src/src/main.tsx`.
- The block reads the selected agent from `agentCli ?? getInitialSettings().agent`.
- The block searches `agentDefinitions.activeAgents` for an `agentType` match.
- Missing selected agents are reported through `logForDebugging(...)`.
- The selected main-thread agent type is written through `setMainThreadAgentType(...)` from `restored-src/src/bootstrap/state.ts`.
- The block emits `logEvent('tengu_agent_flag', ...)` when a main-thread agent definition is selected.
- The analytics payload records built-in agent names and collapses non-built-in agents to `custom`.
- The block calls `saveAgentSetting(...)` from `restored-src/src/utils/sessionStorage.ts` when a selected agent type exists.
- For non-interactive sessions, custom or plugin agents can supply `systemPrompt` when no explicit system prompt already exists.
- `mainThreadAgentDefinition` is reassigned later in `restored-src/src/main.tsx` during resume flows, so the caller must keep a mutable binding.
- `agentSetting` is read later in `restored-src/src/main.tsx` for startup analytics.

## Constraints
- Preserve selection precedence: CLI `agentCli` first, then `getInitialSettings().agent`.
- Preserve warning-only behavior for unknown selected agents.
- Preserve `setMainThreadAgentType(...)` timing before later hook/session setup.
- Preserve analytics privacy behavior for custom and plugin agent names.
- Preserve cache-only transcript persistence through `saveAgentSetting(...)`.
- Preserve non-interactive custom/plugin system-prompt fallback only when no explicit `systemPrompt` exists.
- Return the possibly updated `systemPrompt` to `restored-src/src/main.tsx`.
- Keep `mainThreadAgentDefinition` mutable in `restored-src/src/main.tsx`.
- Do not modify `package/`, `package 2/`, or sourcemap artifacts.

## Primary Goal
Move only main-thread agent selection and its immediate side effects into a focused startup helper while keeping later prompt prepending, model selection, resume handling, and session launch logic in `restored-src/src/main.tsx`.

## Risks
- Changing selection precedence could alter user-visible agent choice.
- Logging custom/plugin agent names would weaken the existing analytics privacy guard.
- Forgetting to return the updated `systemPrompt` would break non-interactive custom-agent behavior.
- Making the selected agent binding immutable in `restored-src/src/main.tsx` would break later resume restoration assignments.

## Open Questions
- Whether subsequent agent-dependent prompt/model handling should become a separate helper remains unconfirmed.
