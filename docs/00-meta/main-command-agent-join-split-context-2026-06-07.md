# Main Command Agent Join Split Context - 2026-06-07

## Purpose
Record the context for extracting command and agent-definition promise joining from `restored-src/src/main.tsx`.

## Source Facts
- The bounded block starts after model and fallback-model option normalization in `restored-src/src/main.tsx`.
- The block ends before CLI `--agents` JSON parsing.
- The block chooses `currentCwd` from `preSetupCwd` unless `worktreeEnabled` is true, in which case it calls `getCwd()`.
- The block logs command/agent loading start and duration with `logForDebugging(...)`.
- The block joins `commandsPromise` and `agentDefsPromise` if they were started by `prepareSetupBootstrap(...)`.
- If either promise is null because worktree setup changed cwd, the block starts `getCommands(currentCwd)` or `getAgentDefinitionsWithOverrides(currentCwd)` fresh.
- The block emits `profileCheckpoint('action_commands_loaded')`.

## Constraints
- Preserve the cwd choice so worktree mode uses the post-setup cwd.
- Preserve the prestarted promise join behavior from setup/bootstrap.
- Preserve fallback fresh loading when worktree mode prevents preloading.
- Preserve timing log and startup profiler checkpoint.
- Do not move CLI agent JSON parsing or agent-definition merging in this split.
- Do not modify `package/`, `package 2/`, or sourcemap artifacts.

## Primary Goal
Move only command/agent promise joining and timing into a focused startup helper.

## Risks
- Starting fresh command/agent loads when prestarted promises exist would lose the setup overlap optimization.
- Reusing `preSetupCwd` in worktree mode would load commands/agents from the wrong directory.
- Moving CLI-agent merge into this helper would broaden the split into agent selection behavior.

## Open Questions
- Whether CLI agent JSON parsing and agent-definition merge should become the next bounded helper remains unconfirmed.
