# Main Setup Bootstrap Split Context - 2026-06-07

## Purpose
Record the context for extracting root action setup/bootstrap orchestration from `restored-src/src/main.tsx`.

## Source Facts
- The bounded block starts after structured output handling in `restored-src/src/main.tsx`.
- The block checkpoints `action_before_setup` before dynamically importing `restored-src/src/setup.ts`.
- The block keeps `setup()` as a dynamic import from `./setup.js`.
- The block computes `messagingSocketPath` only when `feature('UDS_INBOX')` is enabled.
- The block captures `preSetupCwd = getCwd()`.
- The block initializes built-in plugins and bundled skills before kicking `getCommands(...)`.
- The block starts `setup(...)`, optional `getCommands(preSetupCwd)`, and optional `getAgentDefinitionsWithOverrides(preSetupCwd)` in parallel when worktree mode allows it.
- The block attaches catch handlers to the optional commands and agent-definition promises before awaiting setup.
- The block logs setup duration and checkpoints `action_after_setup`.
- `preSetupCwd`, `commandsPromise`, and `agentDefsPromise` are used later in `restored-src/src/main.tsx`.

## Constraints
- Preserve `setup()` dynamic import behavior.
- Preserve setup-before-dependent-code ordering.
- Preserve pre-setup command/agent preloading only when `worktreeEnabled` is false.
- Preserve plugin/skill initialization before `getCommands(...)`.
- Preserve transient rejection suppression on the optional promises.
- Do not move replay-user-message handling, non-interactive prefetch helper, or command/agent join logic.
- Do not change `package/`, `package 2/`, or sourcemap artifacts.

## Primary Goal
Move only setup/bootstrap orchestration into a focused startup helper that returns the pre-setup cwd and optional preloaded promises.

## Risks
- Moving `getCommands(...)` before bundled plugin/skill initialization can memoize an incomplete command list.
- Starting commands/agents preload when `worktreeEnabled` is true can use the wrong cwd because setup may chdir.
- Awaiting commands/agents before setup would remove the intended parallelism.

## Open Questions
- Whether replay-user-message handling should become the next bounded helper remains unconfirmed.
- Whether later command/agent join and CLI-agent merge should become a separate helper remains unconfirmed.
