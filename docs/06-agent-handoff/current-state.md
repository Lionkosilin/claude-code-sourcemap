# Current State

## Purpose
Give a future agent enough state to continue without reading the full conversation.

## Source Facts
- The project is an unofficial source-map reconstruction of `@anthropic-ai/claude-code` version `2.1.88`.
- `package/cli.js.map` has 4756 `sources` and 4756 `sourcesContent` entries.
- `restored-src/src` currently has 1973 `.ts` and `.tsx` files, 515283 total source lines on the generated inventory basis, 21027 feature anchors, and 12910 retained important anchors.
- The generated feature-line and source-file inventory indexes now report feature/important anchors for all 1973 restored source files.
- `package` and `package 2` have identical `cli.js`, `cli.js.map`, `package/package.json`, and `package 2/package.json` contents.
- Documentation was added under `docs`.
- A generated per-file source inventory was added under `docs/04-file-index/source-file-inventory`.
- A generated directory-level source inventory was added under `docs/04-file-index/source-directory-index`.
- A generated retained-anchor reverse lookup was added under `docs/04-file-index/source-anchor-index`.
- A generated per-file source declaration index was added under `docs/04-file-index/source-function-index`.
- A generated deeper per-file feature/function/method line index was added under `docs/04-file-index/source-feature-line-index`.
- A generated Commander registration/option/action line index was added at `docs/04-file-index/main-commander-index.md`.
- The first compatible source split was completed for `restored-src/src/tools.ts`; it now acts as a facade over `restored-src/src/tools/registry/*`.
- Compatible helper splits were completed for `restored-src/src/commands.ts`; availability, lookup, remote filtering, dynamic loading, skill selector helpers, and built-in command definitions now live under `restored-src/src/commands/registry/*`.
- Compatible startup splits were completed for `restored-src/src/main.tsx`; deferred prefetch implementation now lives in `restored-src/src/startup/deferredPrefetches.ts`, migration orchestration now lives in `restored-src/src/startup/migrations.ts`, startup telemetry helpers now live in `restored-src/src/startup/telemetry.ts`, settings flag parsing now lives in `restored-src/src/startup/settingsFlags.ts`, Commander help config now lives in `restored-src/src/startup/commanderHelp.ts`, root base option registration now lives in `restored-src/src/startup/rootOptions.ts`, root action prompt/bare preflight now lives in `restored-src/src/startup/rootActionPreflight.ts`, root session-id validation now lives in `restored-src/src/startup/sessionIdValidation.ts`, root file resource download setup now lives in `restored-src/src/startup/fileResourceDownloads.ts`, root prompt option preparation now lives in `restored-src/src/startup/promptOptions.ts`, root teammate prompt addendum composition now lives in `restored-src/src/startup/teammatePrompt.ts`, root permission mode preparation now lives in `restored-src/src/startup/permissionModePreparation.ts`, initial dynamic MCP config preparation now lives in `restored-src/src/startup/dynamicMcpConfigPreparation.ts`, Claude in Chrome setup now lives in `restored-src/src/startup/claudeInChromeSetup.ts`, enterprise MCP compatibility validation now lives in `restored-src/src/startup/enterpriseMcpValidation.ts`, Chicago/Computer Use MCP setup now lives in `restored-src/src/startup/chicagoMcpSetup.ts`, channel flag parsing now lives in `restored-src/src/startup/channelFlags.ts`, SDK SendUserMessage opt-in now lives in `restored-src/src/startup/sdkSendUserMessageOptIn.ts`, tool permission context preparation now lives in `restored-src/src/startup/toolPermissionContextPreparation.ts`, MCP config promise setup now lives in `restored-src/src/startup/mcpConfigPromises.ts`, MCP config assembly now lives in `restored-src/src/startup/mcpConfigAssembly.ts`, MCP resource prefetch promise assembly now lives in `restored-src/src/startup/mcpResourcePrefetch.ts`, input/output validation now lives in `restored-src/src/startup/inputOutputValidation.ts`, prompt/tool loading now lives in `restored-src/src/startup/promptToolLoading.ts`, structured output handling now lives in `restored-src/src/startup/structuredOutput.ts`, setup/bootstrap orchestration now lives in `restored-src/src/startup/setupBootstrap.ts`, effective replay-user-message setup now lives in `restored-src/src/startup/replayUserMessages.ts`, non-interactive environment/context/model prefetch work now lives in `restored-src/src/startup/nonInteractivePrefetch.ts`, command and agent-definition promise joining now lives in `restored-src/src/startup/commandAgentJoin.ts`, CLI `--agents` parsing and merge now lives in `restored-src/src/startup/cliAgentMerge.ts`, main-thread agent selection now lives in `restored-src/src/startup/mainThreadAgentSelection.ts`, main agent prompt/model preparation now lives in `restored-src/src/startup/mainThreadAgentPromptModel.ts`, teammate custom/plugin agent prompt and memory telemetry now live in `restored-src/src/startup/teammateCustomAgentPrompt.ts`, pending custom-agent memory snapshot update handling now lives in `restored-src/src/startup/agentMemorySnapshotUpdate.ts`, post-onboarding `/login` prompt clearing and auth refresh handling now lives in `restored-src/src/startup/postOnboardingAuthRefresh.ts`, graceful-shutdown early-return guard now lives in `restored-src/src/startup/gracefulShutdownGuard.ts`, startup background prefetch orchestration now lives in `restored-src/src/startup/startupBackgroundPrefetches.ts`, interactive force-login org validation now lives in `restored-src/src/startup/forceLoginOrgValidation.ts`, interactive invalid-settings dialog handling now lives in `restored-src/src/startup/interactiveSettingsValidation.ts`, non-interactive force-login org validation now lives in `restored-src/src/startup/nonInteractiveForceLoginOrgValidation.ts`, headless SessionStart hook pre-kick now lives in `restored-src/src/startup/headlessSessionStartHooks.ts`, headless command/state/store preparation now lives in `restored-src/src/startup/headlessCommandStore.ts`, post-store headless launch sequence now lives in `restored-src/src/startup/headlessLaunchSequence.ts`, headless command filtering now lives in `restored-src/src/startup/headlessCommands.ts`, headless initial state construction now lives in `restored-src/src/startup/headlessInitialState.ts`, headless permission checks now live in `restored-src/src/startup/headlessPermissionChecks.ts`, headless global state now lives in `restored-src/src/startup/headlessGlobalState.ts`, headless MCP connection now lives in `restored-src/src/startup/headlessMcpConnect.ts`, headless print runtime now lives in `restored-src/src/startup/headlessPrintRuntime.ts`, headless run options now live in `restored-src/src/startup/headlessRunOptions.ts`, headless run invocation now lives in `restored-src/src/startup/headlessRunInvocation.ts`, final resume launch/chooser argument assembly now lives in `restored-src/src/startup/finalResumeDispatch.ts`, conditional root option registration now lives in `restored-src/src/startup/conditionalRootOptions.ts`, MCP command registration now lives in `restored-src/src/startup/mcpCommands.ts`, direct-connect `server`, `ssh`, and `open` command registration now lives in `restored-src/src/startup/directConnectCommands.ts`, auth command registration now lives in `restored-src/src/startup/authCommands.ts`, plugin command registration now lives in `restored-src/src/startup/pluginCommands.ts`, setup-token plus agents utility command registration now lives in `restored-src/src/startup/utilityCommands.ts`, auto-mode command registration now lives in `restored-src/src/startup/autoModeCommands.ts`, bridge/assistant command registration now lives in `restored-src/src/startup/bridgeCommands.ts`, doctor command registration now lives in `restored-src/src/startup/doctorCommand.ts`, update command registration now lives in `restored-src/src/startup/updateCommand.ts`, install command registration now lives in `restored-src/src/startup/installCommand.ts`, ant-only `up` plus `rollback [target]` registration now lives in `restored-src/src/startup/antVersionCommands.ts`, and ant-only `log`, `error`, `export`, `task`, and `completion <shell>` registration now lives in `restored-src/src/startup/antMiscCommands.ts`.
- Interactive startup `SessionStart` hook promise setup now lives in `restored-src/src/startup/interactiveSessionStartHooks.ts`.
- Interactive direct-connect launch now lives in `restored-src/src/startup/directConnectLaunch.ts`.
- Fresh-session initial message preparation now lives in `restored-src/src/startup/freshSessionMessages.ts`.
- Resume launch-or-chooser dispatch now lives in `restored-src/src/startup/resumeLaunchDispatch.ts`.
- Remote session creation and launch for `--remote` now lives in `restored-src/src/startup/remoteSessionLaunch.ts`.
- Assistant viewer launch now lives in `restored-src/src/startup/assistantViewerLaunch.ts`.
- Continue-conversation launch for `--continue` now lives in `restored-src/src/startup/continueConversationLaunch.ts`.
- Fresh-session fallback launch now lives in `restored-src/src/startup/freshSessionLaunch.ts`.
- Teleport resume handling for `--teleport` now lives in `restored-src/src/startup/teleportResume.ts`.
- Ordinary resume input preparation now lives in `restored-src/src/startup/resumeInputPreparation.ts`.
- Ordinary resume source loading now lives in `restored-src/src/startup/resumeSourceLoading.ts`.
- Resume file download waiting now lives in `restored-src/src/startup/resumeFileDownloads.ts`.
- Final resume launch/chooser argument assembly now lives in `restored-src/src/startup/finalResumeDispatch.ts`.
- Thinking option and environment resolution now lives in `restored-src/src/startup/thinkingRuntime.ts`.
- Plugin startup bookkeeping now lives in `restored-src/src/startup/pluginStartupBookkeeping.ts`.

## Key Files
- `docs/00-meta/agent-reading-guide.md`: reading order.
- `docs/02-architecture/high-level-architecture.md`: architecture overview.
- `docs/03-core-systems`: subsystem docs.
- `docs/04-file-index/important-files-index.md`: fast source navigation.
- `docs/04-file-index/source-file-inventory/README.md`: every restored source file with role inference, public surface, dependency groups, and important line anchors.
- `docs/04-file-index/source-directory-index/README.md`: every restored source directory with source files, line counts, roles, and first important anchors.
- `docs/04-file-index/source-anchor-index/README.md`: retained important anchor names mapped back to source files and line numbers.
- `docs/04-file-index/source-function-index/README.md`: every restored source file with detected top-level declarations and line numbers.
- `docs/04-file-index/source-feature-line-index/README.md`: every restored source file with deeper detected feature/function/method anchors and line numbers.
- `docs/04-file-index/validate-source-indexes.mjs`: standard generated source-index validation command.
- `docs/04-file-index/main-commander-index.md`: generated `main.tsx` Commander action-handler line index.
- `docs/04-file-index/root-options-index.md`: moved root base option line index.
- `docs/04-file-index/root-action-preflight-index.md`: moved root action prompt/bare preflight line index.
- `docs/04-file-index/session-id-validation-index.md`: moved root session-id validation line index.
- `docs/04-file-index/file-resource-downloads-index.md`: moved root file resource download setup line index.
- `docs/04-file-index/prompt-options-index.md`: moved root prompt option preparation line index.
- `docs/04-file-index/teammate-prompt-index.md`: moved root teammate prompt addendum line index.
- `docs/04-file-index/permission-mode-preparation-index.md`: moved root permission mode preparation line index.
- `docs/04-file-index/dynamic-mcp-config-preparation-index.md`: moved initial dynamic MCP config preparation line index.
- `docs/04-file-index/claude-in-chrome-setup-index.md`: moved Claude in Chrome setup line index.
- `docs/04-file-index/enterprise-mcp-validation-index.md`: moved enterprise MCP compatibility validation line index.
- `docs/04-file-index/chicago-mcp-setup-index.md`: moved Chicago/Computer Use MCP setup line index.
- `docs/04-file-index/channel-flags-index.md`: moved channel flag parsing line index.
- `docs/04-file-index/sdk-send-user-message-opt-in-index.md`: moved SDK SendUserMessage opt-in line index.
- `docs/04-file-index/tool-permission-context-preparation-index.md`: moved tool permission context preparation line index.
- `docs/04-file-index/mcp-config-promises-index.md`: moved MCP config promise setup line index.
- `docs/04-file-index/main-mcp-config-assembly-index.md`: moved MCP config assembly line index.
- `docs/04-file-index/main-mcp-resource-prefetch-index.md`: moved MCP resource prefetch promise assembly line index.
- `docs/04-file-index/main-interactive-session-start-hooks-index.md`: moved interactive startup `SessionStart` hook promise setup line index.
- `docs/04-file-index/main-direct-connect-launch-index.md`: moved interactive direct-connect launch line index.
- `docs/04-file-index/main-fresh-session-messages-index.md`: moved fresh-session initial message preparation line index.
- `docs/04-file-index/main-resume-launch-dispatch-index.md`: moved resume launch-or-chooser dispatch line index.
- `docs/04-file-index/main-remote-session-launch-index.md`: moved `--remote` session creation and launch line index.
- `docs/04-file-index/main-assistant-viewer-launch-index.md`: moved assistant viewer launch line index.
- `docs/04-file-index/main-continue-conversation-launch-index.md`: moved continue-conversation launch line index.
- `docs/04-file-index/main-fresh-session-launch-index.md`: moved fresh-session fallback launch line index.
- `docs/04-file-index/main-teleport-resume-index.md`: moved `--teleport` resume handling line index.
- `docs/04-file-index/main-resume-input-preparation-index.md`: moved ordinary resume input preparation line index.
- `docs/04-file-index/main-resume-source-loading-index.md`: moved ordinary resume source loading line index.
- `docs/04-file-index/main-resume-file-download-wait-index.md`: moved resume file download waiting line index.
- `docs/04-file-index/main-final-resume-dispatch-index.md`: moved final resume launch/chooser argument assembly line index.
- `docs/04-file-index/main-thinking-runtime-index.md`: moved thinking option and environment resolution line index.
- `docs/04-file-index/main-plugin-startup-bookkeeping-index.md`: moved plugin startup bookkeeping line index.
- `docs/04-file-index/input-output-validation-index.md`: moved input/output validation line index.
- `docs/04-file-index/prompt-tool-loading-index.md`: moved prompt/tool loading line index.
- `docs/04-file-index/structured-output-index.md`: moved structured output handling line index.
- `docs/04-file-index/setup-bootstrap-index.md`: moved setup/bootstrap orchestration line index.
- `docs/04-file-index/replay-user-messages-index.md`: moved effective replay-user-message setup line index.
- `docs/04-file-index/non-interactive-prefetch-index.md`: moved non-interactive environment/context/model prefetch line index.
- `docs/04-file-index/command-agent-join-index.md`: moved command and agent-definition promise join line index.
- `docs/04-file-index/cli-agent-merge-index.md`: moved CLI `--agents` parsing and merge line index.
- `docs/04-file-index/main-thread-agent-selection-index.md`: moved main-thread agent selection line index.
- `docs/04-file-index/main-agent-prompt-model-index.md`: moved selected-agent initial prompt and model fallback line index.
- `docs/04-file-index/main-teammate-custom-agent-prompt-index.md`: moved teammate custom/plugin agent prompt and memory telemetry line index.
- `docs/04-file-index/main-agent-memory-snapshot-index.md`: moved pending custom-agent memory snapshot update line index.
- `docs/04-file-index/main-post-onboarding-auth-refresh-index.md`: moved post-onboarding auth refresh line index.
- `docs/04-file-index/main-graceful-shutdown-guard-index.md`: moved graceful-shutdown early-return guard line index.
- `docs/04-file-index/main-startup-background-prefetches-index.md`: moved startup background prefetch line index.
- `docs/04-file-index/main-force-login-org-validation-index.md`: moved interactive force-login org validation line index.
- `docs/04-file-index/main-interactive-settings-validation-index.md`: moved interactive invalid-settings dialog line index.
- `docs/04-file-index/main-non-interactive-force-login-org-validation-index.md`: moved non-interactive force-login org validation line index.
- `docs/04-file-index/main-headless-session-start-hooks-index.md`: moved headless SessionStart hook pre-kick line index.
- `docs/04-file-index/main-headless-command-store-index.md`: moved headless command/state/store preparation line index.
- `docs/04-file-index/main-headless-launch-sequence-index.md`: moved post-store headless launch sequence line index.
- `docs/04-file-index/main-headless-commands-index.md`: moved headless command filtering line index.
- `docs/04-file-index/main-headless-initial-state-index.md`: moved headless initial state line index.
- `docs/04-file-index/main-headless-permission-checks-index.md`: moved headless permission checks line index.
- `docs/04-file-index/main-headless-global-state-index.md`: moved headless global-state setup line index.
- `docs/04-file-index/main-headless-mcp-connect-index.md`: moved headless MCP connection line index.
- `docs/04-file-index/main-headless-print-runtime-index.md`: moved headless print runtime line index.
- `docs/04-file-index/main-headless-run-options-index.md`: moved headless run options line index.
- `docs/04-file-index/main-headless-run-invocation-index.md`: moved headless run invocation line index.
- `docs/04-file-index/conditional-root-options-index.md`: moved conditional root option line index.
- `docs/04-file-index/mcp-commander-index.md`: moved MCP command line index.
- `docs/04-file-index/direct-connect-commander-index.md`: moved direct-connect server, ssh, and open command line index.
- `docs/04-file-index/auth-commander-index.md`: moved auth command line index.
- `docs/04-file-index/plugin-commander-index.md`: moved plugin and marketplace command line index.
- `docs/04-file-index/utility-commander-index.md`: moved setup-token and agents command line index.
- `docs/04-file-index/auto-mode-commander-index.md`: moved auto-mode command line index.
- `docs/04-file-index/bridge-commander-index.md`: moved bridge and assistant command line index.
- `docs/04-file-index/doctor-commander-index.md`: moved doctor command line index.
- `docs/04-file-index/update-commander-index.md`: moved update command line index.
- `docs/04-file-index/install-commander-index.md`: moved install command line index.
- `docs/04-file-index/ant-version-commander-index.md`: moved ant-only up and rollback command line index.
- `docs/04-file-index/ant-misc-commander-index.md`: moved ant-only log, error, export, task, and completion command line index.
- `docs/05-refactor-plans/refactor-roadmap.md`: later source split plan.
- `docs/00-meta/tools-registry-split-technical-2026-06-07.md`: verification evidence for the completed tools registry split.
- `docs/00-meta/commands-registry-split-technical-2026-06-07.md`: verification evidence for the completed commands helper split.
- `docs/00-meta/commands-remote-filtering-split-technical-2026-06-07.md`: verification evidence for the completed commands remote-filtering split.
- `docs/00-meta/commands-dynamic-loading-split-technical-2026-06-07.md`: verification evidence for the completed commands dynamic-loading split.
- `docs/00-meta/commands-skill-selectors-split-technical-2026-06-07.md`: verification evidence for the completed commands skill-selector split.
- `docs/00-meta/commands-built-in-definitions-split-technical-2026-06-07.md`: verification evidence for the completed commands built-in definitions split.
- `docs/00-meta/main-deferred-prefetch-split-technical-2026-06-07.md`: verification evidence for the completed main deferred-prefetch split.
- `docs/00-meta/main-migrations-split-technical-2026-06-07.md`: verification evidence for the completed main migration split.
- `docs/00-meta/main-startup-telemetry-split-technical-2026-06-07.md`: verification evidence for the completed main startup telemetry split.
- `docs/00-meta/main-settings-flags-split-technical-2026-06-07.md`: verification evidence for the completed main settings flags split.
- `docs/00-meta/main-commander-help-split-technical-2026-06-07.md`: verification evidence for the completed main Commander help split.
- `docs/00-meta/main-root-options-split-technical-2026-06-07.md`: verification evidence for the completed main root options split.
- `docs/00-meta/main-root-action-preflight-split-technical-2026-06-07.md`: verification evidence for the completed main root action preflight split.
- `docs/00-meta/main-session-id-validation-split-technical-2026-06-07.md`: verification evidence for the completed main session-id validation split.
- `docs/00-meta/main-file-resource-downloads-split-technical-2026-06-07.md`: verification evidence for the completed main file resource download setup split.
- `docs/00-meta/main-prompt-options-split-technical-2026-06-07.md`: verification evidence for the completed main prompt options split.
- `docs/00-meta/main-teammate-prompt-split-technical-2026-06-07.md`: verification evidence for the completed main teammate prompt split.
- `docs/00-meta/main-permission-mode-split-technical-2026-06-07.md`: verification evidence for the completed main permission mode split.
- `docs/00-meta/main-dynamic-mcp-config-split-technical-2026-06-07.md`: verification evidence for the completed main dynamic MCP config split.
- `docs/00-meta/main-claude-in-chrome-setup-split-technical-2026-06-07.md`: verification evidence for the completed main Claude in Chrome setup split.
- `docs/00-meta/main-enterprise-mcp-validation-split-technical-2026-06-07.md`: verification evidence for the completed main enterprise MCP validation split.
- `docs/00-meta/main-chicago-mcp-setup-split-technical-2026-06-07.md`: verification evidence for the completed main Chicago MCP setup split.
- `docs/00-meta/main-channel-flags-split-technical-2026-06-07.md`: verification evidence for the completed main channel flags split.
- `docs/00-meta/main-sdk-send-user-message-opt-in-split-technical-2026-06-07.md`: verification evidence for the completed main SDK SendUserMessage opt-in split.
- `docs/00-meta/main-tool-permission-context-split-technical-2026-06-07.md`: verification evidence for the completed main tool permission context split.
- `docs/00-meta/main-mcp-config-promises-split-technical-2026-06-07.md`: verification evidence for the completed main MCP config promises split.
- `docs/00-meta/main-mcp-config-assembly-split-technical-2026-06-07.md`: verification evidence for the completed main MCP config assembly split.
- `docs/00-meta/main-mcp-resource-prefetch-split-technical-2026-06-07.md`: verification evidence for the completed main MCP resource prefetch split.
- `docs/00-meta/main-interactive-session-start-hooks-split-technical-2026-06-07.md`: verification evidence for the completed main interactive SessionStart hook split.
- `docs/00-meta/main-direct-connect-launch-split-technical-2026-06-07.md`: verification evidence for the completed main direct-connect launch split.
- `docs/00-meta/main-fresh-session-messages-split-technical-2026-06-07.md`: verification evidence for the completed main fresh-session initial message split.
- `docs/00-meta/main-resume-launch-dispatch-split-technical-2026-06-07.md`: verification evidence for the completed main resume launch dispatch split.
- `docs/00-meta/main-remote-session-launch-split-technical-2026-06-07.md`: verification evidence for the completed main remote session launch split.
- `docs/00-meta/main-assistant-viewer-launch-split-technical-2026-06-07.md`: verification evidence for the completed main assistant viewer launch split.
- `docs/00-meta/main-teleport-resume-split-technical-2026-06-07.md`: verification evidence for the completed main teleport resume split.
- `docs/00-meta/main-resume-input-preparation-split-technical-2026-06-07.md`: verification evidence for the completed main resume input preparation split.
- `docs/00-meta/main-resume-source-loading-split-technical-2026-06-07.md`: verification evidence for the completed main resume source loading split.
- `docs/00-meta/main-resume-file-download-wait-split-technical-2026-06-07.md`: verification evidence for the completed main resume file download wait split.
- `docs/00-meta/main-final-resume-dispatch-split-technical-2026-06-07.md`: verification evidence for the completed main final resume dispatch split.
- `docs/00-meta/main-thinking-runtime-split-technical-2026-06-07.md`: verification evidence for the completed main thinking runtime split.
- `docs/00-meta/main-plugin-startup-bookkeeping-split-technical-2026-06-07.md`: verification evidence for the completed main plugin startup bookkeeping split.
- `docs/00-meta/main-input-output-validation-split-technical-2026-06-07.md`: verification evidence for the completed main input/output validation split.
- `docs/00-meta/main-prompt-tool-loading-split-technical-2026-06-07.md`: verification evidence for the completed main prompt/tool loading split.
- `docs/00-meta/main-structured-output-split-technical-2026-06-07.md`: verification evidence for the completed main structured output split.
- `docs/00-meta/main-setup-bootstrap-split-technical-2026-06-07.md`: verification evidence for the completed main setup/bootstrap split.
- `docs/00-meta/main-replay-user-messages-split-technical-2026-06-07.md`: verification evidence for the completed main replay-user-message setup split.
- `docs/00-meta/main-non-interactive-prefetch-split-technical-2026-06-07.md`: verification evidence for the completed main non-interactive prefetch split.
- `docs/00-meta/main-command-agent-join-split-technical-2026-06-07.md`: verification evidence for the completed main command/agent join split.
- `docs/00-meta/main-cli-agent-merge-split-technical-2026-06-07.md`: verification evidence for the completed main CLI-agent merge split.
- `docs/00-meta/main-thread-agent-selection-split-technical-2026-06-07.md`: verification evidence for the completed main-thread agent selection split.
- `docs/00-meta/main-agent-prompt-model-split-technical-2026-06-07.md`: verification evidence for the completed main agent prompt/model split.
- `docs/00-meta/main-teammate-custom-agent-prompt-split-technical-2026-06-07.md`: verification evidence for the completed main teammate custom-agent prompt split.
- `docs/00-meta/main-agent-memory-snapshot-split-technical-2026-06-07.md`: verification evidence for the completed main agent memory snapshot split.
- `docs/00-meta/main-post-onboarding-auth-refresh-split-technical-2026-06-07.md`: verification evidence for the completed main post-onboarding auth refresh split.
- `docs/00-meta/main-graceful-shutdown-guard-split-technical-2026-06-07.md`: verification evidence for the completed main graceful-shutdown guard split.
- `docs/00-meta/main-startup-background-prefetches-split-technical-2026-06-07.md`: verification evidence for the completed main startup background prefetch split.
- `docs/00-meta/main-force-login-org-validation-split-technical-2026-06-07.md`: verification evidence for the completed main force-login org validation split.
- `docs/00-meta/main-interactive-settings-validation-split-technical-2026-06-07.md`: verification evidence for the completed main interactive settings validation split.
- `docs/00-meta/main-non-interactive-force-login-org-validation-split-technical-2026-06-07.md`: verification evidence for the completed main non-interactive force-login org validation split.
- `docs/00-meta/main-headless-session-start-hooks-split-technical-2026-06-07.md`: verification evidence for the completed main headless SessionStart hook split.
- `docs/00-meta/main-headless-command-store-split-technical-2026-06-07.md`: verification evidence for the completed main headless command/store split.
- `docs/00-meta/main-headless-launch-sequence-split-technical-2026-06-07.md`: verification evidence for the completed main headless launch sequence split.
- `docs/00-meta/main-headless-commands-split-technical-2026-06-07.md`: verification evidence for the completed main headless command filtering split.
- `docs/00-meta/main-headless-initial-state-split-technical-2026-06-07.md`: verification evidence for the completed main headless initial state split.
- `docs/00-meta/main-headless-permission-checks-split-technical-2026-06-07.md`: verification evidence for the completed main headless permission checks split.
- `docs/00-meta/main-headless-global-state-split-technical-2026-06-07.md`: verification evidence for the completed main headless global-state split.
- `docs/00-meta/main-headless-mcp-connect-split-technical-2026-06-07.md`: verification evidence for the completed main headless MCP connection split.
- `docs/00-meta/main-headless-print-runtime-split-technical-2026-06-07.md`: verification evidence for the completed main headless print runtime split.
- `docs/00-meta/main-headless-run-options-split-technical-2026-06-07.md`: verification evidence for the completed main headless run options split.
- `docs/00-meta/main-headless-run-invocation-split-technical-2026-06-07.md`: verification evidence for the completed main headless run invocation split.
- `docs/00-meta/main-conditional-root-options-split-technical-2026-06-07.md`: verification evidence for the completed main conditional root options split.
- `docs/00-meta/main-mcp-commands-split-technical-2026-06-07.md`: verification evidence for the completed main MCP commands split.
- `docs/00-meta/main-direct-connect-commands-split-technical-2026-06-07.md`: verification evidence for the completed main direct-connect commands split.
- `docs/00-meta/main-auth-commands-split-technical-2026-06-07.md`: verification evidence for the completed main auth commands split.
- `docs/00-meta/main-plugin-commands-split-technical-2026-06-07.md`: verification evidence for the completed main plugin commands split.
- `docs/00-meta/main-utility-commands-split-technical-2026-06-07.md`: verification evidence for the completed main utility commands split.
- `docs/00-meta/main-auto-mode-commands-split-technical-2026-06-07.md`: verification evidence for the completed main auto-mode commands split.
- `docs/00-meta/main-bridge-commands-split-technical-2026-06-07.md`: verification evidence for the completed main bridge commands split.
- `docs/00-meta/main-doctor-command-split-technical-2026-06-07.md`: verification evidence for the completed main doctor command split.
- `docs/00-meta/main-update-command-split-technical-2026-06-07.md`: verification evidence for the completed main update command split.
- `docs/00-meta/main-install-command-split-technical-2026-06-07.md`: verification evidence for the completed main install command split.
- `docs/00-meta/main-ant-version-commands-split-technical-2026-06-07.md`: verification evidence for the completed main ant-version command split.
- `docs/00-meta/main-ant-misc-commands-split-technical-2026-06-07.md`: verification evidence for the completed main ant-misc command split.
- `docs/00-meta/source-file-inventory-technical-2026-06-07.md`: verification evidence for the generated per-file inventory.

## Main Interfaces
Important runtime interfaces to preserve in later refactors:
- `Command` in `restored-src/src/types/command.ts`.
- `ToolUseContext` in `restored-src/src/Tool.ts`.
- `ToolPermissionContext` in `restored-src/src/Tool.ts` and related permission types in `restored-src/src/types/permissions.ts`.
- `QueryEngine` in `restored-src/src/QueryEngine.ts`.

## Runtime Flow
The documented high-level flow is: CLI bootstrap fast paths, full startup in `main.tsx`, command/tool assembly, settings/auth/policy initialization, MCP/plugin/skill loading, REPL or non-interactive query execution, model/tool loop, and session/UI updates.

## Dependencies
Future work depends on source inspection, doc updates, and verification checks. No git metadata is present in the current workspace.

## Risks
- The docs distinguish source facts from inference, but not every subsystem has been traced end-to-end.
- Source refactors should not start by moving files with top-level side effects or feature-gated imports.

## Refactor Notes
Recommended next step: `docs/04-file-index/main-commander-index.md` now shows only the default root action handler in `restored-src/src/main.tsx`; the focused root-action indexes through `docs/04-file-index/main-graceful-shutdown-guard-index.md`, `docs/04-file-index/main-startup-background-prefetches-index.md`, `docs/04-file-index/main-mcp-config-assembly-index.md`, `docs/04-file-index/main-mcp-resource-prefetch-index.md`, `docs/04-file-index/main-interactive-session-start-hooks-index.md`, `docs/04-file-index/main-continue-conversation-launch-index.md`, `docs/04-file-index/main-direct-connect-launch-index.md`, `docs/04-file-index/main-fresh-session-launch-index.md`, `docs/04-file-index/main-fresh-session-messages-index.md`, `docs/04-file-index/main-resume-launch-dispatch-index.md`, `docs/04-file-index/main-remote-session-launch-index.md`, `docs/04-file-index/main-assistant-viewer-launch-index.md`, `docs/04-file-index/main-teleport-resume-index.md`, `docs/04-file-index/main-resume-input-preparation-index.md`, `docs/04-file-index/main-resume-source-loading-index.md`, `docs/04-file-index/main-resume-file-download-wait-index.md`, `docs/04-file-index/main-final-resume-dispatch-index.md`, `docs/04-file-index/main-thinking-runtime-index.md`, `docs/04-file-index/main-plugin-startup-bookkeeping-index.md`, `docs/04-file-index/main-interactive-settings-validation-index.md`, and `docs/04-file-index/main-headless-launch-sequence-index.md` record extracted action subsections. The only obvious remaining launch-mode extraction in `main.tsx` is SSH launch, which should wait until the missing `./ssh/createSSHSession.js` dynamic-import source/signature gap is resolved.

## Open Questions
- Standard build or smoke-test command has not been identified from package scripts.
