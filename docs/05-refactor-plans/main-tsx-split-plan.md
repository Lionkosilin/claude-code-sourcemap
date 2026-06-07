# Main TSX Split Plan

## Purpose
Plan a low-risk split of `restored-src/src/main.tsx`.

## Source Facts
- `restored-src/src/main.tsx` has 2139 lines after the documented startup, root action, headless, launch-mode, continue-conversation launch, fresh-session launch, fresh-session message, resume launch dispatch, remote session launch, assistant viewer launch, teleport resume, resume input preparation, resume source loading, resume file download wait, final resume dispatch, thinking runtime, plugin startup bookkeeping, and subcommand registration splits.
- It exports `main()` and `startDeferredPrefetches()`.
- It defines startup helpers including `initializeEntrypoint` and internal `run`.
- It imports many subsystems directly.

## Key Files
- `restored-src/src/main.tsx`: current compatibility surface.
- `restored-src/src/startup/deferredPrefetches.ts`: extracted deferred prefetch implementation.
- `restored-src/src/startup/migrations.ts`: extracted startup migration orchestration.
- `restored-src/src/startup/settingsFlags.ts`: extracted settings flag parsing and eager settings load.
- `restored-src/src/startup/telemetry.ts`: extracted startup telemetry helpers.
- `restored-src/src/startup/commanderHelp.ts`: extracted sorted Commander help configuration.
- `restored-src/src/startup/rootOptions.ts`: extracted root `claude` base option registration.
- `restored-src/src/startup/rootActionPreflight.ts`: extracted first root action prompt/bare preflight.
- `restored-src/src/startup/sessionIdValidation.ts`: extracted root action `--session-id` compatibility, UUID, SDK URL bypass, and local reuse validation.
- `restored-src/src/startup/fileResourceDownloads.ts`: extracted root action file resource download setup.
- `restored-src/src/startup/promptOptions.ts`: extracted fallback-model validation and root prompt option file loading.
- `restored-src/src/startup/teammatePrompt.ts`: extracted root teammate prompt addendum composition.
- `restored-src/src/startup/permissionModePreparation.ts`: extracted root permission mode preparation and auto-mode CLI intent tracking.
- `restored-src/src/startup/dynamicMcpConfigPreparation.ts`: extracted initial `--mcp-config` parsing, reserved-name checks, and policy filtering.
- `restored-src/src/startup/claudeInChromeSetup.ts`: extracted Claude in Chrome setup, MCP config merging, allowed-tool mutation, and prompt updates.
- `restored-src/src/startup/enterpriseMcpValidation.ts`: extracted enterprise MCP compatibility validation.
- `restored-src/src/startup/chicagoMcpSetup.ts`: extracted Chicago/Computer Use MCP setup.
- `restored-src/src/startup/channelFlags.ts`: extracted channel flag parsing, allowed-channel state update, and channel telemetry.
- `restored-src/src/startup/sdkSendUserMessageOptIn.ts`: extracted SDK `--tools` SendUserMessage opt-in handling.
- `restored-src/src/startup/toolPermissionContextPreparation.ts`: extracted tool permission context initialization, immediate safety filtering, warnings, and min-version assertion.
- `restored-src/src/startup/mcpConfigPromises.ts`: extracted Claude.ai and local MCP config promise setup with timing getter.
- `restored-src/src/startup/mcpConfigAssembly.ts`: extracted awaited MCP config resolution, dynamic override merging, SDK/regular partitioning, and loaded checkpointing.
- `restored-src/src/startup/mcpResourcePrefetch.ts`: extracted non-blocking interactive MCP resource prefetch promise assembly and tool/command deduplication.
- `restored-src/src/startup/interactiveSessionStartHooks.ts`: extracted interactive startup `SessionStart` hook promise setup and skip conditions.
- `restored-src/src/startup/continueConversationLaunch.ts`: extracted `--continue` cache clearing, recent conversation loading, resumed conversation processing, activation, telemetry, and REPL launch.
- `restored-src/src/startup/directConnectLaunch.ts`: extracted interactive direct-connect session creation and REPL launch.
- `restored-src/src/startup/freshSessionLaunch.ts`: extracted final fresh-session fallback pending hook handling, activation, mode persistence, initial-message preparation, and REPL launch.
- `restored-src/src/startup/freshSessionMessages.ts`: extracted fresh-session deep-link warning and initial-message assembly.
- `restored-src/src/startup/resumeLaunchDispatch.ts`: extracted resume data normalization, resumed REPL launch, and chooser fallback dispatch.
- `restored-src/src/startup/remoteSessionLaunch.ts`: extracted `--remote` session creation, non-TUI output, remote TUI setup, command filtering, and REPL launch.
- `restored-src/src/startup/assistantViewerLaunch.ts`: extracted assistant viewer discovery, install/chooser flow, auth refresh, remote viewer config, and REPL launch.
- `restored-src/src/startup/teleportResume.ts`: extracted interactive and direct `--teleport` resume handling.
- `restored-src/src/startup/resumeInputPreparation.ts`: extracted ordinary resume cache clearing, UUID validation, `--from-pr` normalization, and exact custom-title lookup.
- `restored-src/src/startup/resumeSourceLoading.ts`: extracted ordinary ccshare, transcript-file, and direct session-id resume source loading.
- `restored-src/src/startup/resumeFileDownloads.ts`: extracted resume-branch file download waiting, partial-failure warning, and rejected-promise fatal exit.
- `restored-src/src/startup/finalResumeDispatch.ts`: extracted final resume launch/chooser argument assembly.
- `restored-src/src/startup/thinkingRuntime.ts`: extracted thinking option and environment resolution.
- `restored-src/src/startup/pluginStartupBookkeeping.ts`: extracted plugin version sync, orphan cleanup, and glob exclusion cache warmup.
- `restored-src/src/startup/inputOutputValidation.ts`: extracted input/output option validation before prompt reading.
- `restored-src/src/startup/promptToolLoading.ts`: extracted prompt reading, proactive activation before tool loading, initial `getTools(...)`, and coordinator-mode tool filtering.
- `restored-src/src/startup/structuredOutput.ts`: extracted structured output JSON schema parsing, SyntheticOutputTool insertion, and related telemetry.
- `restored-src/src/startup/setupBootstrap.ts`: extracted setup dynamic import, bundled plugin/skill initialization, setup execution, and commands/agent preloading.
- `restored-src/src/startup/replayUserMessages.ts`: extracted effective replay-user-message setup for explicit replay flag and explicit UDS inbox socket paths.
- `restored-src/src/startup/nonInteractivePrefetch.ts`: extracted non-interactive environment, context, and model-string prefetch startup work.
- `restored-src/src/startup/commandAgentJoin.ts`: extracted command and agent-definition promise joining, timing, and cwd choice.
- `restored-src/src/startup/cliAgentMerge.ts`: extracted CLI `--agents` JSON parsing and agent-definition merge.
- `restored-src/src/startup/mainThreadAgentSelection.ts`: extracted main-thread agent lookup, bootstrap state update, agent telemetry, transcript persistence, and non-interactive custom/plugin system-prompt fallback.
- `restored-src/src/startup/mainThreadAgentPromptModel.ts`: extracted selected-agent initial prompt prepending and agent model fallback.
- `restored-src/src/startup/teammateCustomAgentPrompt.ts`: extracted tmux teammate custom/plugin agent prompt appending and memory telemetry.
- `restored-src/src/startup/agentMemorySnapshotUpdate.ts`: extracted pending custom-agent memory snapshot update dialog, merge prompt prepending, and pending-flag clearing.
- `restored-src/src/startup/postOnboardingAuthRefresh.ts`: extracted post-onboarding `/login` prompt clearing, auth-dependent refreshes, and trusted-device refresh.
- `restored-src/src/startup/gracefulShutdownGuard.ts`: extracted graceful-shutdown early-return guard for trust-sensitive startup.
- `restored-src/src/startup/startupBackgroundPrefetches.ts`: extracted post-trust startup quota, bootstrap, passes, fast-mode, and example-command prefetch orchestration.
- `restored-src/src/startup/forceLoginOrgValidation.ts`: extracted interactive force-login organization validation and Ink error rendering.
- `restored-src/src/startup/interactiveSettingsValidation.ts`: extracted interactive invalid-settings dialog handling and MCP settings-error filtering.
- `restored-src/src/startup/nonInteractiveForceLoginOrgValidation.ts`: extracted non-interactive force-login organization validation, stderr message, and process exit.
- `restored-src/src/startup/headlessSessionStartHooks.ts`: extracted headless `SessionStart` hook pre-kick and rejection-suppression logic.
- `restored-src/src/startup/headlessCommandStore.ts`: extracted headless command filtering, initial state construction, and app-state store creation.
- `restored-src/src/startup/headlessLaunchSequence.ts`: extracted post-store headless permission checks, global state setup, MCP connection, print runtime preparation, run options construction, and run invocation.
- `restored-src/src/startup/headlessCommands.ts`: extracted headless command filtering.
- `restored-src/src/startup/headlessInitialState.ts`: extracted headless initial `AppState` construction.
- `restored-src/src/startup/headlessPermissionChecks.ts`: extracted headless post-store bypass-permission and auto-mode checks.
- `restored-src/src/startup/headlessGlobalState.ts`: extracted headless session persistence and SDK beta global-state setup.
- `restored-src/src/startup/headlessMcpConnect.ts`: extracted print/headless MCP incremental connection, deduplication, and claude.ai timeout handling.
- `restored-src/src/startup/headlessPrintRuntime.ts`: extracted headless deferred prefetch, session telemetry, and print runtime import.
- `restored-src/src/startup/headlessRunOptions.ts`: extracted headless `runHeadless(...)` options object assembly.
- `restored-src/src/startup/headlessRunInvocation.ts`: extracted headless `runHeadless(...)` positional invocation wrapper.
- `restored-src/src/startup/conditionalRootOptions.ts`: extracted conditional root option registration.
- `restored-src/src/startup/mcpCommands.ts`: extracted `claude mcp` Commander registration.
- `restored-src/src/startup/directConnectCommands.ts`: extracted direct-connect `server`, `ssh <host> [dir]`, and `open <cc-url>` Commander registrations.
- `restored-src/src/startup/authCommands.ts`: extracted `claude auth` Commander registration.
- `restored-src/src/startup/pluginCommands.ts`: extracted `claude plugin` and marketplace Commander registration.
- `restored-src/src/startup/utilityCommands.ts`: extracted `setup-token` and `agents` Commander registration.
- `restored-src/src/startup/autoModeCommands.ts`: extracted feature-gated `auto-mode` Commander registration.
- `restored-src/src/startup/bridgeCommands.ts`: extracted feature-gated `remote-control` and `assistant` Commander registration.
- `restored-src/src/startup/doctorCommand.ts`: extracted `doctor` Commander registration.
- `restored-src/src/startup/updateCommand.ts`: extracted `update` Commander registration.
- `restored-src/src/startup/installCommand.ts`: extracted `install [target]` Commander registration.
- `restored-src/src/startup/antVersionCommands.ts`: extracted ant-only `up` and `rollback [target]` Commander registrations.
- `restored-src/src/startup/antMiscCommands.ts`: extracted ant-only `log`, `error`, `export`, `task`, and `completion <shell>` Commander registrations.
- `docs/04-file-index/main-commander-index.md`: generated line index for Commander command, option, and action registration.
- `docs/04-file-index/root-options-index.md`: line index for moved root base options.
- `docs/04-file-index/root-action-preflight-index.md`: line index for moved first root action preflight.
- `docs/04-file-index/session-id-validation-index.md`: line index for moved root session-id validation.
- `docs/04-file-index/file-resource-downloads-index.md`: line index for moved root file resource download setup.
- `docs/04-file-index/prompt-options-index.md`: line index for moved root prompt option preparation.
- `docs/04-file-index/teammate-prompt-index.md`: line index for moved root teammate prompt addendum composition.
- `docs/04-file-index/permission-mode-preparation-index.md`: line index for moved root permission mode preparation.
- `docs/04-file-index/dynamic-mcp-config-preparation-index.md`: line index for moved initial dynamic MCP config preparation.
- `docs/04-file-index/claude-in-chrome-setup-index.md`: line index for moved Claude in Chrome setup.
- `docs/04-file-index/enterprise-mcp-validation-index.md`: line index for moved enterprise MCP compatibility validation.
- `docs/04-file-index/chicago-mcp-setup-index.md`: line index for moved Chicago/Computer Use MCP setup.
- `docs/04-file-index/channel-flags-index.md`: line index for moved channel flag parsing.
- `docs/04-file-index/sdk-send-user-message-opt-in-index.md`: line index for moved SDK SendUserMessage opt-in.
- `docs/04-file-index/tool-permission-context-preparation-index.md`: line index for moved tool permission context preparation.
- `docs/04-file-index/mcp-config-promises-index.md`: line index for moved MCP config promise setup.
- `docs/04-file-index/main-mcp-config-assembly-index.md`: line index for moved MCP config assembly.
- `docs/04-file-index/main-mcp-resource-prefetch-index.md`: line index for moved MCP resource prefetch promise assembly.
- `docs/04-file-index/main-interactive-session-start-hooks-index.md`: line index for moved interactive startup `SessionStart` hook promise setup.
- `docs/04-file-index/main-continue-conversation-launch-index.md`: line index for moved continue-conversation launch.
- `docs/04-file-index/main-direct-connect-launch-index.md`: line index for moved interactive direct-connect launch.
- `docs/04-file-index/main-fresh-session-launch-index.md`: line index for moved fresh-session fallback launch.
- `docs/04-file-index/main-fresh-session-messages-index.md`: line index for moved fresh-session initial message preparation.
- `docs/04-file-index/main-resume-launch-dispatch-index.md`: line index for moved resume launch-or-chooser dispatch.
- `docs/04-file-index/main-remote-session-launch-index.md`: line index for moved `--remote` session creation and launch.
- `docs/04-file-index/main-assistant-viewer-launch-index.md`: line index for moved assistant viewer launch.
- `docs/04-file-index/main-teleport-resume-index.md`: line index for moved `--teleport` resume handling.
- `docs/04-file-index/main-resume-input-preparation-index.md`: line index for moved ordinary resume input preparation.
- `docs/04-file-index/main-resume-source-loading-index.md`: line index for moved ordinary resume source loading.
- `docs/04-file-index/main-resume-file-download-wait-index.md`: line index for moved resume file download waiting.
- `docs/04-file-index/main-final-resume-dispatch-index.md`: line index for moved final resume launch/chooser argument assembly.
- `docs/04-file-index/main-thinking-runtime-index.md`: line index for moved thinking option and environment resolution.
- `docs/04-file-index/main-plugin-startup-bookkeeping-index.md`: line index for moved plugin startup bookkeeping.
- `docs/04-file-index/input-output-validation-index.md`: line index for moved input/output validation.
- `docs/04-file-index/prompt-tool-loading-index.md`: line index for moved prompt/tool loading.
- `docs/04-file-index/structured-output-index.md`: line index for moved structured output handling.
- `docs/04-file-index/setup-bootstrap-index.md`: line index for moved setup/bootstrap orchestration.
- `docs/04-file-index/replay-user-messages-index.md`: line index for moved effective replay-user-message setup.
- `docs/04-file-index/non-interactive-prefetch-index.md`: line index for moved non-interactive environment/context/model prefetch work.
- `docs/04-file-index/command-agent-join-index.md`: line index for moved command and agent-definition promise joining.
- `docs/04-file-index/cli-agent-merge-index.md`: line index for moved CLI `--agents` parsing and merge.
- `docs/04-file-index/main-thread-agent-selection-index.md`: line index for moved main-thread agent selection.
- `docs/04-file-index/main-agent-prompt-model-index.md`: line index for moved selected-agent initial prompt and model fallback.
- `docs/04-file-index/main-teammate-custom-agent-prompt-index.md`: line index for moved teammate custom/plugin agent prompt and memory telemetry.
- `docs/04-file-index/main-agent-memory-snapshot-index.md`: line index for moved pending custom-agent memory snapshot update handling.
- `docs/04-file-index/main-post-onboarding-auth-refresh-index.md`: line index for moved post-onboarding auth refresh handling.
- `docs/04-file-index/main-graceful-shutdown-guard-index.md`: line index for moved graceful-shutdown early-return guard.
- `docs/04-file-index/main-startup-background-prefetches-index.md`: line index for moved startup background prefetch orchestration.
- `docs/04-file-index/main-force-login-org-validation-index.md`: line index for moved interactive force-login org validation.
- `docs/04-file-index/main-interactive-settings-validation-index.md`: line index for moved interactive invalid-settings dialog handling.
- `docs/04-file-index/main-non-interactive-force-login-org-validation-index.md`: line index for moved non-interactive force-login org validation.
- `docs/04-file-index/main-headless-session-start-hooks-index.md`: line index for moved headless `SessionStart` hook pre-kick logic.
- `docs/04-file-index/main-headless-command-store-index.md`: line index for moved headless command/state/store preparation.
- `docs/04-file-index/main-headless-launch-sequence-index.md`: line index for moved post-store headless launch sequence.
- `docs/04-file-index/main-headless-commands-index.md`: line index for moved headless command filtering.
- `docs/04-file-index/main-headless-initial-state-index.md`: line index for moved headless initial state construction.
- `docs/04-file-index/main-headless-permission-checks-index.md`: line index for moved headless post-store permission checks.
- `docs/04-file-index/main-headless-global-state-index.md`: line index for moved headless global-state setup.
- `docs/04-file-index/main-headless-mcp-connect-index.md`: line index for moved headless MCP incremental connection.
- `docs/04-file-index/main-headless-print-runtime-index.md`: line index for moved headless print runtime preparation.
- `docs/04-file-index/main-headless-run-options-index.md`: line index for moved headless run options assembly.
- `docs/04-file-index/main-headless-run-invocation-index.md`: line index for moved headless run invocation wrapper.
- `docs/04-file-index/conditional-root-options-index.md`: line index for moved conditional root flags.
- `docs/04-file-index/mcp-commander-index.md`: line index for moved MCP command registrations.
- `docs/04-file-index/direct-connect-commander-index.md`: line index for moved direct-connect command registrations.
- `docs/04-file-index/auth-commander-index.md`: line index for moved auth command registrations.
- `docs/04-file-index/plugin-commander-index.md`: line index for moved plugin and marketplace command registrations.
- `docs/04-file-index/utility-commander-index.md`: line index for moved setup-token and agents command registrations.
- `docs/04-file-index/auto-mode-commander-index.md`: line index for moved auto-mode command registrations.
- `docs/04-file-index/bridge-commander-index.md`: line index for moved bridge and assistant command registrations.
- `docs/04-file-index/doctor-commander-index.md`: line index for moved doctor command registration.
- `docs/04-file-index/update-commander-index.md`: line index for moved update command registration.
- `docs/04-file-index/install-commander-index.md`: line index for moved install command registration.
- `docs/04-file-index/ant-version-commander-index.md`: line index for moved ant-only up and rollback command registrations.
- `docs/04-file-index/ant-misc-commander-index.md`: line index for moved ant-only log, error, export, task, and completion command registrations.
- `restored-src/src/entrypoints/cli.tsx`: caller/importer of the full CLI path.
- `restored-src/src/bootstrap/state.ts`: startup state dependency.

## Main Interfaces
Keep these exports stable:
- `main()`.
- `startDeferredPrefetches()`.

## Runtime Flow
The split should preserve side-effect ordering: startup profiler checkpoints, MDM/keychain prefetch, settings load, migration application, command/tool setup, session setup, and REPL/non-interactive dispatch.

## Dependencies
Startup depends on config, auth, managed settings, policy limits, telemetry, plugins, skills, MCP, model state, session state, and UI rendering.

## Risks
- Top-level side effects are intentionally ordered.
- Dynamic imports and lazy `require` calls may avoid circular dependencies.
- Moving CLI option registration can break Commander behavior.

## Refactor Notes
Completed extraction:
- deferred prefetch orchestration
- startup migration orchestration
- startup telemetry helpers
- settings flag parsing and eager settings load
- sorted Commander help configuration
- root `claude` base option registration
- root action prompt/bare preflight
- root action session-id validation
- root action file resource download setup
- root action prompt option preparation
- root action teammate prompt addendum composition
- root action permission mode preparation
- root action initial dynamic MCP config preparation
- root action Claude in Chrome setup
- root action enterprise MCP compatibility validation
- root action Chicago/Computer Use MCP setup
- root action channel flag parsing
- root action SDK SendUserMessage opt-in
- root action tool permission context preparation
- root action MCP config promise setup
- root action MCP config assembly
- root action MCP resource prefetch promise assembly
- root action interactive SessionStart hook promise setup
- root action continue-conversation launch
- root action interactive direct-connect launch
- root action fresh-session fallback launch
- root action fresh-session initial message preparation
- root action resume launch-or-chooser dispatch
- root action `--remote` session creation and launch
- root action assistant viewer launch
- root action `--teleport` resume handling
- root action ordinary resume input preparation
- root action ordinary resume source loading
- root action resume file download waiting
- root action final resume launch/chooser argument assembly
- root action thinking option and environment resolution
- root action plugin startup bookkeeping
- root action input/output validation
- root action prompt/tool loading
- root action structured output handling
- root action setup/bootstrap orchestration
- root action effective replay-user-message setup
- root action non-interactive environment/context/model prefetch
- root action command and agent-definition promise join
- root action CLI-agent parsing and merge
- root action main-thread agent selection
- root action main agent prompt/model preparation
- root action teammate custom-agent prompt and memory telemetry
- root action agent memory snapshot update handling
- root action post-onboarding auth refresh handling
- root action graceful-shutdown early-return guard
- root action startup background prefetch orchestration
- root action interactive force-login org validation
- root action interactive settings validation dialog
- root action non-interactive force-login org validation
- root action headless SessionStart hook pre-kick
- root action headless command/state/store preparation
- root action post-store headless launch sequence
- root action headless command filtering
- root action headless initial state construction
- root action headless post-store permission checks
- root action headless global-state setup
- root action headless MCP incremental connection
- root action headless print runtime preparation
- root action headless run options assembly
- root action headless run invocation wrapper
- conditional root option registration
- `claude mcp` command registration
- direct-connect `server`, `ssh <host> [dir]`, and `open <cc-url>` command registration
- `claude auth` command registration
- `claude plugin` and marketplace command registration
- `setup-token` and `agents` command registration
- `auto-mode` command registration
- `remote-control` and `assistant` command registration
- `doctor` command registration
- `update` command registration
- `install [target]` command registration
- ant-only `up` and `rollback [target]` command registration
- ant-only `log`, `error`, `export`, `task`, and `completion <shell>` command registration

Remaining extraction candidates:
- SSH launch, after the missing `./ssh/createSSHSession.js` dynamic-import source/signature gap is resolved

Keep `main.tsx` as a facade until all imports are verified. Use `docs/04-file-index/main-commander-index.md`, `docs/04-file-index/root-options-index.md`, `docs/04-file-index/root-action-preflight-index.md`, `docs/04-file-index/session-id-validation-index.md`, `docs/04-file-index/file-resource-downloads-index.md`, `docs/04-file-index/prompt-options-index.md`, `docs/04-file-index/teammate-prompt-index.md`, `docs/04-file-index/permission-mode-preparation-index.md`, `docs/04-file-index/dynamic-mcp-config-preparation-index.md`, `docs/04-file-index/claude-in-chrome-setup-index.md`, `docs/04-file-index/enterprise-mcp-validation-index.md`, `docs/04-file-index/chicago-mcp-setup-index.md`, `docs/04-file-index/channel-flags-index.md`, `docs/04-file-index/sdk-send-user-message-opt-in-index.md`, `docs/04-file-index/tool-permission-context-preparation-index.md`, `docs/04-file-index/mcp-config-promises-index.md`, `docs/04-file-index/main-mcp-config-assembly-index.md`, `docs/04-file-index/main-mcp-resource-prefetch-index.md`, `docs/04-file-index/main-interactive-session-start-hooks-index.md`, `docs/04-file-index/main-continue-conversation-launch-index.md`, `docs/04-file-index/main-direct-connect-launch-index.md`, `docs/04-file-index/main-fresh-session-launch-index.md`, `docs/04-file-index/main-fresh-session-messages-index.md`, `docs/04-file-index/main-resume-launch-dispatch-index.md`, `docs/04-file-index/main-remote-session-launch-index.md`, `docs/04-file-index/main-assistant-viewer-launch-index.md`, `docs/04-file-index/main-teleport-resume-index.md`, `docs/04-file-index/main-resume-input-preparation-index.md`, `docs/04-file-index/main-resume-source-loading-index.md`, `docs/04-file-index/main-resume-file-download-wait-index.md`, `docs/04-file-index/main-final-resume-dispatch-index.md`, `docs/04-file-index/main-thinking-runtime-index.md`, `docs/04-file-index/main-plugin-startup-bookkeeping-index.md`, `docs/04-file-index/input-output-validation-index.md`, `docs/04-file-index/prompt-tool-loading-index.md`, `docs/04-file-index/structured-output-index.md`, `docs/04-file-index/setup-bootstrap-index.md`, `docs/04-file-index/replay-user-messages-index.md`, `docs/04-file-index/non-interactive-prefetch-index.md`, `docs/04-file-index/command-agent-join-index.md`, `docs/04-file-index/cli-agent-merge-index.md`, `docs/04-file-index/main-thread-agent-selection-index.md`, `docs/04-file-index/main-agent-prompt-model-index.md`, `docs/04-file-index/main-teammate-custom-agent-prompt-index.md`, `docs/04-file-index/main-agent-memory-snapshot-index.md`, `docs/04-file-index/main-post-onboarding-auth-refresh-index.md`, `docs/04-file-index/main-graceful-shutdown-guard-index.md`, `docs/04-file-index/main-startup-background-prefetches-index.md`, `docs/04-file-index/main-force-login-org-validation-index.md`, `docs/04-file-index/main-interactive-settings-validation-index.md`, `docs/04-file-index/main-non-interactive-force-login-org-validation-index.md`, `docs/04-file-index/main-headless-session-start-hooks-index.md`, `docs/04-file-index/main-headless-command-store-index.md`, `docs/04-file-index/main-headless-launch-sequence-index.md`, `docs/04-file-index/main-headless-commands-index.md`, `docs/04-file-index/main-headless-initial-state-index.md`, `docs/04-file-index/main-headless-permission-checks-index.md`, `docs/04-file-index/main-headless-global-state-index.md`, `docs/04-file-index/main-headless-mcp-connect-index.md`, `docs/04-file-index/main-headless-print-runtime-index.md`, `docs/04-file-index/main-headless-run-options-index.md`, `docs/04-file-index/main-headless-run-invocation-index.md`, `docs/04-file-index/conditional-root-options-index.md`, `docs/04-file-index/mcp-commander-index.md`, `docs/04-file-index/direct-connect-commander-index.md`, `docs/04-file-index/auth-commander-index.md`, `docs/04-file-index/plugin-commander-index.md`, `docs/04-file-index/utility-commander-index.md`, `docs/04-file-index/auto-mode-commander-index.md`, `docs/04-file-index/bridge-commander-index.md`, `docs/04-file-index/doctor-commander-index.md`, `docs/04-file-index/update-commander-index.md`, `docs/04-file-index/install-commander-index.md`, `docs/04-file-index/ant-version-commander-index.md`, and `docs/04-file-index/ant-misc-commander-index.md` before attempting more Commander movement.

## Open Questions
- Whether the large default root action body can be split without changing startup/session behavior has not been confirmed.
