# Source Directory Index

## Purpose
Provide a generated directory-level navigation layer over the restored source-file inventory.

## Source Facts
- Source directories indexed: 278.
- Source files represented: 1973.
- Total source lines represented: 515283.
- Important anchors represented: 12910.
- The generator is `docs/04-file-index/generate-source-directory-index.mjs`.
- Source facts are derived from `docs/04-file-index/source-file-inventory/manifest.json`.

## Directory Summary

| Directory | Files | Lines | Important Anchors | Public Surface | Inferred Role |
| --- | ---: | ---: | ---: | ---: | --- |
| `(root)` | 18 | 8429 | 157 | 204 | Inference: root-level startup, registries, query loop, and shared core modules. |
| `assistant` | 1 | 87 | 9 | 6 | Inference: exports `HISTORY_PAGE_SIZE`, `HistoryPage`, `HistoryAuthCtx`, `createHistoryAuthCtx` for `assistant`. |
| `bootstrap` | 1 | 1758 | 12 | 215 | Inference: exports `ChannelEntry`, `AttributedCounter`, `getSessionId`, `regenerateSessionId` for `bootstrap`. |
| `bridge` | 31 | 12613 | 285 | 164 | Inference: remote bridge, remote session, and cross-process coordination support. |
| `buddy` | 6 | 1298 | 49 | 53 | Inference: exports `Roll`, `roll`, `rollWithSeed`, `companionUserId` for `buddy`. |
| `cli` | 6 | 7193 | 41 | 19 | Inference: exports `cliError`, `cliOk`, `ndjsonSafeStringify`, `joinPromptValues` for `cli`. |
| `cli/handlers` | 6 | 1918 | 41 | 32 | Inference: exports `agentsHandler`, `installOAuthTokens`, `authLogin`, `authStatus` for `cli/handlers`. |
| `cli/transports` | 7 | 3242 | 71 | 18 | Inference: exports `CCRInitFailReason`, `CCRInitError`, `StreamAccumulatorState`, `createStreamAccumulator` for `cli/transports`. |
| `commands` | 15 | 5586 | 99 | 24 | Inference: slash command implementations and command-support modules. |
| `commands/add-dir` | 3 | 246 | 10 | 5 | Inference: slash command implementations and command-support modules. |
| `commands/agents` | 2 | 21 | 4 | 2 | Inference: slash command implementations and command-support modules. |
| `commands/branch` | 2 | 310 | 8 | 3 | Inference: slash command implementations and command-support modules. |
| `commands/bridge` | 2 | 534 | 17 | 2 | Inference: slash command implementations and command-support modules. |
| `commands/btw` | 2 | 255 | 13 | 2 | Inference: slash command implementations and command-support modules. |
| `commands/chrome` | 2 | 297 | 16 | 2 | Inference: slash command implementations and command-support modules. |
| `commands/clear` | 4 | 421 | 10 | 4 | Inference: slash command implementations and command-support modules. |
| `commands/color` | 2 | 109 | 6 | 2 | Inference: slash command implementations and command-support modules. |
| `commands/compact` | 2 | 302 | 11 | 2 | Inference: slash command implementations and command-support modules. |
| `commands/config` | 2 | 17 | 4 | 2 | Inference: slash command implementations and command-support modules. |
| `commands/context` | 3 | 412 | 18 | 5 | Inference: slash command implementations and command-support modules. |
| `commands/copy` | 2 | 385 | 15 | 4 | Inference: slash command implementations and command-support modules. |
| `commands/cost` | 2 | 47 | 5 | 2 | Inference: slash command implementations and command-support modules. |
| `commands/desktop` | 2 | 34 | 6 | 2 | Inference: slash command implementations and command-support modules. |
| `commands/diff` | 2 | 16 | 3 | 2 | Inference: slash command implementations and command-support modules. |
| `commands/doctor` | 2 | 18 | 5 | 2 | Inference: slash command implementations and command-support modules. |
| `commands/effort` | 2 | 195 | 13 | 4 | Inference: slash command implementations and command-support modules. |
| `commands/exit` | 2 | 44 | 6 | 2 | Inference: slash command implementations and command-support modules. |
| `commands/export` | 2 | 101 | 8 | 4 | Inference: slash command implementations and command-support modules. |
| `commands/extra-usage` | 4 | 181 | 12 | 5 | Inference: slash command implementations and command-support modules. |
| `commands/fast` | 2 | 294 | 15 | 3 | Inference: slash command implementations and command-support modules. |
| `commands/feedback` | 2 | 50 | 6 | 3 | Inference: slash command implementations and command-support modules. |
| `commands/files` | 2 | 31 | 5 | 2 | Inference: slash command implementations and command-support modules. |
| `commands/heapdump` | 2 | 29 | 4 | 2 | Inference: slash command implementations and command-support modules. |
| `commands/help` | 2 | 20 | 4 | 2 | Inference: slash command implementations and command-support modules. |
| `commands/hooks` | 2 | 23 | 4 | 2 | Inference: slash command implementations and command-support modules. |
| `commands/ide` | 2 | 656 | 15 | 3 | Inference: slash command implementations and command-support modules. |
| `commands/install-github-app` | 14 | 2352 | 65 | 14 | Inference: slash command implementations and command-support modules. |
| `commands/install-slack-app` | 2 | 42 | 5 | 2 | Inference: slash command implementations and command-support modules. |
| `commands/keybindings` | 2 | 66 | 5 | 2 | Inference: slash command implementations and command-support modules. |
| `commands/login` | 2 | 117 | 6 | 3 | Inference: slash command implementations and command-support modules. |
| `commands/logout` | 2 | 91 | 7 | 4 | Inference: slash command implementations and command-support modules. |
| `commands/mcp` | 4 | 642 | 11 | 4 | Inference: slash command implementations and command-support modules. |
| `commands/memory` | 2 | 99 | 7 | 2 | Inference: slash command implementations and command-support modules. |
| `commands/mobile` | 2 | 284 | 13 | 2 | Inference: slash command implementations and command-support modules. |
| `commands/model` | 2 | 312 | 16 | 2 | Inference: slash command implementations and command-support modules. |
| `commands/output-style` | 2 | 17 | 4 | 2 | Inference: slash command implementations and command-support modules. |
| `commands/passes` | 2 | 45 | 5 | 2 | Inference: slash command implementations and command-support modules. |
| `commands/permissions` | 2 | 20 | 4 | 2 | Inference: slash command implementations and command-support modules. |
| `commands/plan` | 2 | 132 | 5 | 2 | Inference: slash command implementations and command-support modules. |
| `commands/plugin` | 17 | 7575 | 123 | 26 | Inference: slash command implementations and command-support modules. |
| `commands/pr_comments` | 1 | 50 | 2 | 1 | Inference: slash command implementations and command-support modules. |
| `commands/privacy-settings` | 2 | 71 | 8 | 2 | Inference: slash command implementations and command-support modules. |
| `commands/rate-limit-options` | 2 | 228 | 8 | 2 | Inference: slash command implementations and command-support modules. |
| `commands/registry` | 6 | 703 | 29 | 15 | Inference: slash command implementations and command-support modules. |
| `commands/release-notes` | 2 | 61 | 5 | 2 | Inference: slash command implementations and command-support modules. |
| `commands/reload-plugins` | 2 | 79 | 5 | 2 | Inference: slash command implementations and command-support modules. |
| `commands/remote-env` | 2 | 21 | 5 | 2 | Inference: slash command implementations and command-support modules. |
| `commands/remote-setup` | 3 | 388 | 26 | 9 | Inference: slash command implementations and command-support modules. |
| `commands/rename` | 3 | 166 | 5 | 3 | Inference: slash command implementations and command-support modules. |
| `commands/resume` | 2 | 286 | 14 | 3 | Inference: slash command implementations and command-support modules. |
| `commands/review` | 4 | 482 | 16 | 7 | Inference: slash command implementations and command-support modules. |
| `commands/rewind` | 2 | 26 | 4 | 2 | Inference: slash command implementations and command-support modules. |
| `commands/sandbox-toggle` | 2 | 132 | 6 | 2 | Inference: slash command implementations and command-support modules. |
| `commands/session` | 2 | 155 | 14 | 2 | Inference: slash command implementations and command-support modules. |
| `commands/skills` | 2 | 17 | 4 | 2 | Inference: slash command implementations and command-support modules. |
| `commands/stats` | 2 | 16 | 4 | 2 | Inference: slash command implementations and command-support modules. |
| `commands/status` | 2 | 19 | 4 | 2 | Inference: slash command implementations and command-support modules. |
| `commands/stickers` | 2 | 27 | 4 | 2 | Inference: slash command implementations and command-support modules. |
| `commands/tag` | 2 | 226 | 8 | 2 | Inference: slash command implementations and command-support modules. |
| `commands/tasks` | 2 | 18 | 4 | 2 | Inference: slash command implementations and command-support modules. |
| `commands/terminalSetup` | 2 | 553 | 16 | 8 | Inference: slash command implementations and command-support modules. |
| `commands/theme` | 2 | 66 | 6 | 2 | Inference: slash command implementations and command-support modules. |
| `commands/thinkback` | 2 | 566 | 16 | 3 | Inference: slash command implementations and command-support modules. |
| `commands/thinkback-play` | 2 | 60 | 8 | 2 | Inference: slash command implementations and command-support modules. |
| `commands/upgrade` | 2 | 53 | 5 | 2 | Inference: slash command implementations and command-support modules. |
| `commands/usage` | 2 | 15 | 3 | 2 | Inference: slash command implementations and command-support modules. |
| `commands/vim` | 2 | 49 | 5 | 2 | Inference: slash command implementations and command-support modules. |
| `commands/voice` | 2 | 170 | 7 | 2 | Inference: slash command implementations and command-support modules. |
| `components` | 113 | 24266 | 682 | 198 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `components/agents` | 13 | 3021 | 89 | 24 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `components/agents/new-agent-creation` | 1 | 96 | 5 | 1 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `components/agents/new-agent-creation/wizard-steps` | 12 | 1407 | 25 | 12 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `components/ClaudeCodeHint` | 1 | 77 | 5 | 1 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `components/CustomSelect` | 10 | 3019 | 55 | 21 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `components/design-system` | 16 | 2238 | 72 | 25 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `components/DesktopUpsell` | 1 | 170 | 12 | 3 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `components/diff` | 3 | 953 | 15 | 3 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `components/FeedbackSurvey` | 9 | 1372 | 73 | 12 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `components/grove` | 1 | 462 | 12 | 3 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `components/HelpV2` | 3 | 286 | 7 | 3 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `components/HighlightedCode` | 1 | 192 | 6 | 1 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `components/hooks` | 6 | 1244 | 38 | 6 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `components/LogoV2` | 15 | 2482 | 92 | 31 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `components/LspRecommendation` | 1 | 87 | 5 | 1 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `components/ManagedSettingsSecurityDialog` | 2 | 292 | 11 | 6 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `components/mcp` | 12 | 3872 | 82 | 22 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `components/mcp/utils` | 1 | 48 | 3 | 3 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `components/memory` | 2 | 481 | 14 | 3 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `components/messages` | 33 | 5509 | 134 | 45 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `components/messages/UserToolResultMessage` | 8 | 507 | 14 | 8 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `components/Passes` | 1 | 183 | 7 | 1 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `components/permissions` | 15 | 2728 | 83 | 26 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `components/permissions/AskUserQuestionPermissionRequest` | 7 | 2162 | 58 | 10 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `components/permissions/BashPermissionRequest` | 2 | 627 | 14 | 3 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `components/permissions/ComputerUseApproval` | 1 | 440 | 12 | 1 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `components/permissions/EnterPlanModePermissionRequest` | 1 | 121 | 2 | 1 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `components/permissions/ExitPlanModePermissionRequest` | 1 | 767 | 12 | 4 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `components/permissions/FileEditPermissionRequest` | 1 | 181 | 6 | 1 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `components/permissions/FilePermissionDialog` | 5 | 818 | 42 | 19 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `components/permissions/FilesystemPermissionRequest` | 1 | 114 | 3 | 1 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `components/permissions/FileWritePermissionRequest` | 2 | 248 | 9 | 2 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `components/permissions/NotebookEditPermissionRequest` | 2 | 399 | 10 | 2 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `components/permissions/PowerShellPermissionRequest` | 2 | 324 | 8 | 3 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `components/permissions/rules` | 8 | 2372 | 52 | 10 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `components/permissions/SedEditPermissionRequest` | 1 | 229 | 5 | 1 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `components/permissions/SkillPermissionRequest` | 1 | 368 | 3 | 1 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `components/permissions/WebFetchPermissionRequest` | 1 | 257 | 2 | 1 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `components/PromptInput` | 21 | 5161 | 125 | 33 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `components/sandbox` | 5 | 695 | 16 | 5 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `components/Settings` | 4 | 2573 | 36 | 5 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `components/shell` | 4 | 374 | 15 | 9 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `components/skills` | 1 | 236 | 9 | 1 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `components/Spinner` | 12 | 1469 | 57 | 25 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `components/StructuredDiff` | 2 | 523 | 18 | 11 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `components/tasks` | 12 | 3938 | 76 | 19 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `components/teams` | 2 | 793 | 16 | 2 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `components/TrustDialog` | 2 | 534 | 22 | 9 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `components/ui` | 3 | 510 | 14 | 6 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `components/wizard` | 5 | 321 | 14 | 12 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `constants` | 21 | 2648 | 134 | 161 | Inference: exports `API_IMAGE_MAX_BASE64_SIZE`, `IMAGE_TARGET_RAW_SIZE`, `IMAGE_MAX_WIDTH`, `IMAGE_MAX_HEIGHT` for `constants`. |
| `context` | 9 | 1004 | 73 | 36 | Inference: exports `FpsMetricsProvider`, `useFpsMetrics`, `MailboxProvider`, `useMailbox` for `context`. |
| `coordinator` | 1 | 369 | 7 | 4 | Inference: exports `isCoordinatorMode`, `matchSessionMode`, `getCoordinatorUserContext`, `getCoordinatorSystemPrompt` for `coordinator`. |
| `entrypoints` | 5 | 1437 | 39 | 44 | Inference: exports `SDKControlRequest`, `SDKControlResponse`, `Settings`, `ForkSessionOptions` for `entrypoints`. |
| `entrypoints/sdk` | 3 | 2614 | 27 | 184 | Inference: exports `JSONRPCMessagePlaceholder`, `SDKHookCallbackMatcherSchema`, `SDKControlInitializeRequestSchema`, `SDKControlInitializeResponseSchema` for `entrypoints/sdk`. |
| `hooks` | 83 | 16476 | 498 | 151 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `hooks/notifs` | 16 | 1342 | 65 | 16 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `hooks/toolPermission` | 2 | 626 | 24 | 13 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `hooks/toolPermission/handlers` | 3 | 760 | 22 | 6 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `ink` | 43 | 13306 | 308 | 224 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `ink/components` | 18 | 2228 | 86 | 38 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `ink/events` | 10 | 797 | 51 | 14 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `ink/hooks` | 12 | 677 | 53 | 15 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `ink/layout` | 4 | 563 | 37 | 40 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `ink/termio` | 9 | 2271 | 86 | 111 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `keybindings` | 14 | 3159 | 100 | 58 | Inference: exports `DEFAULT_BINDINGS`, `KeybindingProvider`, `useKeybindingContext`, `useOptionalKeybindingContext` for `keybindings`. |
| `memdir` | 8 | 1736 | 62 | 48 | Inference: exports `RelevantMemory`, `findRelevantMemories`, `ENTRYPOINT_NAME`, `MAX_ENTRYPOINT_LINES` for `memdir`. |
| `migrations` | 11 | 603 | 14 | 11 | Inference: exports `migrateAutoUpdatesToSettings`, `migrateBypassPermissionsAcceptedToSettings`, `migrateEnableAllProjectMcpServersToSettings`, `migrateFennecToOpus` for `migrations`. |
| `moreright` | 1 | 25 | 11 | 1 | Inference: exports `useMoreRight` for `moreright`. |
| `native-ts/color-diff` | 1 | 999 | 12 | 10 | Inference: exports `Hunk`, `SyntaxTheme`, `NativeModule`, `ColorDiff` for `native-ts/color-diff`. |
| `native-ts/file-index` | 1 | 370 | 12 | 6 | Inference: exports `SearchResult`, `FileIndex`, `yieldToEventLoop`, `CHUNK_MS` for `native-ts/file-index`. |
| `native-ts/yoga-layout` | 2 | 2712 | 24 | 57 | Inference: exports `Align`, `Align`, `BoxSizing`, `BoxSizing` for `native-ts/yoga-layout`. |
| `outputStyles` | 1 | 98 | 3 | 2 | Inference: extension, plugin, skill, or output-style system support. |
| `plugins` | 1 | 159 | 9 | 7 | Inference: extension, plugin, skill, or output-style system support. |
| `plugins/bundled` | 1 | 23 | 1 | 1 | Inference: extension, plugin, skill, or output-style system support. |
| `query` | 4 | 652 | 17 | 8 | Inference: exports `QueryConfig`, `buildQueryConfig`, `QueryDeps`, `productionDeps` for `query`. |
| `remote` | 4 | 1127 | 46 | 14 | Inference: remote bridge, remote session, and cross-process coordination support. |
| `schemas` | 1 | 222 | 12 | 10 | Inference: exports `HookCommandSchema`, `HookMatcherSchema`, `HooksSchema`, `HookCommand` for `schemas`. |
| `screens` | 3 | 5977 | 35 | 5 | Inference: terminal UI, Ink rendering, and React hook surfaces. |
| `server` | 3 | 358 | 21 | 11 | Inference: exports `DirectConnectError`, `createDirectConnectSession`, `DirectConnectConfig`, `DirectConnectCallbacks` for `server`. |
| `services` | 16 | 4906 | 141 | 87 | Inference: service-layer clients, integrations, and runtime support. |
| `services/AgentSummary` | 1 | 179 | 12 | 1 | Inference: service-layer clients, integrations, and runtime support. |
| `services/analytics` | 9 | 4040 | 85 | 68 | Inference: service-layer clients, integrations, and runtime support. |
| `services/api` | 20 | 10477 | 182 | 152 | Inference: service-layer clients, integrations, and runtime support. |
| `services/autoDream` | 4 | 550 | 21 | 9 | Inference: service-layer clients, integrations, and runtime support. |
| `services/compact` | 11 | 3960 | 76 | 72 | Inference: service-layer clients, integrations, and runtime support. |
| `services/extractMemories` | 2 | 769 | 15 | 6 | Inference: service-layer clients, integrations, and runtime support. |
| `services/lsp` | 7 | 2460 | 65 | 25 | Inference: service-layer clients, integrations, and runtime support. |
| `services/MagicDocs` | 2 | 381 | 16 | 5 | Inference: service-layer clients, integrations, and runtime support. |
| `services/mcp` | 23 | 12310 | 201 | 200 | Inference: service-layer clients, integrations, and runtime support. |
| `services/oauth` | 5 | 1051 | 35 | 19 | Inference: service-layer clients, integrations, and runtime support. |
| `services/plugins` | 3 | 1616 | 28 | 26 | Inference: service-layer clients, integrations, and runtime support. |
| `services/policyLimits` | 2 | 690 | 15 | 13 | Inference: service-layer clients, integrations, and runtime support. |
| `services/PromptSuggestion` | 2 | 1514 | 24 | 19 | Inference: service-layer clients, integrations, and runtime support. |
| `services/remoteManagedSettings` | 5 | 950 | 29 | 22 | Inference: service-layer clients, integrations, and runtime support. |
| `services/SessionMemory` | 3 | 1026 | 36 | 29 | Inference: service-layer clients, integrations, and runtime support. |
| `services/settingsSync` | 2 | 648 | 20 | 10 | Inference: service-layer clients, integrations, and runtime support. |
| `services/teamMemorySync` | 5 | 2167 | 45 | 28 | Inference: service-layer clients, integrations, and runtime support. |
| `services/tips` | 3 | 761 | 18 | 6 | Inference: service-layer clients, integrations, and runtime support. |
| `services/tools` | 4 | 3113 | 34 | 9 | Inference: service-layer clients, integrations, and runtime support. |
| `services/toolUseSummary` | 1 | 112 | 5 | 2 | Inference: service-layer clients, integrations, and runtime support. |
| `skills` | 3 | 1350 | 28 | 25 | Inference: extension, plugin, skill, or output-style system support. |
| `skills/bundled` | 17 | 2716 | 85 | 19 | Inference: extension, plugin, skill, or output-style system support. |
| `startup` | 79 | 5028 | 199 | 102 | Inference: exports `processPendingAgentMemorySnapshotUpdate`, `registerAntMiscCommands`, `registerAntVersionCommands`, `launchAssistantViewerSession` for `startup`. |
| `state` | 6 | 1190 | 46 | 31 | Inference: exports `AppState`, `AppStateStore`, `CompletionBoundary`, `getDefaultAppState` for `state`. |
| `tasks` | 4 | 707 | 23 | 13 | Inference: exports `LocalMainSessionTaskState`, `registerMainSessionTask`, `completeMainSessionTask`, `foregroundMainSessionTask` for `tasks`. |
| `tasks/DreamTask` | 1 | 157 | 11 | 9 | Inference: exports `DreamTurn`, `DreamPhase`, `DreamTaskState`, `isDreamTask` for `tasks/DreamTask`. |
| `tasks/InProcessTeammateTask` | 2 | 246 | 13 | 12 | Inference: exports `InProcessTeammateTask`, `requestTeammateShutdown`, `appendTeammateMessage`, `injectUserMessageToTeammate` for `tasks/InProcessTeammateTask`. |
| `tasks/LocalAgentTask` | 1 | 682 | 12 | 28 | Inference: exports `ToolActivity`, `AgentProgress`, `ProgressTracker`, `createProgressTracker` for `tasks/LocalAgentTask`. |
| `tasks/LocalShellTask` | 3 | 639 | 18 | 15 | Inference: exports `BashTaskKind`, `LocalShellTaskState`, `isLocalShellTask`, `killTask` for `tasks/LocalShellTask`. |
| `tasks/RemoteAgentTask` | 1 | 855 | 12 | 15 | Inference: exports `RemoteAgentTaskState`, `RemoteTaskType`, `AutofixPrRemoteTaskMetadata`, `RemoteTaskMetadata` for `tasks/RemoteAgentTask`. |
| `tools` | 1 | 40 | 2 | 2 | Inference: model-callable tool implementations, prompts, permissions, and tool UI. |
| `tools/AgentTool` | 14 | 6072 | 118 | 89 | Inference: model-callable tool implementations, prompts, permissions, and tool UI. |
| `tools/AgentTool/built-in` | 6 | 710 | 25 | 8 | Inference: model-callable tool implementations, prompts, permissions, and tool UI. |
| `tools/AskUserQuestionTool` | 2 | 309 | 17 | 11 | Inference: model-callable tool implementations, prompts, permissions, and tool UI. |
| `tools/BashTool` | 18 | 12411 | 144 | 78 | Inference: model-callable tool implementations, prompts, permissions, and tool UI. |
| `tools/BriefTool` | 5 | 610 | 36 | 17 | Inference: model-callable tool implementations, prompts, permissions, and tool UI. |
| `tools/ConfigTool` | 5 | 809 | 31 | 15 | Inference: model-callable tool implementations, prompts, permissions, and tool UI. |
| `tools/EnterPlanModeTool` | 4 | 329 | 20 | 7 | Inference: model-callable tool implementations, prompts, permissions, and tool UI. |
| `tools/EnterWorktreeTool` | 4 | 177 | 16 | 6 | Inference: model-callable tool implementations, prompts, permissions, and tool UI. |
| `tools/ExitPlanModeTool` | 4 | 605 | 19 | 11 | Inference: model-callable tool implementations, prompts, permissions, and tool UI. |
| `tools/ExitWorktreeTool` | 4 | 386 | 16 | 6 | Inference: model-callable tool implementations, prompts, permissions, and tool UI. |
| `tools/FileEditTool` | 6 | 1812 | 50 | 36 | Inference: model-callable tool implementations, prompts, permissions, and tool UI. |
| `tools/FileReadTool` | 5 | 1602 | 43 | 28 | Inference: model-callable tool implementations, prompts, permissions, and tool UI. |
| `tools/FileWriteTool` | 3 | 856 | 28 | 14 | Inference: model-callable tool implementations, prompts, permissions, and tool UI. |
| `tools/GlobTool` | 3 | 267 | 19 | 9 | Inference: model-callable tool implementations, prompts, permissions, and tool UI. |
| `tools/GrepTool` | 3 | 795 | 20 | 7 | Inference: model-callable tool implementations, prompts, permissions, and tool UI. |
| `tools/ListMcpResourcesTool` | 3 | 171 | 17 | 7 | Inference: model-callable tool implementations, prompts, permissions, and tool UI. |
| `tools/LSPTool` | 6 | 2005 | 36 | 21 | Inference: model-callable tool implementations, prompts, permissions, and tool UI. |
| `tools/McpAuthTool` | 1 | 215 | 12 | 2 | Inference: model-callable tool implementations, prompts, permissions, and tool UI. |
| `tools/MCPTool` | 4 | 1086 | 30 | 14 | Inference: model-callable tool implementations, prompts, permissions, and tool UI. |
| `tools/NotebookEditTool` | 4 | 587 | 20 | 12 | Inference: model-callable tool implementations, prompts, permissions, and tool UI. |
| `tools/PowerShellTool` | 14 | 8959 | 105 | 45 | Inference: model-callable tool implementations, prompts, permissions, and tool UI. |
| `tools/ReadMcpResourceTool` | 3 | 210 | 17 | 9 | Inference: model-callable tool implementations, prompts, permissions, and tool UI. |
| `tools/registry` | 4 | 427 | 17 | 25 | Inference: model-callable tool implementations, prompts, permissions, and tool UI. |
| `tools/RemoteTriggerTool` | 3 | 192 | 17 | 8 | Inference: model-callable tool implementations, prompts, permissions, and tool UI. |
| `tools/REPLTool` | 2 | 85 | 4 | 4 | Inference: model-callable tool implementations, prompts, permissions, and tool UI. |
| `tools/ScheduleCronTool` | 5 | 543 | 54 | 24 | Inference: model-callable tool implementations, prompts, permissions, and tool UI. |
| `tools/SendMessageTool` | 4 | 997 | 17 | 13 | Inference: model-callable tool implementations, prompts, permissions, and tool UI. |
| `tools/shared` | 2 | 1370 | 24 | 11 | Inference: model-callable tool implementations, prompts, permissions, and tool UI. |
| `tools/SkillTool` | 4 | 1477 | 33 | 22 | Inference: model-callable tool implementations, prompts, permissions, and tool UI. |
| `tools/SleepTool` | 1 | 17 | 3 | 3 | Inference: model-callable tool implementations, prompts, permissions, and tool UI. |
| `tools/SyntheticOutputTool` | 1 | 163 | 12 | 5 | Inference: model-callable tool implementations, prompts, permissions, and tool UI. |
| `tools/TaskCreateTool` | 3 | 195 | 15 | 5 | Inference: model-callable tool implementations, prompts, permissions, and tool UI. |
| `tools/TaskGetTool` | 3 | 153 | 15 | 5 | Inference: model-callable tool implementations, prompts, permissions, and tool UI. |
| `tools/TaskListTool` | 3 | 166 | 15 | 5 | Inference: model-callable tool implementations, prompts, permissions, and tool UI. |
| `tools/TaskOutputTool` | 2 | 584 | 13 | 4 | Inference: model-callable tool implementations, prompts, permissions, and tool UI. |
| `tools/TaskStopTool` | 3 | 179 | 19 | 6 | Inference: model-callable tool implementations, prompts, permissions, and tool UI. |
| `tools/TaskUpdateTool` | 3 | 484 | 15 | 5 | Inference: model-callable tool implementations, prompts, permissions, and tool UI. |
| `tools/TeamCreateTool` | 4 | 359 | 15 | 6 | Inference: model-callable tool implementations, prompts, permissions, and tool UI. |
| `tools/TeamDeleteTool` | 4 | 175 | 16 | 7 | Inference: model-callable tool implementations, prompts, permissions, and tool UI. |
| `tools/testing` | 1 | 73 | 12 | 1 | Inference: model-callable tool implementations, prompts, permissions, and tool UI. |
| `tools/TodoWriteTool` | 3 | 300 | 15 | 5 | Inference: model-callable tool implementations, prompts, permissions, and tool UI. |
| `tools/ToolSearchTool` | 3 | 593 | 23 | 10 | Inference: model-callable tool implementations, prompts, permissions, and tool UI. |
| `tools/WebFetchTool` | 5 | 1131 | 33 | 18 | Inference: model-callable tool implementations, prompts, permissions, and tool UI. |
| `tools/WebSearchTool` | 3 | 569 | 19 | 10 | Inference: model-callable tool implementations, prompts, permissions, and tool UI. |
| `types` | 7 | 2071 | 75 | 117 | Inference: exports `LocalCommandResult`, `PromptCommand`, `LocalCommandCall`, `LocalCommandModule` for `types`. |
| `types/generated/events_mono/claude_code/v1` | 1 | 865 | 12 | 8 | Inference: exports `GitHubActionsMetadata`, `EnvironmentMetadata`, `SlackContext`, `ClaudeCodeInternalEvent` for `types/generated/events_mono/claude_code/v1`. |
| `types/generated/events_mono/common/v1` | 1 | 100 | 12 | 2 | Inference: exports `PublicApiAuth`, `PublicApiAuth` for `types/generated/events_mono/common/v1`. |
| `types/generated/events_mono/growthbook/v1` | 1 | 223 | 12 | 2 | Inference: exports `GrowthbookExperimentEvent`, `GrowthbookExperimentEvent` for `types/generated/events_mono/growthbook/v1`. |
| `types/generated/google/protobuf` | 1 | 187 | 12 | 2 | Inference: exports `Timestamp`, `Timestamp` for `types/generated/google/protobuf`. |
| `upstreamproxy` | 2 | 740 | 23 | 9 | Inference: exports `encodeChunk`, `decodeChunk`, `UpstreamProxyRelay`, `startUpstreamProxyRelay` for `upstreamproxy`. |
| `utils` | 298 | 90759 | 2229 | 2030 | Inference: shared utilities and cross-cutting runtime helpers. |
| `utils/background/remote` | 2 | 333 | 12 | 11 | Inference: shared utilities and cross-cutting runtime helpers. |
| `utils/bash` | 15 | 12093 | 153 | 74 | Inference: shared utilities and cross-cutting runtime helpers. |
| `utils/bash/specs` | 8 | 213 | 14 | 8 | Inference: shared utilities and cross-cutting runtime helpers. |
| `utils/claudeInChrome` | 7 | 2337 | 77 | 40 | Inference: shared utilities and cross-cutting runtime helpers. |
| `utils/computerUse` | 15 | 2161 | 104 | 34 | Inference: shared utilities and cross-cutting runtime helpers. |
| `utils/deepLink` | 6 | 1388 | 44 | 17 | Inference: shared utilities and cross-cutting runtime helpers. |
| `utils/dxt` | 2 | 314 | 16 | 9 | Inference: shared utilities and cross-cutting runtime helpers. |
| `utils/filePersistence` | 2 | 413 | 17 | 6 | Inference: shared utilities and cross-cutting runtime helpers. |
| `utils/git` | 3 | 1075 | 22 | 23 | Inference: shared utilities and cross-cutting runtime helpers. |
| `utils/github` | 1 | 29 | 2 | 2 | Inference: shared utilities and cross-cutting runtime helpers. |
| `utils/hooks` | 17 | 3721 | 127 | 80 | Inference: shared utilities and cross-cutting runtime helpers. |
| `utils/mcp` | 2 | 457 | 15 | 16 | Inference: shared utilities and cross-cutting runtime helpers. |
| `utils/memory` | 2 | 20 | 3 | 3 | Inference: shared utilities and cross-cutting runtime helpers. |
| `utils/messages` | 2 | 386 | 12 | 9 | Inference: shared utilities and cross-cutting runtime helpers. |
| `utils/model` | 16 | 2710 | 118 | 100 | Inference: shared utilities and cross-cutting runtime helpers. |
| `utils/nativeInstaller` | 5 | 3018 | 49 | 53 | Inference: shared utilities and cross-cutting runtime helpers. |
| `utils/permissions` | 24 | 9409 | 202 | 216 | Inference: shared utilities and cross-cutting runtime helpers. |
| `utils/plugins` | 44 | 20521 | 364 | 319 | Inference: shared utilities and cross-cutting runtime helpers. |
| `utils/powershell` | 3 | 2305 | 27 | 45 | Inference: shared utilities and cross-cutting runtime helpers. |
| `utils/processUserInput` | 4 | 1765 | 27 | 9 | Inference: shared utilities and cross-cutting runtime helpers. |
| `utils/sandbox` | 2 | 997 | 13 | 19 | Inference: shared utilities and cross-cutting runtime helpers. |
| `utils/secureStorage` | 6 | 629 | 35 | 15 | Inference: shared utilities and cross-cutting runtime helpers. |
| `utils/settings` | 16 | 4035 | 105 | 103 | Inference: shared utilities and cross-cutting runtime helpers. |
| `utils/settings/mdm` | 3 | 527 | 26 | 21 | Inference: shared utilities and cross-cutting runtime helpers. |
| `utils/shell` | 10 | 3069 | 57 | 37 | Inference: shared utilities and cross-cutting runtime helpers. |
| `utils/skills` | 1 | 311 | 12 | 5 | Inference: shared utilities and cross-cutting runtime helpers. |
| `utils/suggestions` | 5 | 1213 | 49 | 33 | Inference: shared utilities and cross-cutting runtime helpers. |
| `utils/swarm` | 13 | 4486 | 93 | 93 | Inference: shared utilities and cross-cutting runtime helpers. |
| `utils/swarm/backends` | 9 | 3062 | 97 | 56 | Inference: shared utilities and cross-cutting runtime helpers. |
| `utils/task` | 5 | 1223 | 41 | 33 | Inference: shared utilities and cross-cutting runtime helpers. |
| `utils/telemetry` | 9 | 4044 | 86 | 74 | Inference: shared utilities and cross-cutting runtime helpers. |
| `utils/teleport` | 4 | 955 | 29 | 33 | Inference: shared utilities and cross-cutting runtime helpers. |
| `utils/todo` | 1 | 18 | 5 | 4 | Inference: shared utilities and cross-cutting runtime helpers. |
| `utils/ultraplan` | 2 | 476 | 21 | 13 | Inference: shared utilities and cross-cutting runtime helpers. |
| `vim` | 5 | 1513 | 51 | 39 | Inference: exports `resolveMotion`, `isInclusiveMotion`, `isLinewiseMotion`, `OperatorContext` for `vim`. |
| `voice` | 1 | 54 | 3 | 3 | Inference: exports `isVoiceGrowthBookEnabled`, `hasVoiceAuth`, `isVoiceModeEnabled` for `voice`. |

## Directories

### `(root)`

- Files: 18
- Lines: 8429
- Important anchors: 157
- Public surface entries: 204
- Role: Inference: root-level startup, registries, query loop, and shared core modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/main.tsx` | 2140 | 2 | line 51 `getTeammateUtils`; line 52 `getTeammatePromptAddendum`; line 53 `getTeammateModeSnapshot` | Inference: full CLI startup and runtime orchestration facade. |
| `restored-src/src/query.ts` | 1729 | 1 | line 11 `AutoCompactTrackingState`; line 15 `reactiveCompact`; line 18 `contextCollapse` | Inference: React component or UI helper for (root). |
| `restored-src/src/QueryEngine.ts` | 1295 | 2 | line 51 `FileHistoryState`; line 57 `FileStateCache`; line 69 `ProcessUserInputContext` | Inference: tool implementation, tool UI, or tool registry support for (root). |
| `restored-src/src/Tool.ts` | 792 | 29 | line 15 `ToolInputJSONSchema`; line 90 `QueryChainTracking`; line 95 `ValidationResult` | Inference: tool implementation, tool UI, or tool registry support for (root). |
| `restored-src/src/setup.ts` | 477 | 1 | line 6 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 56 `setup`; line 354 `setImmediate` | Inference: exports `setup` for (root). |
| `restored-src/src/history.ts` | 464 | 9 | line 19 `MAX_HISTORY_ITEMS`; line 25 `StoredPastedContent`; line 47 `getPastedTextRefNumLines` | Inference: exports `getPastedTextRefNumLines`, `formatPastedTextRef`, `formatImageRef`, `parseReferences` for (root). |
| `restored-src/src/interactiveHelpers.tsx` | 365 | 8 | line 32 `completeOnboarding`; line 39 `showDialog`; line 41 `done` | Inference: Ink/React UI surface for (root). |
| `restored-src/src/cost-tracker.ts` | 323 | 24 | line 32 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 71 `StoredCostState`; line 87 `getStoredSessionCosts` | Inference: exports `addToTotalLinesChanged`, `formatCost`, `getModelUsage`, `getTotalAPIDuration` for (root). |
| `restored-src/src/context.ts` | 189 | 5 | line 20 `MAX_STATUS_CHARS`; line 23 `systemPromptInjection`; line 25 `getSystemPromptInjection` | Inference: exports `getSystemPromptInjection`, `setSystemPromptInjection`, `getGitStatus`, `getSystemContext` for (root). |
| `restored-src/src/dialogLaunchers.tsx` | 132 | 7 | line 23 `ResumeConversationProps`; line 29 `launchSnapshotUpdateDialog`; line 44 `launchInvalidSettingsDialog` | Inference: Ink/React UI surface for (root). |
| `restored-src/src/commands.ts` | 129 | 26 | line 17 `clearSkillIndexCache`; line 34 `getCommandName`; line 35 `meetsAvailabilityRequirement` | Inference: command registry facade and command loading coordination. |
| `restored-src/src/Task.ts` | 125 | 11 | line 6 `TaskType`; line 15 `TaskStatus`; line 27 `isTerminalTaskStatus` | Inference: exports `TaskType`, `TaskStatus`, `isTerminalTaskStatus`, `TaskHandle` for (root). |
| `restored-src/src/ink.ts` | 85 | 55 | line 10 `RenderOptions`; line 14 `withTheme`; line 18 `render` | Inference: Ink/React UI surface for (root). |
| `restored-src/src/projectOnboardingState.ts` | 83 | 6 | line 11 `Step`; line 19 `getSteps`; line 43 `isProjectOnboardingComplete` | Inference: exports `Step`, `getSteps`, `isProjectOnboardingComplete`, `maybeMarkProjectOnboardingComplete` for (root). |
| `restored-src/src/tasks.ts` | 39 | 2 | line 9 `LocalWorkflowTask`; line 12 `MonitorMcpTask`; line 22 `getAllTasks` | Inference: exports `getAllTasks`, `getTaskByType` for (root). |
| `restored-src/src/costHook.ts` | 22 | 1 | line 6 `useCostSummary`; line 9 `useEffect`; line 10 `f` | Inference: React component or UI helper for (root). |
| `restored-src/src/replLauncher.tsx` | 22 | 1 | line 7 `AppWrapperProps`; line 8 `getFpsMetrics`; line 12 `launchRepl` | Inference: Ink/React UI surface for (root). |
| `restored-src/src/tools.ts` | 18 | 14 | line 14 `ToolPreset`; line 16 `filterToolsByDenyRules`; line 17 `getTools` | Inference: tool registry facade and tool pool composition entry. |

### `assistant`

- Files: 1
- Lines: 87
- Important anchors: 9
- Public surface entries: 6
- Role: Inference: exports `HISTORY_PAGE_SIZE`, `HistoryPage`, `HistoryAuthCtx`, `createHistoryAuthCtx` for `assistant`.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/assistant/sessionHistory.ts` | 87 | 6 | line 7 `HISTORY_PAGE_SIZE`; line 9 `HistoryPage`; line 18 `SessionEventsResponse` | Inference: exports `HISTORY_PAGE_SIZE`, `HistoryPage`, `HistoryAuthCtx`, `createHistoryAuthCtx` for assistant. |

### `bootstrap`

- Files: 1
- Lines: 1758
- Important anchors: 12
- Public surface entries: 215
- Role: Inference: exports `ChannelEntry`, `AttributedCounter`, `getSessionId`, `regenerateSessionId` for `bootstrap`.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/bootstrap/state.ts` | 1758 | 215 | line 37 `ChannelEntry`; line 41 `AttributedCounter`; line 431 `getSessionId` | Inference: tool implementation, tool UI, or tool registry support for bootstrap. |

### `bridge`

- Files: 31
- Lines: 12613
- Important anchors: 285
- Public surface entries: 164
- Role: Inference: remote bridge, remote session, and cross-process coordination support.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/bridge/bridgeMain.ts` | 2999 | 10 | line 59 `BackoffConfig`; line 72 `DEFAULT_BACKOFF`; line 82 `STATUS_UPDATE_INTERVAL_MS` | Inference: remote bridge or remote session support for bridge. |
| `restored-src/src/bridge/replBridge.ts` | 2406 | 9 | line 13 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 36 `ReplBridgeTransport`; line 70 `ReplBridgeHandle` | Inference: remote bridge or remote session support for bridge. |
| `restored-src/src/bridge/remoteBridgeCore.ts` | 1008 | 5 | line 35 `ReplBridgeTransport`; line 44 `EnvLessBridgeConfig`; line 74 `ANTHROPIC_VERSION` | Inference: remote bridge or remote session support for bridge. |
| `restored-src/src/bridge/initReplBridge.ts` | 569 | 2 | line 75 `InitBridgeOptions`; line 110 `initReplBridge`; line 314 `patch` | Inference: remote bridge or remote session support for bridge. |
| `restored-src/src/bridge/sessionRunner.ts` | 550 | 4 | line 16 `MAX_ACTIVITIES`; line 17 `MAX_STDERR_LINES`; line 24 `safeFilenameId` | Inference: remote bridge or remote session support for bridge. |
| `restored-src/src/bridge/bridgeApi.ts` | 539 | 5 | line 6 `BridgeApiClient`; line 7 `BridgeConfig`; line 12 `BridgeApiDeps` | Inference: remote bridge or remote session support for bridge. |
| `restored-src/src/bridge/bridgeUI.ts` | 530 | 1 | line 17 `StatusState`; line 30 `QR_OPTIONS`; line 37 `generateQr` | Inference: remote bridge or remote session support for bridge. |
| `restored-src/src/bridge/bridgeMessaging.ts` | 461 | 10 | line 36 `isSDKMessage`; line 46 `isSDKControlResponse`; line 59 `isSDKControlRequest` | Inference: remote bridge or remote session support for bridge. |
| `restored-src/src/bridge/createSession.ts` | 384 | 4 | line 7 `GitSource`; line 13 `GitOutcome`; line 20 `SessionEvent` | Inference: remote bridge or remote session support for bridge. |
| `restored-src/src/bridge/replBridgeTransport.ts` | 370 | 3 | line 23 `ReplBridgeTransport`; line 24 `write`; line 25 `writeBatch` | Inference: remote bridge or remote session support for bridge. |
| `restored-src/src/bridge/types.ts` | 262 | 19 | line 18 `WorkData`; line 23 `WorkResponse`; line 33 `WorkSecret` | Inference: remote bridge or remote session support for bridge. |
| `restored-src/src/bridge/jwtUtils.ts` | 256 | 3 | line 8 `formatDuration`; line 21 `decodeJwtPayload`; line 38 `decodeJwtExpiry` | Inference: remote bridge or remote session support for bridge. |
| `restored-src/src/bridge/bridgePointer.ts` | 210 | 7 | line 19 `MAX_WORKTREE_FANOUT`; line 40 `BRIDGE_POINTER_TTL_MS`; line 42 `BridgePointerSchema` | Inference: remote bridge or remote session support for bridge. |
| `restored-src/src/bridge/trustedDevice.ts` | 210 | 4 | line 33 `TRUSTED_DEVICE_GATE`; line 35 `isGateEnabled`; line 45 `readStoredToken` | Inference: remote bridge or remote session support for bridge. |
| `restored-src/src/bridge/bridgeEnabled.ts` | 202 | 8 | line 28 `isBridgeEnabled`; line 50 `isBridgeEnabledBlocking`; line 70 `getBridgeDisabledReason` | Inference: remote bridge or remote session support for bridge. |
| `restored-src/src/bridge/inboundAttachments.ts` | 175 | 5 | line 25 `DOWNLOAD_TIMEOUT_MS`; line 27 `debug`; line 31 `attachmentSchema` | Inference: remote bridge or remote session support for bridge. |
| `restored-src/src/bridge/codeSessionApi.ts` | 168 | 3 | line 16 `ANTHROPIC_VERSION`; line 18 `oauthHeaders`; line 26 `createCodeSession` | Inference: remote bridge or remote session support for bridge. |
| `restored-src/src/bridge/envLessBridgeConfig.ts` | 165 | 5 | line 7 `EnvLessBridgeConfig`; line 44 `DEFAULT_ENV_LESS_BRIDGE_CONFIG`; line 62 `envLessBridgeConfigSchema` | Inference: remote bridge or remote session support for bridge. |
| `restored-src/src/bridge/bridgeStatusUtil.ts` | 163 | 17 | line 10 `StatusState`; line 18 `TOOL_DISPLAY_EXPIRY_MS`; line 21 `SHIMMER_INTERVAL_MS` | Inference: remote bridge or remote session support for bridge. |
| `restored-src/src/bridge/debugUtils.ts` | 141 | 7 | line 2 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 9 `DEBUG_MSG_LIMIT`; line 11 `SECRET_FIELD_NAMES` | Inference: remote bridge or remote session support for bridge. |
| `restored-src/src/bridge/bridgeDebug.ts` | 135 | 6 | line 22 `BridgeFault`; line 38 `BridgeDebugHandle`; line 41 `fireClose` | Inference: remote bridge or remote session support for bridge. |
| `restored-src/src/bridge/workSecret.ts` | 127 | 5 | line 6 `decodeWorkSecret`; line 41 `buildSdkUrl`; line 62 `sameSessionId` | Inference: remote bridge or remote session support for bridge. |
| `restored-src/src/bridge/pollConfig.ts` | 110 | 1 | line 6 `PollIntervalConfig`; line 25 `zeroOrAtLeast100`; line 28 `pollIntervalConfigSchema` | Inference: remote bridge or remote session support for bridge. |
| `restored-src/src/bridge/pollConfigDefaults.ts` | 82 | 2 | line 13 `POLL_INTERVAL_MS_NOT_AT_CAPACITY`; line 30 `POLL_INTERVAL_MS_AT_CAPACITY`; line 38 `MULTISESSION_POLL_INTERVAL_MS_NOT_AT_CAPACITY` | Inference: remote bridge or remote session support for bridge. |
| `restored-src/src/bridge/inboundMessages.ts` | 80 | 2 | line 21 `extractInboundMessageFields`; line 52 `normalizeImageBlocks`; line 75 `isMalformedBase64Image` | Inference: remote bridge or remote session support for bridge. |
| `restored-src/src/bridge/flushGate.ts` | 71 | 1 | line 16 `FlushGate`; line 20 `active`; line 24 `pendingCount` | Inference: remote bridge or remote session support for bridge. |
| `restored-src/src/bridge/sessionIdCompat.ts` | 57 | 3 | line 15 `_isCseShimEnabled`; line 21 `setCseShimGate`; line 38 `toCompatSessionId` | Inference: remote bridge or remote session support for bridge. |
| `restored-src/src/bridge/capacityWake.ts` | 56 | 3 | line 11 `CapacitySignal`; line 13 `CapacityWake`; line 20 `signal` | Inference: remote bridge or remote session support for bridge. |
| `restored-src/src/bridge/bridgeConfig.ts` | 48 | 4 | line 18 `getBridgeTokenOverride`; line 27 `getBridgeBaseUrlOverride`; line 38 `getBridgeAccessToken` | Inference: remote bridge or remote session support for bridge. |
| `restored-src/src/bridge/bridgePermissionCallbacks.ts` | 43 | 3 | line 3 `BridgePermissionResponse`; line 10 `BridgePermissionCallbacks`; line 20 `sendResponse` | Inference: remote bridge or remote session support for bridge. |
| `restored-src/src/bridge/replBridgeHandle.ts` | 36 | 3 | line 16 `handle`; line 18 `setReplBridgeHandle`; line 25 `getReplBridgeHandle` | Inference: remote bridge or remote session support for bridge. |

### `buddy`

- Files: 6
- Lines: 1298
- Important anchors: 49
- Public surface entries: 53
- Role: Inference: exports `Roll`, `roll`, `rollWithSeed`, `companionUserId` for `buddy`.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/buddy/sprites.ts` | 514 | 3 | line 26 `BODIES`; line 443 `HAT_LINES`; line 454 `renderSprite` | Inference: exports `renderSprite`, `spriteFrameCount`, `renderFace` for buddy. |
| `restored-src/src/buddy/CompanionSprite.tsx` | 370 | 4 | line 16 `TICK_MS`; line 17 `BUBBLE_SHOW`; line 18 `FADE_WINDOW` | Inference: Ink/React UI surface for buddy. |
| `restored-src/src/buddy/types.ts` | 148 | 35 | line 1 `RARITIES`; line 8 `Rarity`; line 17 `duck` | Inference: exports `RARITIES`, `Rarity`, `duck`, `goose` for buddy. |
| `restored-src/src/buddy/companion.ts` | 133 | 5 | line 16 `mulberry32`; line 27 `hashString`; line 39 `pick` | Inference: exports `Roll`, `roll`, `rollWithSeed`, `companionUserId` for buddy. |
| `restored-src/src/buddy/useBuddyNotification.tsx` | 97 | 4 | line 12 `isBuddyTeaserWindow`; line 17 `isBuddyLive`; line 22 `RainbowText` | Inference: Ink/React UI surface for buddy. |
| `restored-src/src/buddy/prompt.ts` | 36 | 2 | line 7 `companionIntroText`; line 15 `getCompanionIntroAttachment` | Inference: exports `companionIntroText`, `getCompanionIntroAttachment` for buddy. |

### `cli`

- Files: 6
- Lines: 7193
- Important anchors: 41
- Public surface entries: 19
- Role: Inference: exports `cliError`, `cliOk`, `ndjsonSafeStringify`, `joinPromptValues` for `cli`.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/cli/print.ts` | 5594 | 12 | line 428 `joinPromptValues`; line 443 `canBatchWith`; line 455 `runHeadless` | Inference: tool implementation, tool UI, or tool registry support for cli. |
| `restored-src/src/cli/structuredIO.ts` | 859 | 2 | line 29 `Output`; line 50 `RequiresActionDetails`; line 51 `SessionExternalMetadata` | Inference: tool implementation, tool UI, or tool registry support for cli. |
| `restored-src/src/cli/update.ts` | 422 | 1 | line 5 `InstallStatus`; line 11 `InstallMethod`; line 30 `update` | Inference: exports `update` for cli. |
| `restored-src/src/cli/remoteIO.ts` | 255 | 1 | line 35 `RemoteIO`; line 74 `refreshHeaders`; line 159 `setCommandLifecycleListener` | Inference: exports `RemoteIO` for cli. |
| `restored-src/src/cli/ndjsonSafeStringify.ts` | 32 | 1 | line 16 `JS_LINE_TERMINATORS`; line 18 `escapeJsLineTerminators`; line 30 `ndjsonSafeStringify` | Inference: exports `ndjsonSafeStringify` for cli. |
| `restored-src/src/cli/exit.ts` | 31 | 2 | line 19 `cliError`; line 27 `cliOk` | Inference: exports `cliError`, `cliOk` for cli. |

### `cli/handlers`

- Files: 6
- Lines: 1918
- Important anchors: 41
- Public surface entries: 32
- Role: Inference: exports `agentsHandler`, `installOAuthTokens`, `authLogin`, `authStatus` for `cli/handlers`.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/cli/handlers/plugins.ts` | 878 | 14 | line 68 `handleMarketplaceError`; line 101 `pluginValidateHandler`; line 157 `pluginListHandler` | Inference: exports `VALID_INSTALLABLE_SCOPES`, `VALID_UPDATE_SCOPES`, `handleMarketplaceError`, `pluginValidateHandler` for cli/handlers. |
| `restored-src/src/cli/handlers/mcp.tsx` | 361 | 7 | line 26 `checkMcpServerHealth`; line 42 `mcpServeHandler`; line 74 `mcpRemoveHandler` | Inference: Ink/React UI surface for cli/handlers. |
| `restored-src/src/cli/handlers/auth.ts` | 330 | 4 | line 8 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 50 `installOAuthTokens`; line 112 `authLogin` | Inference: exports `installOAuthTokens`, `authLogin`, `authStatus`, `authLogout` for cli/handlers. |
| `restored-src/src/cli/handlers/autoMode.ts` | 170 | 3 | line 12 `AutoModeRules`; line 20 `writeRules`; line 24 `autoModeDefaultsHandler` | Inference: exports `autoModeDefaultsHandler`, `autoModeConfigHandler`, `autoModeCritiqueHandler` for cli/handlers. |
| `restored-src/src/cli/handlers/util.tsx` | 109 | 3 | line 20 `setupTokenHandler`; line 53 `DoctorLazy`; line 56 `DoctorWithPlugins` | Inference: Ink/React UI surface for cli/handlers. |
| `restored-src/src/cli/handlers/agents.ts` | 70 | 1 | line 10 `ResolvedAgent`; line 20 `formatAgent`; line 32 `agentsHandler` | Inference: tool implementation, tool UI, or tool registry support for cli/handlers. |

### `cli/transports`

- Files: 7
- Lines: 3242
- Important anchors: 71
- Public surface entries: 18
- Role: Inference: exports `CCRInitFailReason`, `CCRInitError`, `StreamAccumulatorState`, `createStreamAccumulator` for `cli/transports`.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/cli/transports/ccrClient.ts` | 998 | 8 | line 49 `CCRInitFailReason`; line 55 `CCRInitError`; line 70 `EventPayload` | Inference: exports `CCRInitFailReason`, `CCRInitError`, `StreamAccumulatorState`, `createStreamAccumulator` for cli/transports. |
| `restored-src/src/cli/transports/WebSocketTransport.ts` | 800 | 2 | line 20 `KEEP_ALIVE_FRAME`; line 22 `DEFAULT_MAX_BUFFER_SIZE`; line 23 `DEFAULT_BASE_RECONNECT_DELAY` | Inference: exports `WebSocketTransportOptions`, `WebSocketTransport` for cli/transports. |
| `restored-src/src/cli/transports/SSETransport.ts` | 711 | 3 | line 16 `RECONNECT_BASE_DELAY_MS`; line 17 `RECONNECT_MAX_DELAY_MS`; line 19 `RECONNECT_GIVE_UP_MS` | Inference: exports `parseSSEFrames`, `StreamClientEvent`, `SSETransport` for cli/transports. |
| `restored-src/src/cli/transports/HybridTransport.ts` | 282 | 1 | line 9 `WebSocketTransportOptions`; line 12 `BATCH_FLUSH_INTERVAL_MS`; line 15 `POST_TIMEOUT_MS` | Inference: exports `HybridTransport` for cli/transports. |
| `restored-src/src/cli/transports/SerialBatchEventUploader.ts` | 275 | 2 | line 26 `RetryableError`; line 35 `SerialBatchEventUploaderConfig`; line 47 `send` | Inference: exports `RetryableError`, `SerialBatchEventUploader` for cli/transports. |
| `restored-src/src/cli/transports/WorkerStateUploader.ts` | 131 | 1 | line 19 `WorkerStateUploaderConfig`; line 20 `send`; line 29 `WorkerStateUploader` | Inference: exports `WorkerStateUploader` for cli/transports. |
| `restored-src/src/cli/transports/transportUtils.ts` | 45 | 1 | line 16 `getTransportForUrl` | Inference: exports `getTransportForUrl` for cli/transports. |

### `commands`

- Files: 15
- Lines: 5586
- Important anchors: 99
- Public surface entries: 24
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/insights.ts` | 3200 | 6 | line 54 `RemoteHostInfo`; line 228 `SessionMeta`; line 260 `SessionFacets` | Inference: slash command implementation or command registry support for commands. |
| `restored-src/src/commands/ultraplan.tsx` | 470 | 5 | line 24 `ULTRAPLAN_TIMEOUT_MS`; line 25 `CCR_TERMS_URL`; line 32 `getUltraplanModel` | Inference: slash command implementation or command registry support for commands. |
| `restored-src/src/commands/install.tsx` | 299 | 1 | line 14 `InstallProps`; line 21 `InstallState`; line 42 `getInstallationPath` | Inference: Ink/React UI surface for commands. |
| `restored-src/src/commands/init-verifiers.ts` | 262 | 1 | line 3 `command`; line 11 `getPromptForCommand`; line 262 `default` | Inference: slash command implementation or command registry support for commands. |
| `restored-src/src/commands/init.ts` | 256 | 1 | line 6 `OLD_INIT_PROMPT`; line 28 `NEW_INIT_PROMPT`; line 226 `command` | Inference: slash command implementation or command registry support for commands. |
| `restored-src/src/commands/security-review.ts` | 243 | 1 | line 6 `SECURITY_REVIEW_MARKDOWN`; line 198 `default`; line 205 `getPromptWhileMarketplaceIsPrivate` | Inference: slash command implementation or command registry support for commands. |
| `restored-src/src/commands/bridge-kick.ts` | 200 | 1 | line 40 `USAGE`; line 51 `call`; line 191 `bridgeKick` | Inference: slash command implementation or command registry support for commands. |
| `restored-src/src/commands/commit-push-pr.ts` | 158 | 1 | line 10 `ALLOWED_TOOLS`; line 26 `getPromptContent`; line 108 `command` | Inference: slash command implementation or command registry support for commands. |
| `restored-src/src/commands/brief.ts` | 130 | 1 | line 6 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 22 `briefConfigSchema`; line 27 `BriefConfig` | Inference: slash command implementation or command registry support for commands. |
| `restored-src/src/commands/advisor.ts` | 109 | 1 | line 16 `call`; line 96 `advisor`; line 101 `isEnabled` | Inference: slash command implementation or command registry support for commands. |
| `restored-src/src/commands/commit.ts` | 92 | 1 | line 6 `ALLOWED_TOOLS`; line 12 `getPromptContent`; line 57 `command` | Inference: slash command implementation or command registry support for commands. |
| `restored-src/src/commands/createMovedToPluginCommand.ts` | 65 | 1 | line 5 `Options`; line 22 `createMovedToPluginCommand`; line 36 `userFacingName` | Inference: slash command implementation or command registry support for commands. |
| `restored-src/src/commands/review.ts` | 57 | 2 | line 7 `CCR_TERMS_URL`; line 9 `LOCAL_REVIEW_PROMPT`; line 33 `review` | Inference: slash command implementation or command registry support for commands. |
| `restored-src/src/commands/statusline.tsx` | 23 | 0 | line 4 `statusline` | Inference: slash command implementation or command registry support for commands. |
| `restored-src/src/commands/version.ts` | 22 | 1 | line 3 `call`; line 12 `version`; line 17 `isEnabled` | Inference: slash command implementation or command registry support for commands. |

### `commands/add-dir`

- Files: 3
- Lines: 246
- Important anchors: 10
- Public surface entries: 5
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/add-dir/add-dir.tsx` | 125 | 1 | line 15 `AddDirError`; line 65 `call`; line 66 `directoryPath` | Inference: Ink/React UI surface for commands/add-dir. |
| `restored-src/src/commands/add-dir/validation.ts` | 110 | 3 | line 12 `AddDirectoryResult`; line 31 `validateDirectoryForWorkspace`; line 95 `addDirHelpMessage` | Inference: slash command implementation or command registry support for commands/add-dir. |
| `restored-src/src/commands/add-dir/index.ts` | 11 | 1 | line 3 `addDir`; line 8 `load`; line 11 `default` | Inference: slash command implementation or command registry support for commands/add-dir. |

### `commands/agents`

- Files: 2
- Lines: 21
- Important anchors: 4
- Public surface entries: 2
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/agents/agents.tsx` | 11 | 1 | line 6 `call` | Inference: Ink/React UI surface for commands/agents. |
| `restored-src/src/commands/agents/index.ts` | 10 | 1 | line 3 `agents`; line 7 `load`; line 10 `default` | Inference: slash command implementation or command registry support for commands/agents. |

### `commands/branch`

- Files: 2
- Lines: 310
- Important anchors: 8
- Public surface entries: 3
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/branch/branch.ts` | 296 | 2 | line 26 `TranscriptEntry`; line 38 `deriveFirstPrompt`; line 61 `createFork` | Inference: slash command implementation or command registry support for commands/branch. |
| `restored-src/src/commands/branch/index.ts` | 14 | 1 | line 4 `branch`; line 11 `load`; line 14 `default` | Inference: slash command implementation or command registry support for commands/branch. |

### `commands/bridge`

- Files: 2
- Lines: 534
- Important anchors: 17
- Public surface entries: 2
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/bridge/bridge.tsx` | 508 | 1 | line 21 `Props`; line 38 `BridgeToggle`; line 146 `_temp3` | Inference: Ink/React UI surface for commands/bridge. |
| `restored-src/src/commands/bridge/index.ts` | 26 | 1 | line 5 `isEnabled`; line 12 `bridge`; line 19 `isHidden` | Inference: slash command implementation or command registry support for commands/bridge. |

### `commands/btw`

- Files: 2
- Lines: 255
- Important anchors: 13
- Public surface entries: 2
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/btw/btw.tsx` | 242 | 1 | line 26 `BtwComponentProps`; line 33 `CHROME_ROWS`; line 34 `OUTER_CHROME_ROWS` | Inference: Ink/React UI surface for commands/btw. |
| `restored-src/src/commands/btw/index.ts` | 13 | 1 | line 3 `btw`; line 10 `load`; line 13 `default` | Inference: slash command implementation or command registry support for commands/btw. |

### `commands/chrome`

- Files: 2
- Lines: 297
- Important anchors: 16
- Public surface entries: 2
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/chrome/chrome.tsx` | 284 | 1 | line 14 `CHROME_EXTENSION_URL`; line 15 `CHROME_PERMISSIONS_URL`; line 16 `CHROME_RECONNECT_URL` | Inference: Ink/React UI surface for commands/chrome. |
| `restored-src/src/commands/chrome/index.ts` | 13 | 1 | line 4 `command`; line 8 `isEnabled`; line 10 `load` | Inference: slash command implementation or command registry support for commands/chrome. |

### `commands/clear`

- Files: 4
- Lines: 421
- Important anchors: 10
- Public surface entries: 4
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/clear/conversation.ts` | 251 | 1 | line 14 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 21 `LocalAgentTaskState`; line 49 `clearConversation` | Inference: slash command implementation or command registry support for commands/clear. |
| `restored-src/src/commands/clear/caches.ts` | 144 | 1 | line 47 `clearSessionCaches` | Inference: slash command implementation or command registry support for commands/clear. |
| `restored-src/src/commands/clear/index.ts` | 19 | 1 | line 10 `clear`; line 16 `load`; line 19 `default` | Inference: slash command implementation or command registry support for commands/clear. |
| `restored-src/src/commands/clear/clear.ts` | 7 | 1 | line 4 `call` | Inference: slash command implementation or command registry support for commands/clear. |

### `commands/color`

- Files: 2
- Lines: 109
- Important anchors: 6
- Public surface entries: 2
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/color/color.ts` | 93 | 1 | line 6 `AgentColorName`; line 18 `RESET_ALIASES`; line 20 `call` | Inference: slash command implementation or command registry support for commands/color. |
| `restored-src/src/commands/color/index.ts` | 16 | 1 | line 7 `color`; line 13 `load`; line 16 `default` | Inference: slash command implementation or command registry support for commands/color. |

### `commands/compact`

- Files: 2
- Lines: 302
- Important anchors: 11
- Public surface entries: 2
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/compact/compact.ts` | 287 | 1 | line 9 `CompactionResult`; line 31 `SystemPrompt`; line 35 `reactiveCompact` | Inference: React component or UI helper for commands/compact. |
| `restored-src/src/commands/compact/index.ts` | 15 | 1 | line 4 `compact`; line 9 `isEnabled`; line 12 `load` | Inference: slash command implementation or command registry support for commands/compact. |

### `commands/config`

- Files: 2
- Lines: 17
- Important anchors: 4
- Public surface entries: 2
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/config/index.ts` | 11 | 1 | line 3 `config`; line 8 `load`; line 11 `default` | Inference: slash command implementation or command registry support for commands/config. |
| `restored-src/src/commands/config/config.tsx` | 6 | 1 | line 4 `call` | Inference: Ink/React UI surface for commands/config. |

### `commands/context`

- Files: 3
- Lines: 412
- Important anchors: 18
- Public surface entries: 5
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/context/context-noninteractive.ts` | 325 | 2 | line 9 `ContextData`; line 22 `CollectContextDataInput`; line 24 `getAppState` | Inference: slash command implementation or command registry support for commands/context. |
| `restored-src/src/commands/context/context.tsx` | 63 | 1 | line 18 `toApiView`; line 30 `call` | Inference: Ink/React UI surface for commands/context. |
| `restored-src/src/commands/context/index.ts` | 24 | 2 | line 4 `context`; line 7 `isEnabled`; line 9 `load` | Inference: slash command implementation or command registry support for commands/context. |

### `commands/copy`

- Files: 2
- Lines: 385
- Important anchors: 15
- Public surface entries: 4
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/copy/copy.tsx` | 370 | 3 | line 23 `COPY_DIR`; line 24 `RESPONSE_FILENAME`; line 25 `MAX_LOOKBACK` | Inference: Ink/React UI surface for commands/copy. |
| `restored-src/src/commands/copy/index.ts` | 15 | 1 | line 7 `copy`; line 12 `load`; line 15 `default` | Inference: slash command implementation or command registry support for commands/copy. |

### `commands/cost`

- Files: 2
- Lines: 47
- Important anchors: 5
- Public surface entries: 2
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/cost/cost.ts` | 24 | 1 | line 6 `call` | Inference: slash command implementation or command registry support for commands/cost. |
| `restored-src/src/commands/cost/index.ts` | 23 | 1 | line 8 `cost`; line 12 `isHidden`; line 20 `load` | Inference: slash command implementation or command registry support for commands/cost. |

### `commands/desktop`

- Files: 2
- Lines: 34
- Important anchors: 6
- Public surface entries: 2
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/desktop/index.ts` | 26 | 1 | line 3 `isSupportedPlatform`; line 13 `desktop`; line 20 `isHidden` | Inference: slash command implementation or command registry support for commands/desktop. |
| `restored-src/src/commands/desktop/desktop.tsx` | 8 | 1 | line 4 `call` | Inference: Ink/React UI surface for commands/desktop. |

### `commands/diff`

- Files: 2
- Lines: 16
- Important anchors: 3
- Public surface entries: 2
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/diff/diff.tsx` | 8 | 1 | line 3 `call` | Inference: Ink/React UI surface for commands/diff. |
| `restored-src/src/commands/diff/index.ts` | 8 | 1 | line 3 `default`; line 7 `load` | Inference: slash command implementation or command registry support for commands/diff. |

### `commands/doctor`

- Files: 2
- Lines: 18
- Important anchors: 5
- Public surface entries: 2
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/doctor/index.ts` | 12 | 1 | line 4 `doctor`; line 7 `isEnabled`; line 9 `load` | Inference: slash command implementation or command registry support for commands/doctor. |
| `restored-src/src/commands/doctor/doctor.tsx` | 6 | 1 | line 4 `call` | Inference: React component or UI helper for commands/doctor. |

### `commands/effort`

- Files: 2
- Lines: 195
- Important anchors: 13
- Public surface entries: 4
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/effort/effort.tsx` | 182 | 3 | line 9 `COMMON_HELP_ARGS`; line 10 `EffortCommandResult`; line 16 `setEffortValue` | Inference: React component or UI helper for commands/effort. |
| `restored-src/src/commands/effort/index.ts` | 13 | 1 | line 4 `default`; line 9 `immediate`; line 12 `load` | Inference: slash command implementation or command registry support for commands/effort. |

### `commands/exit`

- Files: 2
- Lines: 44
- Important anchors: 6
- Public surface entries: 2
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/exit/exit.tsx` | 32 | 1 | line 10 `GOODBYE_MESSAGES`; line 11 `getRandomGoodbyeMessage`; line 14 `call` | Inference: Ink/React UI surface for commands/exit. |
| `restored-src/src/commands/exit/index.ts` | 12 | 1 | line 3 `exit`; line 9 `load`; line 12 `default` | Inference: slash command implementation or command registry support for commands/exit. |

### `commands/export`

- Files: 2
- Lines: 101
- Important anchors: 8
- Public surface entries: 4
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/export/export.tsx` | 90 | 3 | line 10 `formatTimestamp`; line 19 `extractFirstPrompt`; line 42 `sanitizeFilename` | Inference: Ink/React UI surface for commands/export. |
| `restored-src/src/commands/export/index.ts` | 11 | 1 | line 3 `exportCommand`; line 8 `load`; line 11 `default` | Inference: slash command implementation or command registry support for commands/export. |

### `commands/extra-usage`

- Files: 4
- Lines: 181
- Important anchors: 12
- Public surface entries: 5
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/extra-usage/extra-usage-core.ts` | 118 | 1 | line 14 `ExtraUsageResult`; line 18 `runExtraUsage` | Inference: slash command implementation or command registry support for commands/extra-usage. |
| `restored-src/src/commands/extra-usage/index.ts` | 31 | 2 | line 6 `isExtraUsageAllowed`; line 13 `extraUsage`; line 17 `isEnabled` | Inference: slash command implementation or command registry support for commands/extra-usage. |
| `restored-src/src/commands/extra-usage/extra-usage-noninteractive.ts` | 16 | 1 | line 3 `call` | Inference: slash command implementation or command registry support for commands/extra-usage. |
| `restored-src/src/commands/extra-usage/extra-usage.tsx` | 16 | 1 | line 6 `call` | Inference: React component or UI helper for commands/extra-usage. |

### `commands/fast`

- Files: 2
- Lines: 294
- Important anchors: 15
- Public surface entries: 3
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/fast/fast.tsx` | 268 | 2 | line 16 `applyFastMode`; line 41 `FastModePicker`; line 211 `_temp4` | Inference: Ink/React UI surface for commands/fast. |
| `restored-src/src/commands/fast/index.ts` | 26 | 1 | line 8 `fast`; line 11 `description`; line 15 `isEnabled` | Inference: slash command implementation or command registry support for commands/fast. |

### `commands/feedback`

- Files: 2
- Lines: 50
- Important anchors: 6
- Public surface entries: 3
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/feedback/index.ts` | 26 | 1 | line 6 `feedback`; line 12 `isEnabled`; line 23 `load` | Inference: slash command implementation or command registry support for commands/feedback. |
| `restored-src/src/commands/feedback/feedback.tsx` | 24 | 2 | line 8 `renderFeedbackComponent`; line 21 `call` | Inference: Ink/React UI surface for commands/feedback. |

### `commands/files`

- Files: 2
- Lines: 31
- Important anchors: 5
- Public surface entries: 2
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/files/files.ts` | 19 | 1 | line 7 `call` | Inference: slash command implementation or command registry support for commands/files. |
| `restored-src/src/commands/files/index.ts` | 12 | 1 | line 3 `files`; line 7 `isEnabled`; line 9 `load` | Inference: slash command implementation or command registry support for commands/files. |

### `commands/heapdump`

- Files: 2
- Lines: 29
- Important anchors: 4
- Public surface entries: 2
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/heapdump/heapdump.ts` | 17 | 1 | line 3 `call` | Inference: slash command implementation or command registry support for commands/heapdump. |
| `restored-src/src/commands/heapdump/index.ts` | 12 | 1 | line 3 `heapDump`; line 9 `load`; line 12 `default` | Inference: slash command implementation or command registry support for commands/heapdump. |

### `commands/help`

- Files: 2
- Lines: 20
- Important anchors: 4
- Public surface entries: 2
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/help/help.tsx` | 10 | 1 | line 4 `call` | Inference: Ink/React UI surface for commands/help. |
| `restored-src/src/commands/help/index.ts` | 10 | 1 | line 3 `help`; line 7 `load`; line 10 `default` | Inference: slash command implementation or command registry support for commands/help. |

### `commands/hooks`

- Files: 2
- Lines: 23
- Important anchors: 4
- Public surface entries: 2
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/hooks/hooks.tsx` | 12 | 1 | line 6 `call` | Inference: Ink/React UI surface for commands/hooks. |
| `restored-src/src/commands/hooks/index.ts` | 11 | 1 | line 3 `hooks`; line 8 `load`; line 11 `default` | Inference: slash command implementation or command registry support for commands/hooks. |

### `commands/ide`

- Files: 2
- Lines: 656
- Important anchors: 15
- Public surface entries: 3
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/ide/ide.tsx` | 645 | 2 | line 18 `IDEScreenProps`; line 22 `onClose`; line 23 `onSelect` | Inference: Ink/React UI surface for commands/ide. |
| `restored-src/src/commands/ide/index.ts` | 11 | 1 | line 3 `ide`; line 8 `load`; line 11 `default` | Inference: slash command implementation or command registry support for commands/ide. |

### `commands/install-github-app`

- Files: 14
- Lines: 2352
- Important anchors: 65
- Public surface entries: 14
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/install-github-app/install-github-app.tsx` | 586 | 1 | line 28 `INITIAL_STATE`; line 46 `InstallGitHubApp`; line 47 `onDone` | Inference: Ink/React UI surface for commands/install-github-app. |
| `restored-src/src/commands/install-github-app/setupGitHubActions.ts` | 325 | 1 | line 2 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 17 `createWorkflowFile`; line 112 `setupGitHubActions` | Inference: slash command implementation or command registry support for commands/install-github-app. |
| `restored-src/src/commands/install-github-app/OAuthFlowStep.tsx` | 275 | 1 | line 13 `OAuthFlowStepProps`; line 14 `onSuccess`; line 15 `onCancel` | Inference: Ink/React UI surface for commands/install-github-app. |
| `restored-src/src/commands/install-github-app/ApiKeyStep.tsx` | 230 | 1 | line 7 `ApiKeyStepProps`; line 11 `onApiKeyChange`; line 12 `onToggleUseExistingKey` | Inference: Ink/React UI surface for commands/install-github-app. |
| `restored-src/src/commands/install-github-app/ChooseRepoStep.tsx` | 210 | 1 | line 7 `ChooseRepoStepProps`; line 11 `onRepoUrlChange`; line 12 `onToggleUseCurrentRepo` | Inference: Ink/React UI surface for commands/install-github-app. |
| `restored-src/src/commands/install-github-app/CheckExistingSecretStep.tsx` | 189 | 1 | line 7 `CheckExistingSecretStepProps`; line 10 `onToggleUseExistingSecret`; line 11 `onSecretNameChange` | Inference: Ink/React UI surface for commands/install-github-app. |
| `restored-src/src/commands/install-github-app/ExistingWorkflowStep.tsx` | 102 | 1 | line 5 `ExistingWorkflowStepProps`; line 7 `onSelectAction`; line 9 `ExistingWorkflowStep` | Inference: Ink/React UI surface for commands/install-github-app. |
| `restored-src/src/commands/install-github-app/SuccessStep.tsx` | 95 | 1 | line 4 `SuccessStepProps`; line 10 `SuccessStep` | Inference: Ink/React UI surface for commands/install-github-app. |
| `restored-src/src/commands/install-github-app/InstallAppStep.tsx` | 93 | 1 | line 7 `InstallAppStepProps`; line 9 `onSubmit`; line 11 `InstallAppStep` | Inference: Ink/React UI surface for commands/install-github-app. |
| `restored-src/src/commands/install-github-app/ErrorStep.tsx` | 84 | 1 | line 5 `ErrorStepProps`; line 10 `ErrorStep`; line 82 `_temp` | Inference: Ink/React UI surface for commands/install-github-app. |
| `restored-src/src/commands/install-github-app/WarningsStep.tsx` | 72 | 1 | line 8 `WarningsStepProps`; line 10 `onContinue`; line 12 `WarningsStep` | Inference: Ink/React UI surface for commands/install-github-app. |
| `restored-src/src/commands/install-github-app/CreatingStep.tsx` | 64 | 1 | line 5 `CreatingStepProps`; line 13 `CreatingStep` | Inference: Ink/React UI surface for commands/install-github-app. |
| `restored-src/src/commands/install-github-app/CheckGitHubStep.tsx` | 14 | 1 | line 4 `CheckGitHubStep` | Inference: Ink/React UI surface for commands/install-github-app. |
| `restored-src/src/commands/install-github-app/index.ts` | 13 | 1 | line 4 `installGitHubApp`; line 9 `isEnabled`; line 10 `load` | Inference: slash command implementation or command registry support for commands/install-github-app. |

### `commands/install-slack-app`

- Files: 2
- Lines: 42
- Important anchors: 5
- Public surface entries: 2
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/install-slack-app/install-slack-app.ts` | 30 | 1 | line 6 `SLACK_APP_URL`; line 8 `call` | Inference: slash command implementation or command registry support for commands/install-slack-app. |
| `restored-src/src/commands/install-slack-app/index.ts` | 12 | 1 | line 3 `installSlackApp`; line 9 `load`; line 12 `default` | Inference: slash command implementation or command registry support for commands/install-slack-app. |

### `commands/keybindings`

- Files: 2
- Lines: 66
- Important anchors: 5
- Public surface entries: 2
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/keybindings/keybindings.ts` | 53 | 1 | line 11 `call` | Inference: slash command implementation or command registry support for commands/keybindings. |
| `restored-src/src/commands/keybindings/index.ts` | 13 | 1 | line 4 `keybindings`; line 7 `isEnabled`; line 10 `load` | Inference: slash command implementation or command registry support for commands/keybindings. |

### `commands/login`

- Files: 2
- Lines: 117
- Important anchors: 6
- Public surface entries: 3
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/login/login.tsx` | 103 | 2 | line 19 `call`; line 60 `Login`; line 101 `_temp` | Inference: Ink/React UI surface for commands/login. |
| `restored-src/src/commands/login/index.ts` | 14 | 1 | line 5 `default`; line 12 `isEnabled`; line 13 `load` | Inference: slash command implementation or command registry support for commands/login. |

### `commands/logout`

- Files: 2
- Lines: 91
- Important anchors: 7
- Public surface entries: 4
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/logout/logout.tsx` | 81 | 3 | line 16 `performLogout`; line 51 `clearAuthRelatedCaches`; line 72 `call` | Inference: Ink/React UI surface for commands/logout. |
| `restored-src/src/commands/logout/index.ts` | 10 | 1 | line 4 `default`; line 8 `isEnabled`; line 9 `load` | Inference: slash command implementation or command registry support for commands/logout. |

### `commands/mcp`

- Files: 4
- Lines: 642
- Important anchors: 11
- Public surface entries: 4
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/mcp/addCommand.ts` | 280 | 1 | line 9 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 33 `registerMcpAddCommand` | Inference: slash command implementation or command registry support for commands/mcp. |
| `restored-src/src/commands/mcp/xaaIdpCommand.ts` | 266 | 1 | line 24 `registerMcpXaaIdpCommand`; line 205 `onAuthorizationUrl` | Inference: slash command implementation or command registry support for commands/mcp. |
| `restored-src/src/commands/mcp/mcp.tsx` | 84 | 1 | line 12 `MCPToggle`; line 57 `_temp2`; line 60 `_temp` | Inference: Ink/React UI surface for commands/mcp. |
| `restored-src/src/commands/mcp/index.ts` | 12 | 1 | line 3 `mcp`; line 9 `load`; line 12 `default` | Inference: slash command implementation or command registry support for commands/mcp. |

### `commands/memory`

- Files: 2
- Lines: 99
- Important anchors: 7
- Public surface entries: 2
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/memory/memory.tsx` | 89 | 1 | line 14 `MemoryCommand`; line 21 `handleSelectMemoryFile`; line 64 `handleCancel` | Inference: Ink/React UI surface for commands/memory. |
| `restored-src/src/commands/memory/index.ts` | 10 | 1 | line 3 `memory`; line 7 `load`; line 10 `default` | Inference: slash command implementation or command registry support for commands/memory. |

### `commands/mobile`

- Files: 2
- Lines: 284
- Important anchors: 13
- Public surface entries: 2
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/mobile/mobile.tsx` | 273 | 1 | line 10 `Platform`; line 11 `Props`; line 12 `onDone` | Inference: Ink/React UI surface for commands/mobile. |
| `restored-src/src/commands/mobile/index.ts` | 11 | 1 | line 3 `mobile`; line 8 `load`; line 11 `default` | Inference: slash command implementation or command registry support for commands/mobile. |

### `commands/model`

- Files: 2
- Lines: 312
- Important anchors: 16
- Public surface entries: 2
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/model/model.tsx` | 296 | 1 | line 18 `ModelPickerWrapper`; line 115 `_temp4`; line 121 `_temp3` | Inference: Ink/React UI surface for commands/model. |
| `restored-src/src/commands/model/index.ts` | 16 | 1 | line 5 `default`; line 8 `description`; line 12 `immediate` | Inference: slash command implementation or command registry support for commands/model. |

### `commands/output-style`

- Files: 2
- Lines: 17
- Important anchors: 4
- Public surface entries: 2
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/output-style/index.ts` | 11 | 1 | line 3 `outputStyle`; line 8 `load`; line 11 `default` | Inference: slash command implementation or command registry support for commands/output-style. |
| `restored-src/src/commands/output-style/output-style.tsx` | 6 | 1 | line 2 `call` | Inference: slash command implementation or command registry support for commands/output-style. |

### `commands/passes`

- Files: 2
- Lines: 45
- Important anchors: 5
- Public surface entries: 2
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/passes/passes.tsx` | 23 | 1 | line 7 `call` | Inference: Ink/React UI surface for commands/passes. |
| `restored-src/src/commands/passes/index.ts` | 22 | 1 | line 7 `default`; line 10 `description`; line 17 `isHidden` | Inference: slash command implementation or command registry support for commands/passes. |

### `commands/permissions`

- Files: 2
- Lines: 20
- Important anchors: 4
- Public surface entries: 2
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/permissions/index.ts` | 11 | 1 | line 3 `permissions`; line 8 `load`; line 11 `default` | Inference: slash command implementation or command registry support for commands/permissions. |
| `restored-src/src/commands/permissions/permissions.tsx` | 9 | 1 | line 5 `call` | Inference: Ink/React UI surface for commands/permissions. |

### `commands/plan`

- Files: 2
- Lines: 132
- Important anchors: 5
- Public surface entries: 2
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/plan/plan.tsx` | 121 | 1 | line 14 `PlanDisplay`; line 64 `call` | Inference: Ink/React UI surface for commands/plan. |
| `restored-src/src/commands/plan/index.ts` | 11 | 1 | line 3 `plan`; line 8 `load`; line 11 `default` | Inference: slash command implementation or command registry support for commands/plan. |

### `commands/plugin`

- Files: 17
- Lines: 7575
- Important anchors: 123
- Public surface entries: 26
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/plugin/ManagePlugins.tsx` | 2214 | 2 | line 54 `Props`; line 63 `FlaggedPluginInfo`; line 71 `FailedPluginInfo` | Inference: Ink/React UI surface for commands/plugin. |
| `restored-src/src/commands/plugin/PluginSettings.tsx` | 1071 | 1 | line 30 `TabId`; line 31 `MarketplaceList`; line 75 `_temp` | Inference: Ink/React UI surface for commands/plugin. |
| `restored-src/src/commands/plugin/ManageMarketplaces.tsx` | 837 | 1 | line 25 `Props`; line 26 `setViewState`; line 29 `setResult` | Inference: Ink/React UI surface for commands/plugin. |
| `restored-src/src/commands/plugin/BrowseMarketplace.tsx` | 801 | 1 | line 28 `Props`; line 30 `setError`; line 32 `setResult` | Inference: Ink/React UI surface for commands/plugin. |
| `restored-src/src/commands/plugin/DiscoverPlugins.tsx` | 780 | 1 | line 33 `Props`; line 35 `setError`; line 37 `setResult` | Inference: Ink/React UI surface for commands/plugin. |
| `restored-src/src/commands/plugin/UnifiedInstalledCell.tsx` | 564 | 1 | line 7 `Props`; line 11 `UnifiedInstalledCell` | Inference: Ink/React UI surface for commands/plugin. |
| `restored-src/src/commands/plugin/PluginOptionsDialog.tsx` | 356 | 2 | line 24 `buildFinalValues`; line 46 `Props`; line 52 `onSave` | Inference: Ink/React UI surface for commands/plugin. |
| `restored-src/src/commands/plugin/usePagination.ts` | 171 | 1 | line 3 `DEFAULT_MAX_VISIBLE`; line 5 `UsePaginationOptions`; line 11 `UsePaginationResult` | Inference: React component or UI helper for commands/plugin. |
| `restored-src/src/commands/plugin/AddMarketplace.tsx` | 161 | 1 | line 16 `Props`; line 18 `setInputValue`; line 20 `setCursorOffset` | Inference: Ink/React UI surface for commands/plugin. |
| `restored-src/src/commands/plugin/PluginOptionsFlow.tsx` | 134 | 2 | line 27 `findPluginOptionsTarget`; line 39 `ConfigStep`; line 46 `load` | Inference: React component or UI helper for commands/plugin. |
| `restored-src/src/commands/plugin/PluginErrors.tsx` | 123 | 2 | line 2 `formatErrorMessage`; line 61 `getErrorGuidance` | Inference: slash command implementation or command registry support for commands/plugin. |
| `restored-src/src/commands/plugin/pluginDetailsHelpers.tsx` | 116 | 5 | line 17 `InstallablePlugin`; line 27 `PluginDetailsMenuOption`; line 35 `extractGitHubRepo` | Inference: Ink/React UI surface for commands/plugin. |
| `restored-src/src/commands/plugin/parseArgs.ts` | 103 | 2 | line 2 `ParsedCommand`; line 17 `parsePluginArgs` | Inference: slash command implementation or command registry support for commands/plugin. |
| `restored-src/src/commands/plugin/ValidatePlugin.tsx` | 97 | 1 | line 10 `Props`; line 11 `onComplete`; line 14 `ValidatePlugin` | Inference: Ink/React UI surface for commands/plugin. |
| `restored-src/src/commands/plugin/PluginTrustWarning.tsx` | 31 | 1 | line 6 `PluginTrustWarning` | Inference: Ink/React UI surface for commands/plugin. |
| `restored-src/src/commands/plugin/index.tsx` | 10 | 1 | line 2 `plugin`; line 8 `load`; line 10 `default` | Inference: slash command implementation or command registry support for commands/plugin. |
| `restored-src/src/commands/plugin/plugin.tsx` | 6 | 1 | line 4 `call` | Inference: React component or UI helper for commands/plugin. |

### `commands/pr_comments`

- Files: 1
- Lines: 50
- Important anchors: 2
- Public surface entries: 1
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/pr_comments/index.ts` | 50 | 1 | line 3 `default`; line 9 `getPromptWhileMarketplaceIsPrivate` | Inference: slash command implementation or command registry support for commands/pr_comments. |

### `commands/privacy-settings`

- Files: 2
- Lines: 71
- Important anchors: 8
- Public surface entries: 2
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/privacy-settings/privacy-settings.tsx` | 57 | 1 | line 6 `FALLBACK_MESSAGE`; line 7 `call`; line 21 `onDoneWithDecision` | Inference: Ink/React UI surface for commands/privacy-settings. |
| `restored-src/src/commands/privacy-settings/index.ts` | 14 | 1 | line 4 `privacySettings`; line 8 `isEnabled`; line 11 `load` | Inference: slash command implementation or command registry support for commands/privacy-settings. |

### `commands/rate-limit-options`

- Files: 2
- Lines: 228
- Important anchors: 8
- Public surface entries: 2
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/rate-limit-options/rate-limit-options.tsx` | 209 | 1 | line 17 `RateLimitOptionsMenuOptionType`; line 18 `RateLimitOptionsMenuProps`; line 24 `RateLimitOptionsMenu` | Inference: Ink/React UI surface for commands/rate-limit-options. |
| `restored-src/src/commands/rate-limit-options/index.ts` | 19 | 1 | line 4 `rateLimitOptions`; line 8 `isEnabled`; line 16 `load` | Inference: slash command implementation or command registry support for commands/rate-limit-options. |

### `commands/registry`

- Files: 6
- Lines: 703
- Important anchors: 29
- Public surface entries: 15
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/registry/builtInCommands.ts` | 301 | 3 | line 100 `agentsPlatform`; line 108 `proactive`; line 112 `briefCommand` | Inference: command registry helper for commands/registry. |
| `restored-src/src/commands/registry/remoteFiltering.ts` | 100 | 4 | line 33 `REMOTE_SAFE_COMMANDS`; line 65 `BRIDGE_SAFE_COMMANDS`; line 86 `isBridgeSafeCommand` | Inference: command registry helper for commands/registry. |
| `restored-src/src/commands/registry/dynamicLoading.ts` | 96 | 1 | line 12 `getSkills`; line 60 `getWorkflowCommands`; line 71 `loadAllCommands` | Inference: command registry helper for commands/registry. |
| `restored-src/src/commands/registry/skillSelectors.ts` | 93 | 2 | line 8 `MemoizedCommandSelector`; line 20 `getMcpSkillCommands`; line 34 `createSkillToolCommandSelectors` | Inference: command registry helper for commands/registry. |
| `restored-src/src/commands/registry/lookup.ts` | 72 | 4 | line 5 `findCommand`; line 17 `hasCommand`; line 21 `getCommand` | Inference: command registry helper for commands/registry. |
| `restored-src/src/commands/registry/availability.ts` | 41 | 1 | line 14 `meetsAvailabilityRequirement` | Inference: command registry helper for commands/registry. |

### `commands/release-notes`

- Files: 2
- Lines: 61
- Important anchors: 5
- Public surface entries: 2
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/release-notes/release-notes.ts` | 50 | 1 | line 9 `formatReleaseNotes`; line 19 `call` | Inference: slash command implementation or command registry support for commands/release-notes. |
| `restored-src/src/commands/release-notes/index.ts` | 11 | 1 | line 3 `releaseNotes`; line 8 `load`; line 11 `default` | Inference: slash command implementation or command registry support for commands/release-notes. |

### `commands/reload-plugins`

- Files: 2
- Lines: 79
- Important anchors: 5
- Public surface entries: 2
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/reload-plugins/reload-plugins.ts` | 61 | 1 | line 10 `call`; line 59 `n` | Inference: slash command implementation or command registry support for commands/reload-plugins. |
| `restored-src/src/commands/reload-plugins/index.ts` | 18 | 1 | line 7 `reloadPlugins`; line 15 `load`; line 18 `default` | Inference: slash command implementation or command registry support for commands/reload-plugins. |

### `commands/remote-env`

- Files: 2
- Lines: 21
- Important anchors: 5
- Public surface entries: 2
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/remote-env/index.ts` | 15 | 1 | line 5 `default`; line 9 `isEnabled`; line 11 `isHidden` | Inference: slash command implementation or command registry support for commands/remote-env. |
| `restored-src/src/commands/remote-env/remote-env.tsx` | 6 | 1 | line 4 `call` | Inference: Ink/React UI surface for commands/remote-env. |

### `commands/remote-setup`

- Files: 3
- Lines: 388
- Important anchors: 26
- Public surface entries: 9
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/remote-setup/remote-setup.tsx` | 186 | 1 | line 13 `CheckResult`; line 23 `checkLoginState`; line 62 `errorMessage` | Inference: Ink/React UI surface for commands/remote-setup. |
| `restored-src/src/commands/remote-setup/api.ts` | 182 | 7 | line 7 `CCR_BYOC_BETA_HEADER`; line 16 `RedactedGithubToken`; line 18 `constructor` | Inference: slash command implementation or command registry support for commands/remote-setup. |
| `restored-src/src/commands/remote-setup/index.ts` | 20 | 1 | line 5 `web`; line 11 `isEnabled`; line 14 `isHidden` | Inference: slash command implementation or command registry support for commands/remote-setup. |

### `commands/rename`

- Files: 3
- Lines: 166
- Important anchors: 5
- Public surface entries: 3
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/rename/rename.ts` | 87 | 1 | line 21 `call` | Inference: slash command implementation or command registry support for commands/rename. |
| `restored-src/src/commands/rename/generateSessionName.ts` | 67 | 1 | line 10 `generateSessionName` | Inference: slash command implementation or command registry support for commands/rename. |
| `restored-src/src/commands/rename/index.ts` | 12 | 1 | line 3 `rename`; line 9 `load`; line 12 `default` | Inference: slash command implementation or command registry support for commands/rename. |

### `commands/resume`

- Files: 2
- Lines: 286
- Important anchors: 14
- Public surface entries: 3
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/resume/resume.tsx` | 274 | 2 | line 23 `ResumeResult`; line 31 `resumeHelpMessage`; line 39 `ResumeError` | Inference: Ink/React UI surface for commands/resume. |
| `restored-src/src/commands/resume/index.ts` | 12 | 1 | line 3 `resume`; line 9 `load`; line 12 `default` | Inference: slash command implementation or command registry support for commands/resume. |

### `commands/review`

- Files: 4
- Lines: 482
- Important anchors: 16
- Public surface entries: 7
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/review/reviewRemote.ts` | 316 | 4 | line 15 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 36 `sessionOverageConfirmed`; line 38 `confirmOverage` | Inference: slash command implementation or command registry support for commands/review. |
| `restored-src/src/commands/review/UltrareviewOverageDialog.tsx` | 95 | 1 | line 6 `Props`; line 7 `onProceed`; line 8 `onCancel` | Inference: Ink/React UI surface for commands/review. |
| `restored-src/src/commands/review/ultrareviewCommand.tsx` | 57 | 1 | line 6 `contentBlocksToString`; line 9 `launchAndDone`; line 28 `call` | Inference: React component or UI helper for commands/review. |
| `restored-src/src/commands/review/ultrareviewEnabled.ts` | 14 | 1 | line 8 `isUltrareviewEnabled` | Inference: slash command implementation or command registry support for commands/review. |

### `commands/rewind`

- Files: 2
- Lines: 26
- Important anchors: 4
- Public surface entries: 2
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/rewind/index.ts` | 13 | 1 | line 3 `rewind`; line 10 `load`; line 13 `default` | Inference: slash command implementation or command registry support for commands/rewind. |
| `restored-src/src/commands/rewind/rewind.ts` | 13 | 1 | line 4 `call` | Inference: slash command implementation or command registry support for commands/rewind. |

### `commands/sandbox-toggle`

- Files: 2
- Lines: 132
- Important anchors: 6
- Public surface entries: 2
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/sandbox-toggle/sandbox-toggle.tsx` | 82 | 1 | line 10 `call` | Inference: Ink/React UI surface for commands/sandbox-toggle. |
| `restored-src/src/commands/sandbox-toggle/index.ts` | 50 | 1 | line 5 `command`; line 7 `description`; line 39 `isHidden` | Inference: slash command implementation or command registry support for commands/sandbox-toggle. |

### `commands/session`

- Files: 2
- Lines: 155
- Important anchors: 14
- Public surface entries: 2
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/session/session.tsx` | 139 | 1 | line 11 `Props`; line 12 `onDone`; line 14 `SessionInfo` | Inference: Ink/React UI surface for commands/session. |
| `restored-src/src/commands/session/index.ts` | 16 | 1 | line 4 `session`; line 9 `isEnabled`; line 10 `isHidden` | Inference: slash command implementation or command registry support for commands/session. |

### `commands/skills`

- Files: 2
- Lines: 17
- Important anchors: 4
- Public surface entries: 2
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/skills/index.ts` | 10 | 1 | line 3 `skills`; line 7 `load`; line 10 `default` | Inference: slash command implementation or command registry support for commands/skills. |
| `restored-src/src/commands/skills/skills.tsx` | 7 | 1 | line 5 `call` | Inference: Ink/React UI surface for commands/skills. |

### `commands/stats`

- Files: 2
- Lines: 16
- Important anchors: 4
- Public surface entries: 2
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/stats/index.ts` | 10 | 1 | line 3 `stats`; line 7 `load`; line 10 `default` | Inference: slash command implementation or command registry support for commands/stats. |
| `restored-src/src/commands/stats/stats.tsx` | 6 | 1 | line 4 `call` | Inference: Ink/React UI surface for commands/stats. |

### `commands/status`

- Files: 2
- Lines: 19
- Important anchors: 4
- Public surface entries: 2
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/status/index.ts` | 12 | 1 | line 3 `status`; line 9 `load`; line 12 `default` | Inference: slash command implementation or command registry support for commands/status. |
| `restored-src/src/commands/status/status.tsx` | 7 | 1 | line 5 `call` | Inference: Ink/React UI surface for commands/status. |

### `commands/stickers`

- Files: 2
- Lines: 27
- Important anchors: 4
- Public surface entries: 2
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/stickers/stickers.ts` | 16 | 1 | line 4 `call` | Inference: slash command implementation or command registry support for commands/stickers. |
| `restored-src/src/commands/stickers/index.ts` | 11 | 1 | line 3 `stickers`; line 8 `load`; line 11 `default` | Inference: slash command implementation or command registry support for commands/stickers. |

### `commands/tag`

- Files: 2
- Lines: 226
- Important anchors: 8
- Public surface entries: 2
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/tag/tag.tsx` | 214 | 1 | line 15 `ConfirmRemoveTag`; line 72 `ToggleTagAndClose`; line 181 `ShowHelp` | Inference: Ink/React UI surface for commands/tag. |
| `restored-src/src/commands/tag/index.ts` | 12 | 1 | line 3 `tag`; line 7 `isEnabled`; line 9 `load` | Inference: slash command implementation or command registry support for commands/tag. |

### `commands/tasks`

- Files: 2
- Lines: 18
- Important anchors: 4
- Public surface entries: 2
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/tasks/index.ts` | 11 | 1 | line 3 `tasks`; line 8 `load`; line 11 `default` | Inference: slash command implementation or command registry support for commands/tasks. |
| `restored-src/src/commands/tasks/tasks.tsx` | 7 | 1 | line 5 `call` | Inference: Ink/React UI surface for commands/tasks. |

### `commands/terminalSetup`

- Files: 2
- Lines: 553
- Important anchors: 16
- Public surface entries: 8
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/terminalSetup/terminalSetup.tsx` | 530 | 7 | line 23 `EOL`; line 26 `NATIVE_CSIU_TERMINALS`; line 39 `isVSCodeRemoteSSH` | Inference: slash command implementation or command registry support for commands/terminalSetup. |
| `restored-src/src/commands/terminalSetup/index.ts` | 23 | 1 | line 5 `NATIVE_CSIU_TERMINALS`; line 12 `terminalSetup`; line 20 `load` | Inference: slash command implementation or command registry support for commands/terminalSetup. |

### `commands/theme`

- Files: 2
- Lines: 66
- Important anchors: 6
- Public surface entries: 2
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/theme/theme.tsx` | 56 | 1 | line 8 `Props`; line 13 `ThemePickerCommand`; line 54 `call` | Inference: Ink/React UI surface for commands/theme. |
| `restored-src/src/commands/theme/index.ts` | 10 | 1 | line 3 `theme`; line 7 `load`; line 10 `default` | Inference: slash command implementation or command registry support for commands/theme. |

### `commands/thinkback`

- Files: 2
- Lines: 566
- Important anchors: 16
- Public surface entries: 3
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/thinkback/thinkback.tsx` | 553 | 2 | line 28 `INTERNAL_MARKETPLACE_NAME`; line 29 `INTERNAL_MARKETPLACE_REPO`; line 30 `OFFICIAL_MARKETPLACE_REPO` | Inference: Ink/React UI surface for commands/thinkback. |
| `restored-src/src/commands/thinkback/index.ts` | 13 | 1 | line 4 `thinkback`; line 8 `isEnabled`; line 10 `load` | Inference: slash command implementation or command registry support for commands/thinkback. |

### `commands/thinkback-play`

- Files: 2
- Lines: 60
- Important anchors: 8
- Public surface entries: 2
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/thinkback-play/thinkback-play.ts` | 43 | 1 | line 7 `INTERNAL_MARKETPLACE_NAME`; line 8 `SKILL_NAME`; line 10 `getPluginId` | Inference: slash command implementation or command registry support for commands/thinkback-play. |
| `restored-src/src/commands/thinkback-play/index.ts` | 17 | 1 | line 6 `thinkbackPlay`; line 10 `isEnabled`; line 14 `load` | Inference: slash command implementation or command registry support for commands/thinkback-play. |

### `commands/upgrade`

- Files: 2
- Lines: 53
- Important anchors: 5
- Public surface entries: 2
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/upgrade/upgrade.tsx` | 37 | 1 | line 9 `call` | Inference: React component or UI helper for commands/upgrade. |
| `restored-src/src/commands/upgrade/index.ts` | 16 | 1 | line 5 `upgrade`; line 10 `isEnabled`; line 13 `load` | Inference: slash command implementation or command registry support for commands/upgrade. |

### `commands/usage`

- Files: 2
- Lines: 15
- Important anchors: 3
- Public surface entries: 2
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/usage/index.ts` | 9 | 1 | line 3 `default`; line 8 `load` | Inference: slash command implementation or command registry support for commands/usage. |
| `restored-src/src/commands/usage/usage.tsx` | 6 | 1 | line 4 `call` | Inference: Ink/React UI surface for commands/usage. |

### `commands/vim`

- Files: 2
- Lines: 49
- Important anchors: 5
- Public surface entries: 2
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/vim/vim.ts` | 38 | 1 | line 2 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 8 `call` | Inference: slash command implementation or command registry support for commands/vim. |
| `restored-src/src/commands/vim/index.ts` | 11 | 1 | line 3 `command`; line 8 `load`; line 11 `default` | Inference: slash command implementation or command registry support for commands/vim. |

### `commands/voice`

- Files: 2
- Lines: 170
- Important anchors: 7
- Public surface entries: 2
- Role: Inference: slash command implementations and command-support modules.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/commands/voice/voice.ts` | 150 | 1 | line 14 `LANG_HINT_MAX_SHOWS`; line 16 `call` | Inference: slash command implementation or command registry support for commands/voice. |
| `restored-src/src/commands/voice/index.ts` | 20 | 1 | line 7 `voice`; line 12 `isEnabled`; line 13 `isHidden` | Inference: slash command implementation or command registry support for commands/voice. |

### `components`

- Files: 113
- Lines: 24266
- Important anchors: 682
- Public surface entries: 198
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/LogSelector.tsx` | 1574 | 2 | line 33 `AgenticSearchState`; line 45 `LogSelectorProps`; line 58 `LogTreeNode` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/Stats.tsx` | 1227 | 1 | line 27 `formatPeakDay`; line 34 `Props`; line 39 `StatsResult` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/VirtualMessageList.tsx` | 1081 | 3 | line 15 `HEADROOM`; line 24 `fallbackLowerCache`; line 25 `defaultExtractSearchText` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/ScrollKeybindingHandler.tsx` | 1011 | 13 | line 115 `shouldClearSelectionOnKey`; line 132 `selectionFocusMoveForKey`; line 142 `WheelAccelState` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/Messages.tsx` | 833 | 6 | line 55 `LogoHeader`; line 80 `proactiveModule`; line 81 `BRIEF_TOOL_NAME` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/MessageSelector.tsx` | 830 | 3 | line 19 `isTextBlock`; line 31 `RestoreOption`; line 32 `isSummarizeOption` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/FullscreenLayout.tsx` | 636 | 6 | line 20 `MODAL_TRANSCRIPT_PEEK`; line 26 `ScrollChromeContext`; line 31 `Props` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/ConsoleOAuthFlow.tsx` | 630 | 1 | line 20 `Props`; line 21 `onDone`; line 26 `OAuthStatus` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/Message.tsx` | 626 | 4 | line 32 `Props`; line 58 `MessageImpl`; line 356 `UserMessage` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/Feedback.tsx` | 591 | 3 | line 34 `GITHUB_URL_LIMIT`; line 35 `GITHUB_ISSUES_REPO_URL`; line 36 `Props` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/Spinner.tsx` | 561 | 4 | line 39 `SpinnerMode`; line 40 `DEFAULT_CHARACTERS`; line 41 `SPINNER_FRAMES` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/ContextVisualization.tsx` | 488 | 1 | line 12 `RESERVED_CATEGORY_NAME`; line 21 `CollapseStatus`; line 74 `SOURCE_DISPLAY_ORDER` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/messageActions.tsx` | 449 | 17 | line 11 `NavigableType`; line 12 `NavigableOf`; line 15 `NavigableMessage` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/ModelPicker.tsx` | 447 | 2 | line 21 `Props`; line 24 `onSelect`; line 38 `NO_PREFERENCE` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/BridgeDialog.tsx` | 400 | 1 | line 17 `Props`; line 20 `BridgeDialog`; line 343 `_temp14` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/MessageRow.tsx` | 382 | 6 | line 15 `Props`; line 50 `hasContentAfterIndex`; line 93 `MessageRowImpl` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/TaskListV2.tsx` | 377 | 1 | line 17 `Props`; line 21 `RECENT_COMPLETED_TTL_MS`; line 22 `byIdAsc` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/GlobalSearchDialog.tsx` | 342 | 2 | line 18 `Props`; line 22 `Match`; line 27 `VISIBLE_RESULTS` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/RemoteEnvironmentDialog.tsx` | 339 | 1 | line 20 `DIALOG_TITLE`; line 21 `SETUP_HINT`; line 22 `Props` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/ThemePicker.tsx` | 332 | 2 | line 19 `ThemePickerProps`; line 20 `onThemeSelect`; line 30 `ThemePicker` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/StatusLine.tsx` | 323 | 3 | line 30 `statusLineShouldDisplay`; line 36 `buildStatusLineCommandInput`; line 128 `Props` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/MarkdownTable.tsx` | 321 | 1 | line 15 `SAFETY_MARGIN`; line 18 `MIN_COLUMN_WIDTH`; line 25 `MAX_ROW_LINES` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/CoordinatorAgentStatus.tsx` | 272 | 3 | line 31 `getVisibleAgentTasks`; line 34 `CoordinatorTaskPanel`; line 83 `useCoordinatorTaskCount` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/ResumeTask.tsx` | 267 | 1 | line 17 `Props`; line 18 `onSelect`; line 19 `onCancel` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/EffortCallout.tsx` | 264 | 2 | line 14 `EffortCalloutSelection`; line 15 `Props`; line 17 `onDone` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/Onboarding.tsx` | 243 | 2 | line 22 `StepId`; line 23 `OnboardingStep`; line 27 `Props` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/QuickOpenDialog.tsx` | 243 | 1 | line 17 `Props`; line 18 `onDone`; line 19 `onInsert` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/Markdown.tsx` | 235 | 2 | line 11 `Props`; line 22 `TOKEN_CACHE_MAX`; line 23 `tokenCache` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/WorktreeExitDialog.tsx` | 230 | 1 | line 17 `recordWorktreeExit`; line 23 `Props`; line 29 `WorktreeExitDialog` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/MCPServerDesktopImportDialog.tsx` | 202 | 1 | line 14 `Props`; line 17 `onDone`; line 19 `MCPServerDesktopImportDialog` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/AutoUpdater.tsx` | 197 | 1 | line 15 `Props`; line 17 `onChangeIsUpdating`; line 18 `onAutoUpdaterResult` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/SessionPreview.tsx` | 193 | 1 | line 15 `Props`; line 17 `onExit`; line 18 `onSelect` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/DesktopHandoff.tsx` | 192 | 2 | line 12 `DESKTOP_DOCS_URL`; line 13 `getDownloadUrl`; line 21 `DesktopHandoffState` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/NativeAutoUpdater.tsx` | 192 | 1 | line 19 `getErrorType`; line 43 `Props`; line 45 `onChangeIsUpdating` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/HighlightedCode.tsx` | 189 | 1 | line 11 `Props`; line 17 `DEFAULT_WIDTH`; line 18 `HighlightedCode` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/StructuredDiff.tsx` | 189 | 1 | line 11 `Props`; line 32 `CachedRender`; line 41 `RENDER_CACHE` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/TeleportError.tsx` | 188 | 3 | line 10 `TeleportLocalErrorType`; line 11 `TeleportErrorProps`; line 12 `onComplete` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/FileEditToolDiff.tsx` | 180 | 1 | line 14 `Props`; line 18 `DiffData`; line 23 `FileEditToolDiff` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/TokenWarning.tsx` | 178 | 1 | line 10 `Props`; line 21 `CollapseLabel`; line 87 `TokenWarning` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/FileEditToolUseRejectedMessage.tsx` | 169 | 1 | line 11 `MAX_LINES_TO_RENDER`; line 12 `Props`; line 24 `FileEditToolUseRejectedMessage` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/ShowInIDEPrompt.tsx` | 169 | 1 | line 10 `Props`; line 13 `onChange`; line 19 `setFocusedOption` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/IdeOnboardingDialog.tsx` | 166 | 2 | line 10 `Props`; line 11 `onDone`; line 14 `IdeOnboardingDialog` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/TeleportResumeWrapper.tsx` | 166 | 1 | line 11 `TeleportResumeWrapperProps`; line 12 `onComplete`; line 13 `onCancel` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/InvalidConfigDialog.tsx` | 155 | 1 | line 12 `InvalidConfigHandlerProps`; line 15 `InvalidConfigDialogProps`; line 18 `onExit` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/IdeAutoConnectDialog.tsx` | 153 | 4 | line 8 `IdeAutoConnectDialogProps`; line 9 `onComplete`; line 11 `IdeAutoConnectDialog` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/ThinkingToggle.tsx` | 152 | 2 | line 12 `Props`; line 14 `onSelect`; line 18 `ThinkingToggle` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/SkillImprovementSurvey.tsx` | 151 | 1 | line 9 `Props`; line 13 `handleSelect`; line 15 `setInputValue` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/ValidationErrorsList.tsx` | 147 | 1 | line 12 `buildNestedTree`; line 62 `ValidationErrorsList`; line 128 `_temp3` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/AutoModeOptInDialog.tsx` | 141 | 2 | line 10 `AUTO_MODE_DESCRIPTION`; line 11 `Props`; line 12 `onAccept` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/TeleportProgress.tsx` | 139 | 2 | line 9 `Props`; line 13 `SPINNER_FRAMES`; line 30 `TeleportProgress` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/VimTextInput.tsx` | 139 | 2 | line 10 `Props`; line 13 `VimTextInput`; line 137 `_temp` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/TagTabs.tsx` | 138 | 1 | line 7 `ALL_TAB_LABEL`; line 8 `TAB_PADDING`; line 9 `HASH_PREFIX_LENGTH` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/ClaudeMdExternalIncludesDialog.tsx` | 136 | 1 | line 9 `Props`; line 10 `onDone`; line 14 `ClaudeMdExternalIncludesDialog` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/AgentProgressLine.tsx` | 135 | 1 | line 6 `Props`; line 23 `AgentProgressLine` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/BaseTextInput.tsx` | 135 | 1 | line 10 `BaseTextInputComponentProps`; line 22 `BaseTextInput`; line 59 `onInput` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/MCPServerMultiselectDialog.tsx` | 132 | 1 | line 13 `Props`; line 15 `onDone`; line 17 `MCPServerMultiselectDialog` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/ExportDialog.tsx` | 127 | 1 | line 16 `ExportDialogProps`; line 24 `ExportOption`; line 25 `ExportDialog` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/WorkflowMultiselectDialog.tsx` | 127 | 1 | line 11 `WorkflowOption`; line 15 `Props`; line 16 `onSubmit` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/FileEditToolUpdatedMessage.tsx` | 123 | 1 | line 9 `Props`; line 18 `FileEditToolUpdatedMessage`; line 112 `_temp4` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/TextInput.tsx` | 123 | 2 | line 16 `BARS`; line 19 `CURSOR_WAVEFORM_WIDTH`; line 23 `SMOOTH` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/ApproveApiKey.tsx` | 122 | 1 | line 7 `Props`; line 9 `onDone`; line 11 `ApproveApiKey` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/ClaudeInChromeOnboarding.tsx` | 120 | 1 | line 9 `CHROME_EXTENSION_URL`; line 10 `CHROME_PERMISSIONS_URL`; line 11 `Props` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/CompactSummary.tsx` | 117 | 1 | line 10 `Props`; line 14 `CompactSummary` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/HistorySearchDialog.tsx` | 117 | 1 | line 13 `Props`; line 15 `onSelect`; line 16 `onCancel` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/IdleReturnDialog.tsx` | 117 | 1 | line 7 `IdleReturnAction`; line 8 `Props`; line 11 `onDone` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/FallbackToolUseErrorMessage.tsx` | 115 | 1 | line 11 `MAX_RENDERED_LINES`; line 12 `Props`; line 16 `FallbackToolUseErrorMessage` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/TeleportStash.tsx` | 115 | 1 | line 10 `TeleportStashProps`; line 11 `onStashAndContinue`; line 12 `onCancel` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/MCPServerApprovalDialog.tsx` | 114 | 1 | line 8 `Props`; line 10 `onDone`; line 12 `MCPServerApprovalDialog` | Inference: React component or UI helper for components. |
| `restored-src/src/components/OutputStylePicker.tsx` | 111 | 2 | line 11 `DEFAULT_OUTPUT_STYLE_LABEL`; line 12 `DEFAULT_OUTPUT_STYLE_DESCRIPTION`; line 13 `mapConfigsToOptions` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/SessionBackgroundHint.tsx` | 107 | 1 | line 14 `Props`; line 15 `onBackgroundSession`; line 27 `SessionBackgroundHint` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/DevChannelsDialog.tsx` | 104 | 1 | line 8 `Props`; line 10 `onAccept`; line 12 `DevChannelsDialog` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/PackageManagerAutoUpdater.tsx` | 103 | 1 | line 12 `Props`; line 14 `onChangeIsUpdating`; line 15 `onAutoUpdaterResult` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/TeleportRepoMismatchDialog.tsx` | 103 | 1 | line 9 `Props`; line 12 `onSelectPath`; line 13 `onCancel` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/ChannelDowngradeDialog.tsx` | 101 | 2 | line 6 `ChannelDowngradeChoice`; line 7 `Props`; line 9 `onChoice` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/SandboxViolationExpandedView.tsx` | 98 | 1 | line 12 `formatTime`; line 20 `SandboxViolationExpandedView`; line 96 `_temp` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/PrBadge.tsx` | 96 | 1 | line 5 `Props`; line 11 `PrBadge`; line 83 `getPrStatusColor` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/DiagnosticsDisplay.tsx` | 94 | 1 | line 10 `DiagnosticsAttachment`; line 13 `DiagnosticsDisplayProps`; line 17 `DiagnosticsDisplay` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/NotebookEditToolUseRejectedMessage.tsx` | 91 | 1 | line 8 `Props`; line 16 `NotebookEditToolUseRejectedMessage` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/AutoUpdaterWrapper.tsx` | 90 | 1 | line 11 `Props`; line 13 `onChangeIsUpdating`; line 14 `onAutoUpdaterResult` | Inference: React component or UI helper for components. |
| `restored-src/src/components/InvalidSettingsDialog.tsx` | 88 | 1 | line 8 `Props`; line 10 `onContinue`; line 11 `onExit` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/BypassPermissionsModeDialog.tsx` | 86 | 1 | line 9 `Props`; line 10 `onAccept`; line 12 `BypassPermissionsModeDialog` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/LanguagePicker.tsx` | 85 | 1 | line 7 `Props`; line 9 `onComplete`; line 10 `onCancel` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/AwsAuthStatusBox.tsx` | 81 | 1 | line 5 `URL_RE`; line 6 `AwsAuthStatusBox`; line 71 `_temp` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/TeammateViewHeader.tsx` | 81 | 1 | line 14 `TeammateViewHeader`; line 79 `_temp` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/MessageResponse.tsx` | 77 | 1 | line 6 `Props`; line 10 `MessageResponse`; line 62 `MessageResponseContext` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/RemoteCallout.tsx` | 75 | 2 | line 9 `RemoteCalloutSelection`; line 10 `Props`; line 11 `onDone` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/ClickableImageRef.tsx` | 72 | 1 | line 9 `Props`; line 23 `ClickableImageRef` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/SearchBox.tsx` | 71 | 1 | line 4 `Props`; line 14 `SearchBox` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/MessageTimestamp.tsx` | 62 | 1 | line 6 `Props`; line 10 `MessageTimestamp`; line 60 `_temp` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/IdeStatusIndicator.tsx` | 57 | 1 | line 8 `IdeStatusIndicatorProps`; line 12 `IdeStatusIndicator` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/ConfigurableShortcutHint.tsx` | 56 | 1 | line 6 `Props`; line 33 `ConfigurableShortcutHint` | Inference: React component or UI helper for components. |
| `restored-src/src/components/App.tsx` | 55 | 1 | line 8 `Props`; line 9 `getFpsMetrics`; line 19 `App` | Inference: React component or UI helper for components. |
| `restored-src/src/components/BashModeProgress.tsx` | 55 | 1 | line 8 `Props`; line 13 `BashModeProgress` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/KeybindingWarnings.tsx` | 54 | 1 | line 13 `KeybindingWarnings`; line 43 `_temp4`; line 46 `_temp3` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/StatusNotices.tsx` | 54 | 1 | line 9 `Props`; line 18 `StatusNotices` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/CtrlOToExpand.tsx` | 50 | 3 | line 13 `SubAgentContext`; line 14 `SubAgentProvider`; line 29 `CtrlOToExpand` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/CostThresholdDialog.tsx` | 49 | 1 | line 6 `Props`; line 7 `onDone`; line 9 `CostThresholdDialog` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/DevBar.tsx` | 48 | 1 | line 8 `shouldShowDevBar`; line 11 `DevBar`; line 46 `_temp` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/ExitFlow.tsx` | 47 | 1 | line 6 `GOODBYE_MESSAGES`; line 7 `getRandomGoodbyeMessage`; line 10 `Props` | Inference: React component or UI helper for components. |
| `restored-src/src/components/ContextSuggestions.tsx` | 46 | 1 | line 8 `Props`; line 11 `ContextSuggestions`; line 44 `_temp` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/FastIcon.tsx` | 45 | 2 | line 9 `Props`; line 12 `FastIcon`; line 36 `getFastIconString` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/OffscreenFreeze.tsx` | 43 | 1 | line 5 `Props`; line 23 `OffscreenFreeze` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/EffortIndicator.ts` | 42 | 2 | line 8 `EffortLevel`; line 9 `EffortValue`; line 18 `getEffortNotificationText` | Inference: React component or UI helper for components. |
| `restored-src/src/components/FilePathLink.tsx` | 42 | 1 | line 5 `Props`; line 17 `FilePathLink` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/MessageModel.tsx` | 42 | 1 | line 6 `Props`; line 10 `MessageModel`; line 40 `_temp` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/ToolUseLoader.tsx` | 41 | 1 | line 6 `Props`; line 11 `ToolUseLoader` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/MemoryUsageIndicator.tsx` | 36 | 1 | line 5 `MemoryUsageIndicator` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/StructuredDiffList.tsx` | 29 | 1 | line 6 `Props`; line 16 `StructuredDiffList` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/SentryErrorBoundary.ts` | 28 | 1 | line 3 `Props`; line 7 `State`; line 11 `SentryErrorBoundary` | Inference: React component or UI helper for components. |
| `restored-src/src/components/FallbackToolUseRejectedMessage.tsx` | 15 | 1 | line 5 `FallbackToolUseRejectedMessage` | Inference: React component or UI helper for components. |
| `restored-src/src/components/InterruptedByUser.tsx` | 14 | 1 | line 4 `InterruptedByUser` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/MCPServerDialogCopy.tsx` | 14 | 1 | line 4 `MCPServerDialogCopy` | Inference: Ink/React UI surface for components. |
| `restored-src/src/components/PressEnterToContinue.tsx` | 14 | 1 | line 4 `PressEnterToContinue` | Inference: Ink/React UI surface for components. |

### `components/agents`

- Files: 13
- Lines: 3021
- Important anchors: 89
- Public surface entries: 24
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/agents/AgentsMenu.tsx` | 799 | 1 | line 25 `Props`; line 31 `AgentsMenu`; line 770 `_temp0` | Inference: Ink/React UI surface for components/agents. |
| `restored-src/src/components/agents/ToolSelector.tsx` | 561 | 1 | line 31 `Props`; line 37 `ToolBucket`; line 42 `ToolBuckets` | Inference: Ink/React UI surface for components/agents. |
| `restored-src/src/components/agents/AgentsList.tsx` | 439 | 1 | line 14 `Props`; line 22 `AgentsList`; line 404 `_temp1` | Inference: Ink/React UI surface for components/agents. |
| `restored-src/src/components/agents/agentFileUtils.ts` | 272 | 8 | line 20 `formatAgentAsMarkdown`; line 60 `getAgentDirectoryPath`; line 79 `getRelativeAgentDirectoryPath` | Inference: React component or UI helper for components/agents. |
| `restored-src/src/components/agents/AgentDetail.tsx` | 219 | 1 | line 15 `Props`; line 19 `onBack`; line 21 `AgentDetail` | Inference: Ink/React UI surface for components/agents. |
| `restored-src/src/components/agents/generateAgent.ts` | 197 | 1 | line 14 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 20 `GeneratedAgent`; line 26 `AGENT_CREATION_SYSTEM_PROMPT` | Inference: React component or UI helper for components/agents. |
| `restored-src/src/components/agents/AgentEditor.tsx` | 177 | 1 | line 18 `Props`; line 21 `onSaved`; line 22 `onBack` | Inference: Ink/React UI surface for components/agents. |
| `restored-src/src/components/agents/ColorPicker.tsx` | 111 | 1 | line 8 `ColorOption`; line 9 `COLOR_OPTIONS`; line 10 `Props` | Inference: Ink/React UI surface for components/agents. |
| `restored-src/src/components/agents/validateAgent.ts` | 109 | 3 | line 9 `AgentValidationResult`; line 15 `validateAgentType`; line 35 `validateAgent` | Inference: React component or UI helper for components/agents. |
| `restored-src/src/components/agents/ModelSelector.tsx` | 67 | 1 | line 6 `ModelSelectorProps`; line 8 `onComplete`; line 11 `ModelSelector` | Inference: Ink/React UI surface for components/agents. |
| `restored-src/src/components/agents/types.ts` | 27 | 3 | line 4 `AGENT_PATHS`; line 10 `WithPreviousMode`; line 11 `WithAgent` | Inference: React component or UI helper for components/agents. |
| `restored-src/src/components/agents/AgentNavigationFooter.tsx` | 25 | 1 | line 5 `Props`; line 8 `AgentNavigationFooter` | Inference: Ink/React UI surface for components/agents. |
| `restored-src/src/components/agents/utils.ts` | 18 | 1 | line 5 `getAgentSourceDisplayName` | Inference: React component or UI helper for components/agents. |

### `components/agents/new-agent-creation`

- Files: 1
- Lines: 96
- Important anchors: 5
- Public surface entries: 1
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/agents/new-agent-creation/CreateAgentWizard.tsx` | 96 | 1 | line 20 `Props`; line 23 `onComplete`; line 24 `onCancel` | Inference: React component or UI helper for components/agents/new-agent-creation. |

### `components/agents/new-agent-creation/wizard-steps`

- Files: 12
- Lines: 1407
- Important anchors: 25
- Public surface entries: 12
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/agents/new-agent-creation/wizard-steps/ConfirmStep.tsx` | 377 | 1 | line 20 `Props`; line 23 `onSave`; line 24 `onSaveAndEdit` | Inference: Ink/React UI surface for components/agents/new-agent-creation/wizard-steps. |
| `restored-src/src/components/agents/new-agent-creation/wizard-steps/GenerateStep.tsx` | 142 | 1 | line 16 `GenerateStep`; line 77 `handleGenerate` | Inference: Ink/React UI surface for components/agents/new-agent-creation/wizard-steps. |
| `restored-src/src/components/agents/new-agent-creation/wizard-steps/PromptStep.tsx` | 127 | 1 | line 13 `PromptStep` | Inference: Ink/React UI surface for components/agents/new-agent-creation/wizard-steps. |
| `restored-src/src/components/agents/new-agent-creation/wizard-steps/DescriptionStep.tsx` | 122 | 1 | line 13 `DescriptionStep` | Inference: Ink/React UI surface for components/agents/new-agent-creation/wizard-steps. |
| `restored-src/src/components/agents/new-agent-creation/wizard-steps/MemoryStep.tsx` | 112 | 1 | line 14 `MemoryOption`; line 18 `MemoryStep` | Inference: Ink/React UI surface for components/agents/new-agent-creation/wizard-steps. |
| `restored-src/src/components/agents/new-agent-creation/wizard-steps/TypeStep.tsx` | 102 | 1 | line 14 `Props`; line 17 `TypeStep` | Inference: Ink/React UI surface for components/agents/new-agent-creation/wizard-steps. |
| `restored-src/src/components/agents/new-agent-creation/wizard-steps/ColorStep.tsx` | 83 | 1 | line 13 `ColorStep`; line 39 `getSystemPrompt` | Inference: Ink/React UI surface for components/agents/new-agent-creation/wizard-steps. |
| `restored-src/src/components/agents/new-agent-creation/wizard-steps/LocationStep.tsx` | 79 | 1 | line 12 `LocationStep` | Inference: Ink/React UI surface for components/agents/new-agent-creation/wizard-steps. |
| `restored-src/src/components/agents/new-agent-creation/wizard-steps/MethodStep.tsx` | 79 | 1 | line 11 `MethodStep` | Inference: Ink/React UI surface for components/agents/new-agent-creation/wizard-steps. |
| `restored-src/src/components/agents/new-agent-creation/wizard-steps/ConfirmStepWrapper.tsx` | 73 | 1 | line 13 `Props`; line 16 `onComplete`; line 18 `ConfirmStepWrapper` | Inference: React component or UI helper for components/agents/new-agent-creation/wizard-steps. |
| `restored-src/src/components/agents/new-agent-creation/wizard-steps/ToolsStep.tsx` | 60 | 1 | line 11 `Props`; line 14 `ToolsStep` | Inference: React component or UI helper for components/agents/new-agent-creation/wizard-steps. |
| `restored-src/src/components/agents/new-agent-creation/wizard-steps/ModelStep.tsx` | 51 | 1 | line 10 `ModelStep` | Inference: React component or UI helper for components/agents/new-agent-creation/wizard-steps. |

### `components/ClaudeCodeHint`

- Files: 1
- Lines: 77
- Important anchors: 5
- Public surface entries: 1
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/ClaudeCodeHint/PluginHintMenu.tsx` | 77 | 1 | line 5 `Props`; line 10 `onResponse`; line 12 `AUTO_DISMISS_MS` | Inference: Ink/React UI surface for components/ClaudeCodeHint. |

### `components/CustomSelect`

- Files: 10
- Lines: 3019
- Important anchors: 55
- Public surface entries: 21
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/CustomSelect/select.tsx` | 689 | 3 | line 16 `getTextContent`; line 28 `BaseOption`; line 35 `OptionWithDescription` | Inference: Ink/React UI surface for components/CustomSelect. |
| `restored-src/src/components/CustomSelect/use-select-navigation.ts` | 653 | 3 | line 13 `State`; line 40 `Action`; line 48 `SetFocusAction` | Inference: React component or UI helper for components/CustomSelect. |
| `restored-src/src/components/CustomSelect/select-input-option.tsx` | 487 | 1 | line 15 `Props`; line 26 `onInputChange`; line 27 `onSubmit` | Inference: Ink/React UI surface for components/CustomSelect. |
| `restored-src/src/components/CustomSelect/use-multi-select-state.ts` | 414 | 3 | line 14 `UseMultiSelectStateProps`; line 47 `onCancel`; line 96 `MultiSelectState` | Inference: Ink/React UI surface for components/CustomSelect. |
| `restored-src/src/components/CustomSelect/use-select-input.ts` | 287 | 2 | line 13 `UseSelectProps`; line 86 `useSelectInput` | Inference: Ink/React UI surface for components/CustomSelect. |
| `restored-src/src/components/CustomSelect/SelectMulti.tsx` | 212 | 2 | line 11 `SelectMultiProps`; line 58 `SelectMulti`; line 212 `_temp` | Inference: Ink/React UI surface for components/CustomSelect. |
| `restored-src/src/components/CustomSelect/use-select-state.ts` | 157 | 3 | line 5 `UseSelectStateProps`; line 44 `SelectState`; line 89 `focusNextOption` | Inference: React component or UI helper for components/CustomSelect. |
| `restored-src/src/components/CustomSelect/select-option.tsx` | 67 | 2 | line 4 `SelectOptionProps`; line 41 `SelectOption` | Inference: React component or UI helper for components/CustomSelect. |
| `restored-src/src/components/CustomSelect/option-map.ts` | 50 | 1 | line 4 `OptionMapItem`; line 13 `default`; line 17 `constructor` | Inference: React component or UI helper for components/CustomSelect. |
| `restored-src/src/components/CustomSelect/index.ts` | 3 | 1 | line 2 `OptionWithDescription` | Inference: React component or UI helper for components/CustomSelect. |

### `components/design-system`

- Files: 16
- Lines: 2238
- Important anchors: 72
- Public surface entries: 25
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/design-system/Tabs.tsx` | 339 | 4 | line 11 `TabsProps`; line 48 `TabsContextValue`; line 56 `TabsContext` | Inference: Ink/React UI surface for components/design-system. |
| `restored-src/src/components/design-system/FuzzyPicker.tsx` | 311 | 1 | line 14 `PickerAction`; line 17 `handler`; line 19 `Props` | Inference: Ink/React UI surface for components/design-system. |
| `restored-src/src/components/design-system/ListItem.tsx` | 243 | 1 | line 7 `ListItemProps`; line 104 `ListItem`; line 148 `getTextColor` | Inference: Ink/React UI surface for components/design-system. |
| `restored-src/src/components/design-system/ThemeProvider.tsx` | 169 | 4 | line 8 `ThemeContextValue`; line 11 `setThemeSetting`; line 12 `setPreviewTheme` | Inference: Ink/React UI surface for components/design-system. |
| `restored-src/src/components/design-system/ThemedBox.tsx` | 155 | 2 | line 13 `ThemedColorProps`; line 23 `BaseStylesWithoutColors`; line 24 `Props` | Inference: Ink/React UI surface for components/design-system. |
| `restored-src/src/components/design-system/Divider.tsx` | 148 | 1 | line 7 `DividerProps`; line 66 `Divider` | Inference: Ink/React UI surface for components/design-system. |
| `restored-src/src/components/design-system/Dialog.tsx` | 137 | 1 | line 11 `DialogProps`; line 15 `onCancel`; line 30 `Dialog` | Inference: Ink/React UI surface for components/design-system. |
| `restored-src/src/components/design-system/ThemedText.tsx` | 123 | 3 | line 11 `TextHoverColorContext`; line 12 `Props`; line 66 `resolveColor` | Inference: Ink/React UI surface for components/design-system. |
| `restored-src/src/components/design-system/StatusIcon.tsx` | 94 | 1 | line 5 `Status`; line 6 `Props`; line 72 `StatusIcon` | Inference: Ink/React UI surface for components/design-system. |
| `restored-src/src/components/design-system/LoadingState.tsx` | 93 | 1 | line 5 `LoadingStateProps`; line 48 `LoadingState` | Inference: Ink/React UI surface for components/design-system. |
| `restored-src/src/components/design-system/ProgressBar.tsx` | 85 | 1 | line 5 `Props`; line 26 `BLOCKS`; line 27 `ProgressBar` | Inference: Ink/React UI surface for components/design-system. |
| `restored-src/src/components/design-system/KeyboardShortcutHint.tsx` | 80 | 1 | line 4 `Props`; line 38 `KeyboardShortcutHint` | Inference: Ink/React UI surface for components/design-system. |
| `restored-src/src/components/design-system/Ratchet.tsx` | 79 | 1 | line 6 `Props`; line 10 `Ratchet` | Inference: Ink/React UI surface for components/design-system. |
| `restored-src/src/components/design-system/Byline.tsx` | 76 | 1 | line 4 `Props`; line 37 `Byline`; line 74 `_temp` | Inference: Ink/React UI surface for components/design-system. |
| `restored-src/src/components/design-system/Pane.tsx` | 76 | 1 | line 7 `PaneProps`; line 33 `Pane` | Inference: Ink/React UI surface for components/design-system. |
| `restored-src/src/components/design-system/color.ts` | 30 | 1 | line 9 `color` | Inference: React component or UI helper for components/design-system. |

### `components/DesktopUpsell`

- Files: 1
- Lines: 170
- Important anchors: 12
- Public surface entries: 3
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/DesktopUpsell/DesktopUpsellStartup.tsx` | 170 | 3 | line 11 `DesktopUpsellConfig`; line 15 `DESKTOP_UPSELL_DEFAULT`; line 19 `getDesktopUpsellConfig` | Inference: Ink/React UI surface for components/DesktopUpsell. |

### `components/diff`

- Files: 3
- Lines: 953
- Important anchors: 15
- Public surface entries: 3
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/diff/DiffDialog.tsx` | 382 | 1 | line 17 `Props`; line 23 `ViewMode`; line 24 `DiffSource` | Inference: Ink/React UI surface for components/diff. |
| `restored-src/src/components/diff/DiffFileList.tsx` | 291 | 1 | line 9 `MAX_VISIBLE_FILES`; line 10 `Props`; line 14 `DiffFileList` | Inference: Ink/React UI surface for components/diff. |
| `restored-src/src/components/diff/DiffDetailView.tsx` | 280 | 1 | line 11 `Props`; line 25 `DiffDetailView` | Inference: Ink/React UI surface for components/diff. |

### `components/FeedbackSurvey`

- Files: 9
- Lines: 1372
- Important anchors: 73
- Public surface entries: 12
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/FeedbackSurvey/useFeedbackSurvey.tsx` | 295 | 1 | line 17 `FeedbackSurveyConfig`; line 27 `TranscriptAskConfig`; line 30 `DEFAULT_FEEDBACK_SURVEY_CONFIG` | Inference: React component or UI helper for components/FeedbackSurvey. |
| `restored-src/src/components/FeedbackSurvey/useMemorySurvey.tsx` | 212 | 1 | line 18 `HIDE_THANKS_AFTER_MS`; line 19 `MEMORY_SURVEY_GATE`; line 20 `MEMORY_SURVEY_EVENT` | Inference: React component or UI helper for components/FeedbackSurvey. |
| `restored-src/src/components/FeedbackSurvey/usePostCompactSurvey.tsx` | 205 | 1 | line 13 `HIDE_THANKS_AFTER_MS`; line 14 `POST_COMPACT_SURVEY_GATE`; line 15 `SURVEY_PROBABILITY` | Inference: React component or UI helper for components/FeedbackSurvey. |
| `restored-src/src/components/FeedbackSurvey/FeedbackSurvey.tsx` | 173 | 1 | line 10 `Props`; line 13 `handleSelect`; line 16 `setInputValue` | Inference: Ink/React UI surface for components/FeedbackSurvey. |
| `restored-src/src/components/FeedbackSurvey/submitTranscriptShare.ts` | 112 | 2 | line 18 `TranscriptShareResult`; line 23 `TranscriptShareTrigger`; line 29 `submitTranscriptShare` | Inference: React component or UI helper for components/FeedbackSurvey. |
| `restored-src/src/components/FeedbackSurvey/FeedbackSurveyView.tsx` | 107 | 2 | line 6 `Props`; line 7 `onSelect`; line 9 `setInputValue` | Inference: Ink/React UI surface for components/FeedbackSurvey. |
| `restored-src/src/components/FeedbackSurvey/useSurveyState.tsx` | 99 | 1 | line 5 `SurveyState`; line 6 `UseSurveyStateOptions`; line 8 `onOpen` | Inference: React component or UI helper for components/FeedbackSurvey. |
| `restored-src/src/components/FeedbackSurvey/TranscriptSharePrompt.tsx` | 87 | 2 | line 6 `TranscriptShareResponse`; line 7 `Props`; line 8 `onSelect` | Inference: Ink/React UI surface for components/FeedbackSurvey. |
| `restored-src/src/components/FeedbackSurvey/useDebouncedDigitInput.ts` | 82 | 1 | line 8 `DEFAULT_DEBOUNCE_MS`; line 18 `useDebouncedDigitInput`; line 28 `setInputValue` | Inference: React component or UI helper for components/FeedbackSurvey. |

### `components/grove`

- Files: 1
- Lines: 462
- Important anchors: 12
- Public surface entries: 3
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/grove/Grove.tsx` | 462 | 3 | line 10 `GroveDecision`; line 11 `Props`; line 14 `onDone` | Inference: Ink/React UI surface for components/grove. |

### `components/HelpV2`

- Files: 3
- Lines: 286
- Important anchors: 7
- Public surface entries: 3
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/HelpV2/HelpV2.tsx` | 183 | 1 | line 14 `Props`; line 20 `HelpV2` | Inference: Ink/React UI surface for components/HelpV2. |
| `restored-src/src/components/HelpV2/Commands.tsx` | 81 | 1 | line 9 `Props`; line 14 `onCancel`; line 17 `Commands` | Inference: Ink/React UI surface for components/HelpV2. |
| `restored-src/src/components/HelpV2/General.tsx` | 22 | 1 | line 5 `General` | Inference: Ink/React UI surface for components/HelpV2. |

### `components/HighlightedCode`

- Files: 1
- Lines: 192
- Important anchors: 6
- Public surface entries: 1
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/HighlightedCode/Fallback.tsx` | 192 | 1 | line 9 `Props`; line 19 `HL_CACHE_MAX`; line 20 `hlCache` | Inference: Ink/React UI surface for components/HighlightedCode. |

### `components/hooks`

- Files: 6
- Lines: 1244
- Important anchors: 38
- Public surface entries: 6
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/hooks/HooksConfigMenu.tsx` | 577 | 1 | line 31 `Props`; line 37 `ModeState`; line 51 `HooksConfigMenu` | Inference: Ink/React UI surface for components/hooks. |
| `restored-src/src/components/hooks/ViewHookMode.tsx` | 198 | 1 | line 12 `Props`; line 15 `onCancel`; line 17 `ViewHookMode` | Inference: Ink/React UI surface for components/hooks. |
| `restored-src/src/components/hooks/SelectMatcherMode.tsx` | 143 | 1 | line 15 `MatcherWithSource`; line 20 `Props`; line 25 `onSelect` | Inference: Ink/React UI surface for components/hooks. |
| `restored-src/src/components/hooks/SelectEventMode.tsx` | 126 | 1 | line 19 `Props`; line 24 `onSelectEvent`; line 25 `onCancel` | Inference: Ink/React UI surface for components/hooks. |
| `restored-src/src/components/hooks/SelectHookMode.tsx` | 111 | 1 | line 16 `Props`; line 21 `onSelect`; line 22 `onCancel` | Inference: Ink/React UI surface for components/hooks. |
| `restored-src/src/components/hooks/PromptDialog.tsx` | 89 | 1 | line 8 `Props`; line 12 `onRespond`; line 13 `onAbort` | Inference: Ink/React UI surface for components/hooks. |

### `components/LogoV2`

- Files: 15
- Lines: 2482
- Important anchors: 92
- Public surface entries: 31
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/LogoV2/LogoV2.tsx` | 542 | 1 | line 36 `ChannelsNoticeModule`; line 46 `LEFT_PANEL_MAX_WIDTH`; line 47 `LogoV2` | Inference: Ink/React UI surface for components/LogoV2. |
| `restored-src/src/components/LogoV2/WelcomeV2.tsx` | 432 | 1 | line 5 `WELCOME_V2_WIDTH`; line 6 `WelcomeV2`; line 199 `AppleTerminalWelcomeV2Props` | Inference: Ink/React UI surface for components/LogoV2. |
| `restored-src/src/components/LogoV2/ChannelsNotice.tsx` | 265 | 1 | line 18 `ChannelsNotice`; line 164 `_temp4`; line 167 `_temp3` | Inference: Ink/React UI surface for components/LogoV2. |
| `restored-src/src/components/LogoV2/Clawd.tsx` | 239 | 2 | line 5 `ClawdPose`; line 9 `Props`; line 22 `Segments` | Inference: Ink/React UI surface for components/LogoV2. |
| `restored-src/src/components/LogoV2/OverageCreditUpsell.tsx` | 165 | 7 | line 10 `MAX_IMPRESSIONS`; line 27 `isEligibleForOverageCreditGrant`; line 32 `shouldShowOverageCreditUpsell` | Inference: Ink/React UI surface for components/LogoV2. |
| `restored-src/src/components/LogoV2/CondensedLogo.tsx` | 160 | 1 | line 19 `CondensedLogo`; line 155 `_temp2`; line 158 `_temp` | Inference: Ink/React UI surface for components/LogoV2. |
| `restored-src/src/components/LogoV2/AnimatedClawd.tsx` | 123 | 1 | line 7 `Frame`; line 13 `hold`; line 28 `JUMP_WAVE` | Inference: Ink/React UI surface for components/LogoV2. |
| `restored-src/src/components/LogoV2/Feed.tsx` | 111 | 4 | line 6 `FeedLine`; line 10 `FeedConfig`; line 20 `FeedProps` | Inference: Ink/React UI surface for components/LogoV2. |
| `restored-src/src/components/LogoV2/feedConfigs.tsx` | 91 | 4 | line 11 `createRecentActivityFeed`; line 27 `createWhatsNewFeed`; line 50 `createProjectOnboardingFeed` | Inference: Ink/React UI surface for components/LogoV2. |
| `restored-src/src/components/LogoV2/GuestPassesUpsell.tsx` | 69 | 3 | line 8 `resetIfPassesRefreshed`; line 22 `shouldShowGuestPassesUpsell`; line 36 `useShowGuestPassesUpsell` | Inference: Ink/React UI surface for components/LogoV2. |
| `restored-src/src/components/LogoV2/VoiceModeNotice.tsx` | 67 | 1 | line 11 `MAX_SHOW_COUNT`; line 12 `VoiceModeNotice`; line 23 `VoiceModeNoticeInner` | Inference: Ink/React UI surface for components/LogoV2. |
| `restored-src/src/components/LogoV2/FeedColumn.tsx` | 58 | 1 | line 7 `FeedColumnProps`; line 11 `FeedColumn`; line 56 `_temp` | Inference: Ink/React UI surface for components/LogoV2. |
| `restored-src/src/components/LogoV2/EmergencyTip.tsx` | 57 | 1 | line 6 `CONFIG_NAME`; line 7 `EmergencyTip`; line 16 `useEffect` | Inference: Ink/React UI surface for components/LogoV2. |
| `restored-src/src/components/LogoV2/Opus1mMergeNotice.tsx` | 54 | 2 | line 9 `MAX_SHOW_COUNT`; line 10 `shouldShowOpus1mMergeNotice`; line 13 `Opus1mMergeNotice` | Inference: Ink/React UI surface for components/LogoV2. |
| `restored-src/src/components/LogoV2/AnimatedAsterisk.tsx` | 49 | 1 | line 7 `SWEEP_DURATION_MS`; line 8 `SWEEP_COUNT`; line 9 `TOTAL_ANIMATION_MS` | Inference: Ink/React UI surface for components/LogoV2. |

### `components/LspRecommendation`

- Files: 1
- Lines: 87
- Important anchors: 5
- Public surface entries: 1
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/LspRecommendation/LspRecommendationMenu.tsx` | 87 | 1 | line 5 `Props`; line 9 `onResponse`; line 11 `AUTO_DISMISS_MS` | Inference: Ink/React UI surface for components/LspRecommendation. |

### `components/ManagedSettingsSecurityDialog`

- Files: 2
- Lines: 292
- Important anchors: 11
- Public surface entries: 6
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/ManagedSettingsSecurityDialog/ManagedSettingsSecurityDialog.tsx` | 148 | 1 | line 10 `Props`; line 12 `onAccept`; line 13 `onReject` | Inference: Ink/React UI surface for components/ManagedSettingsSecurityDialog. |
| `restored-src/src/components/ManagedSettingsSecurityDialog/utils.ts` | 144 | 5 | line 8 `DangerousShellSetting`; line 10 `DangerousSettings`; line 24 `extractDangerousSettings` | Inference: React component or UI helper for components/ManagedSettingsSecurityDialog. |

### `components/mcp`

- Files: 12
- Lines: 3872
- Important anchors: 82
- Public surface entries: 22
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/mcp/ElicitationDialog.tsx` | 1168 | 1 | line 20 `Props`; line 22 `onResponse`; line 26 `isTextField` | Inference: Ink/React UI surface for components/mcp. |
| `restored-src/src/components/mcp/MCPRemoteServerMenu.tsx` | 648 | 1 | line 31 `Props`; line 34 `onViewTools`; line 35 `onCancel` | Inference: Ink/React UI surface for components/mcp. |
| `restored-src/src/components/mcp/MCPListPanel.tsx` | 503 | 1 | line 17 `Props`; line 27 `SelectableItem`; line 37 `SCOPE_ORDER` | Inference: Ink/React UI surface for components/mcp. |
| `restored-src/src/components/mcp/MCPSettings.tsx` | 397 | 1 | line 16 `Props`; line 21 `MCPSettings`; line 70 `prepareServers` | Inference: React component or UI helper for components/mcp. |
| `restored-src/src/components/mcp/McpParsingWarnings.tsx` | 212 | 1 | line 8 `McpConfigErrorSection`; line 114 `_temp2`; line 118 `_temp` | Inference: Ink/React UI surface for components/mcp. |
| `restored-src/src/components/mcp/MCPToolDetailView.tsx` | 211 | 1 | line 9 `Props`; line 12 `onBack`; line 14 `MCPToolDetailView` | Inference: Ink/React UI surface for components/mcp. |
| `restored-src/src/components/mcp/MCPAgentServerMenu.tsx` | 182 | 1 | line 15 `Props`; line 17 `onCancel`; line 28 `MCPAgentServerMenu` | Inference: Ink/React UI surface for components/mcp. |
| `restored-src/src/components/mcp/MCPStdioServerMenu.tsx` | 176 | 1 | line 20 `Props`; line 23 `onViewTools`; line 24 `onCancel` | Inference: Ink/React UI surface for components/mcp. |
| `restored-src/src/components/mcp/MCPReconnect.tsx` | 166 | 1 | line 9 `Props`; line 15 `MCPReconnect`; line 30 `attemptReconnect` | Inference: Ink/React UI surface for components/mcp. |
| `restored-src/src/components/mcp/MCPToolListView.tsx` | 140 | 1 | line 15 `Props`; line 17 `onSelectTool`; line 18 `onBack` | Inference: Ink/React UI surface for components/mcp. |
| `restored-src/src/components/mcp/CapabilitiesSection.tsx` | 60 | 1 | line 5 `Props`; line 10 `CapabilitiesSection` | Inference: Ink/React UI surface for components/mcp. |
| `restored-src/src/components/mcp/index.ts` | 9 | 11 | line 1 `MCPAgentServerMenu`; line 2 `MCPListPanel`; line 3 `MCPReconnect` | Inference: React component or UI helper for components/mcp. |

### `components/mcp/utils`

- Files: 1
- Lines: 48
- Important anchors: 3
- Public surface entries: 3
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/mcp/utils/reconnectHelpers.tsx` | 48 | 3 | line 4 `ReconnectResult`; line 12 `handleReconnectResult`; line 45 `handleReconnectError` | Inference: React component or UI helper for components/mcp/utils. |

### `components/memory`

- Files: 2
- Lines: 481
- Important anchors: 14
- Public surface entries: 3
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/memory/MemoryFileSelector.tsx` | 437 | 1 | line 29 `teamMemPaths`; line 32 `ExtendedMemoryFileInfo`; line 39 `OPEN_FOLDER_PREFIX` | Inference: Ink/React UI surface for components/memory. |
| `restored-src/src/components/memory/MemoryUpdateNotification.tsx` | 44 | 2 | line 7 `getRelativeMemoryPath`; line 21 `MemoryUpdateNotification` | Inference: Ink/React UI surface for components/memory. |

### `components/messages`

- Files: 33
- Lines: 5509
- Important anchors: 134
- Public surface entries: 45
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/messages/SystemTextMessage.tsx` | 826 | 1 | line 15 `teamMemSaved`; line 30 `Props`; line 36 `SystemTextMessage` | Inference: Ink/React UI surface for components/messages. |
| `restored-src/src/components/messages/AttachmentMessage.tsx` | 535 | 1 | line 30 `Props`; line 36 `AttachmentMessage`; line 46 `useMemo` | Inference: Ink/React UI surface for components/messages. |
| `restored-src/src/components/messages/CollapsedReadSearchContent.tsx` | 483 | 1 | line 23 `teamMemCollapsed`; line 29 `MIN_HINT_DISPLAY_MS`; line 30 `Props` | Inference: Ink/React UI surface for components/messages. |
| `restored-src/src/components/messages/AssistantToolUseMessage.tsx` | 367 | 1 | line 21 `Props`; line 35 `AssistantToolUseMessage`; line 295 `_temp3` | Inference: Ink/React UI surface for components/messages. |
| `restored-src/src/components/messages/UserTextMessage.tsx` | 274 | 1 | line 21 `Props`; line 29 `UserTextMessage` | Inference: React component or UI helper for components/messages. |
| `restored-src/src/components/messages/AssistantTextMessage.tsx` | 269 | 1 | line 19 `MAX_API_ERROR_CHARS`; line 20 `Props`; line 28 `InvalidApiKeyMessage` | Inference: Ink/React UI surface for components/messages. |
| `restored-src/src/components/messages/PlanApprovalMessage.tsx` | 221 | 4 | line 9 `PlanApprovalRequestProps`; line 17 `PlanApprovalRequestDisplay`; line 58 `PlanApprovalResponseProps` | Inference: Ink/React UI surface for components/messages. |
| `restored-src/src/components/messages/UserTeammateMessage.tsx` | 205 | 2 | line 14 `Props`; line 19 `ParsedMessage`; line 25 `TEAMMATE_MSG_REGEX` | Inference: Ink/React UI surface for components/messages. |
| `restored-src/src/components/messages/UserLocalCommandOutputMessage.tsx` | 166 | 1 | line 9 `Props`; line 12 `UserLocalCommandOutputMessage`; line 55 `IndentedContent` | Inference: Ink/React UI surface for components/messages. |
| `restored-src/src/components/messages/HighlightedThinkingText.tsx` | 161 | 1 | line 10 `Props`; line 15 `HighlightedThinkingText` | Inference: Ink/React UI surface for components/messages. |
| `restored-src/src/components/messages/RateLimitMessage.tsx` | 160 | 2 | line 10 `UpsellParams`; line 18 `getUpsellMessage`; line 48 `RateLimitMessageProps` | Inference: Ink/React UI surface for components/messages. |
| `restored-src/src/components/messages/AdvisorMessage.tsx` | 157 | 1 | line 11 `Props`; line 20 `AdvisorMessage` | Inference: Ink/React UI surface for components/messages. |
| `restored-src/src/components/messages/SystemAPIErrorMessage.tsx` | 140 | 1 | line 10 `MAX_API_ERROR_CHARS`; line 11 `Props`; line 15 `SystemAPIErrorMessage` | Inference: Ink/React UI surface for components/messages. |
| `restored-src/src/components/messages/teamMemCollapsed.tsx` | 139 | 2 | line 11 `checkHasTeamMemOps`; line 20 `TeamMemCountParts` | Inference: Ink/React UI surface for components/messages. |
| `restored-src/src/components/messages/UserChannelMessage.tsx` | 136 | 1 | line 8 `Props`; line 15 `CHANNEL_RE`; line 16 `USER_ATTR_RE` | Inference: Ink/React UI surface for components/messages. |
| `restored-src/src/components/messages/ShutdownMessage.tsx` | 131 | 4 | line 5 `ShutdownRequestProps`; line 12 `ShutdownRequestDisplay`; line 44 `ShutdownRejectedProps` | Inference: Ink/React UI surface for components/messages. |
| `restored-src/src/components/messages/UserResourceUpdateMessage.tsx` | 120 | 1 | line 6 `Props`; line 10 `ParsedUpdate`; line 19 `parseUpdates` | Inference: Ink/React UI surface for components/messages. |
| `restored-src/src/components/messages/HookProgressMessage.tsx` | 115 | 1 | line 7 `Props`; line 14 `HookProgressMessage` | Inference: Ink/React UI surface for components/messages. |
| `restored-src/src/components/messages/UserCommandMessage.tsx` | 107 | 1 | line 8 `Props`; line 12 `UserCommandMessage` | Inference: Ink/React UI surface for components/messages. |
| `restored-src/src/components/messages/AssistantThinkingMessage.tsx` | 85 | 1 | line 7 `Props`; line 19 `AssistantThinkingMessage` | Inference: Ink/React UI surface for components/messages. |
| `restored-src/src/components/messages/UserAgentNotificationMessage.tsx` | 82 | 1 | line 7 `Props`; line 11 `getStatusColor`; line 23 `UserAgentNotificationMessage` | Inference: Ink/React UI surface for components/messages. |
| `restored-src/src/components/messages/UserPromptMessage.tsx` | 79 | 1 | line 13 `Props`; line 28 `MAX_DISPLAY_CHARS`; line 29 `TRUNCATE_HEAD_CHARS` | Inference: Ink/React UI surface for components/messages. |
| `restored-src/src/components/messages/TaskAssignmentMessage.tsx` | 75 | 3 | line 5 `Props`; line 12 `TaskAssignmentDisplay`; line 58 `tryRenderTaskAssignmentMessage` | Inference: Ink/React UI surface for components/messages. |
| `restored-src/src/components/messages/UserMemoryInputMessage.tsx` | 74 | 1 | line 8 `getSavingMessage`; line 11 `Props`; line 15 `UserMemoryInputMessage` | Inference: Ink/React UI surface for components/messages. |
| `restored-src/src/components/messages/nullRenderingAttachments.ts` | 70 | 2 | line 14 `NULL_RENDERING_TYPES`; line 51 `NullRenderingAttachmentType`; line 53 `NULL_RENDERING_ATTACHMENT_TYPES` | Inference: React component or UI helper for components/messages. |
| `restored-src/src/components/messages/UserImageMessage.tsx` | 58 | 1 | line 9 `Props`; line 20 `UserImageMessage` | Inference: Ink/React UI surface for components/messages. |
| `restored-src/src/components/messages/GroupedToolUseContent.tsx` | 57 | 1 | line 6 `Props`; line 13 `GroupedToolUseContent` | Inference: React component or UI helper for components/messages. |
| `restored-src/src/components/messages/UserBashInputMessage.tsx` | 57 | 1 | line 6 `Props`; line 10 `UserBashInputMessage` | Inference: Ink/React UI surface for components/messages. |
| `restored-src/src/components/messages/UserBashOutputMessage.tsx` | 53 | 1 | line 5 `UserBashOutputMessage` | Inference: React component or UI helper for components/messages. |
| `restored-src/src/components/messages/UserPlanMessage.tsx` | 41 | 1 | line 5 `Props`; line 9 `UserPlanMessage` | Inference: Ink/React UI surface for components/messages. |
| `restored-src/src/components/messages/AssistantRedactedThinkingMessage.tsx` | 30 | 1 | line 4 `Props`; line 7 `AssistantRedactedThinkingMessage` | Inference: Ink/React UI surface for components/messages. |
| `restored-src/src/components/messages/teamMemSaved.ts` | 19 | 1 | line 10 `teamMemSavedPart` | Inference: React component or UI helper for components/messages. |
| `restored-src/src/components/messages/CompactBoundaryMessage.tsx` | 17 | 1 | line 5 `CompactBoundaryMessage` | Inference: Ink/React UI surface for components/messages. |

### `components/messages/UserToolResultMessage`

- Files: 8
- Lines: 507
- Important anchors: 14
- Public surface entries: 8
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/messages/UserToolResultMessage/UserToolResultMessage.tsx` | 105 | 1 | line 12 `Props`; line 23 `UserToolResultMessage` | Inference: React component or UI helper for components/messages/UserToolResultMessage. |
| `restored-src/src/components/messages/UserToolResultMessage/UserToolSuccessMessage.tsx` | 103 | 1 | line 13 `Props`; line 25 `UserToolSuccessMessage`; line 43 `useAppState` | Inference: Ink/React UI surface for components/messages/UserToolResultMessage. |
| `restored-src/src/components/messages/UserToolResultMessage/UserToolErrorMessage.tsx` | 102 | 1 | line 15 `Props`; line 23 `UserToolErrorMessage` | Inference: Ink/React UI surface for components/messages/UserToolResultMessage. |
| `restored-src/src/components/messages/UserToolResultMessage/UserToolRejectMessage.tsx` | 94 | 1 | line 9 `Props`; line 21 `UserToolRejectMessage` | Inference: Ink/React UI surface for components/messages/UserToolResultMessage. |
| `restored-src/src/components/messages/UserToolResultMessage/utils.tsx` | 43 | 1 | line 6 `useGetToolFromMessages` | Inference: React component or UI helper for components/messages/UserToolResultMessage. |
| `restored-src/src/components/messages/UserToolResultMessage/RejectedPlanMessage.tsx` | 30 | 1 | line 6 `Props`; line 9 `RejectedPlanMessage` | Inference: Ink/React UI surface for components/messages/UserToolResultMessage. |
| `restored-src/src/components/messages/UserToolResultMessage/RejectedToolUseMessage.tsx` | 15 | 1 | line 5 `RejectedToolUseMessage` | Inference: Ink/React UI surface for components/messages/UserToolResultMessage. |
| `restored-src/src/components/messages/UserToolResultMessage/UserToolCanceledMessage.tsx` | 15 | 1 | line 5 `UserToolCanceledMessage` | Inference: Ink/React UI surface for components/messages/UserToolResultMessage. |

### `components/Passes`

- Files: 1
- Lines: 183
- Important anchors: 7
- Public surface entries: 1
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/Passes/Passes.tsx` | 183 | 1 | line 16 `PassStatus`; line 20 `Props`; line 25 `Passes` | Inference: Ink/React UI surface for components/Passes. |

### `components/permissions`

- Files: 15
- Lines: 2728
- Important anchors: 83
- Public surface entries: 26
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/permissions/PermissionDecisionDebugInfo.tsx` | 459 | 1 | line 17 `PermissionDecisionInfoItemProps`; line 21 `decisionReasonDisplayString`; line 49 `PermissionDecisionInfoItem` | Inference: Ink/React UI surface for components/permissions. |
| `restored-src/src/components/permissions/PermissionPrompt.tsx` | 335 | 5 | line 9 `FeedbackType`; line 10 `PermissionPromptOption`; line 19 `ToolAnalyticsContext` | Inference: Ink/React UI surface for components/permissions. |
| `restored-src/src/components/permissions/FallbackPermissionRequest.tsx` | 332 | 1 | line 15 `FallbackOptionValue`; line 16 `FallbackPermissionRequest` | Inference: Ink/React UI surface for components/permissions. |
| `restored-src/src/components/permissions/PermissionExplanation.tsx` | 271 | 2 | line 10 `LOADING_MESSAGE`; line 11 `ShimmerLoadingText`; line 41 `getRiskColor` | Inference: Ink/React UI surface for components/permissions. |
| `restored-src/src/components/permissions/PermissionRequest.tsx` | 216 | 3 | line 36 `ReviewArtifactTool`; line 37 `ReviewArtifactPermissionRequest`; line 38 `WorkflowTool` | Inference: React component or UI helper for components/permissions. |
| `restored-src/src/components/permissions/hooks.ts` | 209 | 2 | line 4 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 26 `UnaryEvent`; line 31 `permissionResultToLog` | Inference: Ink/React UI surface for components/permissions. |
| `restored-src/src/components/permissions/shellPermissionHelpers.tsx` | 163 | 1 | line 7 `commandListDisplay`; line 24 `commandListDisplayTruncated`; line 32 `formatPathList` | Inference: Ink/React UI surface for components/permissions. |
| `restored-src/src/components/permissions/SandboxPermissionRequest.tsx` | 162 | 2 | line 8 `SandboxPermissionRequestProps`; line 15 `SandboxPermissionRequest` | Inference: Ink/React UI surface for components/permissions. |
| `restored-src/src/components/permissions/useShellPermissionFeedback.ts` | 148 | 1 | line 3 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 16 `useShellPermissionFeedback`; line 23 `onDone` | Inference: React component or UI helper for components/permissions. |
| `restored-src/src/components/permissions/PermissionRuleExplanation.tsx` | 120 | 2 | line 11 `PermissionRuleExplanationProps`; line 15 `DecisionReasonStrings`; line 21 `stringsForDecisionReason` | Inference: Ink/React UI surface for components/permissions. |
| `restored-src/src/components/permissions/WorkerPendingPermission.tsx` | 104 | 1 | line 7 `Props`; line 16 `WorkerPendingPermission` | Inference: Ink/React UI surface for components/permissions. |
| `restored-src/src/components/permissions/PermissionDialog.tsx` | 71 | 1 | line 7 `Props`; line 17 `PermissionDialog` | Inference: Ink/React UI surface for components/permissions. |
| `restored-src/src/components/permissions/PermissionRequestTitle.tsx` | 65 | 1 | line 6 `Props`; line 12 `PermissionRequestTitle` | Inference: Ink/React UI surface for components/permissions. |
| `restored-src/src/components/permissions/WorkerBadge.tsx` | 48 | 2 | line 6 `WorkerBadgeProps`; line 15 `WorkerBadge` | Inference: Ink/React UI surface for components/permissions. |
| `restored-src/src/components/permissions/utils.ts` | 25 | 1 | line 5 `logUnaryPermissionEvent` | Inference: React component or UI helper for components/permissions. |

### `components/permissions/AskUserQuestionPermissionRequest`

- Files: 7
- Lines: 2162
- Important anchors: 58
- Public surface entries: 10
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/permissions/AskUserQuestionPermissionRequest/AskUserQuestionPermissionRequest.tsx` | 644 | 1 | line 26 `MIN_CONTENT_HEIGHT`; line 27 `MIN_CONTENT_WIDTH`; line 29 `CONTENT_CHROME_OVERHEAD` | Inference: Ink/React UI surface for components/permissions/AskUserQuestionPermissionRequest. |
| `restored-src/src/components/permissions/AskUserQuestionPermissionRequest/QuestionView.tsx` | 464 | 1 | line 20 `Props`; line 31 `onUpdateQuestionState`; line 32 `onAnswer` | Inference: Ink/React UI surface for components/permissions/AskUserQuestionPermissionRequest. |
| `restored-src/src/components/permissions/AskUserQuestionPermissionRequest/PreviewQuestionView.tsx` | 327 | 1 | line 18 `Props`; line 27 `onUpdateQuestionState`; line 28 `onAnswer` | Inference: Ink/React UI surface for components/permissions/AskUserQuestionPermissionRequest. |
| `restored-src/src/components/permissions/AskUserQuestionPermissionRequest/PreviewBox.tsx` | 228 | 1 | line 10 `PreviewBoxProps`; line 23 `BOX_CHARS`; line 39 `PreviewBox` | Inference: Ink/React UI surface for components/permissions/AskUserQuestionPermissionRequest. |
| `restored-src/src/components/permissions/AskUserQuestionPermissionRequest/use-multiple-choice-state.ts` | 179 | 4 | line 3 `AnswerValue`; line 5 `QuestionState`; line 10 `State` | Inference: React component or UI helper for components/permissions/AskUserQuestionPermissionRequest. |
| `restored-src/src/components/permissions/AskUserQuestionPermissionRequest/QuestionNavigationBar.tsx` | 177 | 1 | line 9 `Props`; line 15 `QuestionNavigationBar`; line 169 `_temp3` | Inference: Ink/React UI surface for components/permissions/AskUserQuestionPermissionRequest. |
| `restored-src/src/components/permissions/AskUserQuestionPermissionRequest/SubmitQuestionsView.tsx` | 143 | 1 | line 12 `Props`; line 19 `onFinalResponse`; line 21 `SubmitQuestionsView` | Inference: Ink/React UI surface for components/permissions/AskUserQuestionPermissionRequest. |

### `components/permissions/BashPermissionRequest`

- Files: 2
- Lines: 627
- Important anchors: 14
- Public surface entries: 3
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/permissions/BashPermissionRequest/BashPermissionRequest.tsx` | 481 | 1 | line 34 `CHECKING_TEXT`; line 42 `ClassifierCheckingSubtitle`; line 71 `BashPermissionRequest` | Inference: Ink/React UI surface for components/permissions/BashPermissionRequest. |
| `restored-src/src/components/permissions/BashPermissionRequest/bashToolUseOptions.tsx` | 146 | 2 | line 9 `BashToolUseOption`; line 15 `descriptionAlreadyExists`; line 23 `stripBashRedirections` | Inference: React component or UI helper for components/permissions/BashPermissionRequest. |

### `components/permissions/ComputerUseApproval`

- Files: 1
- Lines: 440
- Important anchors: 12
- Public surface entries: 1
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/permissions/ComputerUseApproval/ComputerUseApproval.tsx` | 440 | 1 | line 14 `ComputerUseApprovalProps`; line 18 `DENY_ALL_RESPONSE`; line 30 `ComputerUseApproval` | Inference: Ink/React UI surface for components/permissions/ComputerUseApproval. |

### `components/permissions/EnterPlanModePermissionRequest`

- Files: 1
- Lines: 121
- Important anchors: 2
- Public surface entries: 1
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/permissions/EnterPlanModePermissionRequest/EnterPlanModePermissionRequest.tsx` | 121 | 1 | line 11 `EnterPlanModePermissionRequest`; line 119 `_temp` | Inference: Ink/React UI surface for components/permissions/EnterPlanModePermissionRequest. |

### `components/permissions/ExitPlanModePermissionRequest`

- Files: 1
- Lines: 767
- Important anchors: 12
- Public surface entries: 4
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/permissions/ExitPlanModePermissionRequest/ExitPlanModePermissionRequest.tsx` | 767 | 4 | line 43 `autoModeStateModule`; line 50 `ResponseValue`; line 56 `buildPermissionUpdates` | Inference: Ink/React UI surface for components/permissions/ExitPlanModePermissionRequest. |

### `components/permissions/FileEditPermissionRequest`

- Files: 1
- Lines: 181
- Important anchors: 6
- Public surface entries: 1
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/permissions/FileEditPermissionRequest/FileEditPermissionRequest.tsx` | 181 | 1 | line 12 `FileEditInput`; line 13 `ideDiffSupport`; line 14 `getConfig` | Inference: Ink/React UI surface for components/permissions/FileEditPermissionRequest. |

### `components/permissions/FilePermissionDialog`

- Files: 5
- Lines: 818
- Important anchors: 42
- Public surface entries: 19
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/permissions/FilePermissionDialog/useFilePermissionDialog.ts` | 212 | 4 | line 5 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 13 `FileOperationType`; line 15 `PermissionOption` | Inference: React component or UI helper for components/permissions/FilePermissionDialog. |
| `restored-src/src/components/permissions/FilePermissionDialog/FilePermissionDialog.tsx` | 203 | 2 | line 20 `FilePermissionDialogProps`; line 24 `onDone`; line 25 `onReject` | Inference: Ink/React UI surface for components/permissions/FilePermissionDialog. |
| `restored-src/src/components/permissions/FilePermissionDialog/usePermissionHandler.ts` | 185 | 2 | line 2 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 16 `CompletionType`; line 25 `logPermissionEvent` | Inference: React component or UI helper for components/permissions/FilePermissionDialog. |
| `restored-src/src/components/permissions/FilePermissionDialog/permissionOptions.tsx` | 176 | 6 | line 15 `isInClaudeFolder`; line 34 `isInGlobalClaudeFolder`; line 41 `PermissionOption` | Inference: Ink/React UI surface for components/permissions/FilePermissionDialog. |
| `restored-src/src/components/permissions/FilePermissionDialog/ideDiffConfig.ts` | 42 | 5 | line 3 `FileEdit`; line 9 `IDEDiffConfig`; line 15 `IDEDiffChangeInput` | Inference: React component or UI helper for components/permissions/FilePermissionDialog. |

### `components/permissions/FilesystemPermissionRequest`

- Files: 1
- Lines: 114
- Important anchors: 3
- Public surface entries: 1
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/permissions/FilesystemPermissionRequest/FilesystemPermissionRequest.tsx` | 114 | 1 | line 8 `pathFromToolUse`; line 19 `FilesystemPermissionRequest`; line 112 `_temp` | Inference: Ink/React UI surface for components/permissions/FilesystemPermissionRequest. |

### `components/permissions/FileWritePermissionRequest`

- Files: 2
- Lines: 248
- Important anchors: 9
- Public surface entries: 2
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/permissions/FileWritePermissionRequest/FileWritePermissionRequest.tsx` | 160 | 1 | line 14 `FileWriteToolInput`; line 15 `ideDiffSupport`; line 16 `getConfig` | Inference: Ink/React UI surface for components/permissions/FileWritePermissionRequest. |
| `restored-src/src/components/permissions/FileWritePermissionRequest/FileWriteToolDiff.tsx` | 88 | 1 | line 10 `Props`; line 16 `FileWriteToolDiff`; line 86 `_temp` | Inference: Ink/React UI surface for components/permissions/FileWritePermissionRequest. |

### `components/permissions/NotebookEditPermissionRequest`

- Files: 2
- Lines: 399
- Important anchors: 10
- Public surface entries: 2
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/permissions/NotebookEditPermissionRequest/NotebookEditToolDiff.tsx` | 234 | 1 | line 15 `Props`; line 24 `InnerProps`; line 34 `NotebookEditToolDiff` | Inference: Ink/React UI surface for components/permissions/NotebookEditPermissionRequest. |
| `restored-src/src/components/permissions/NotebookEditPermissionRequest/NotebookEditPermissionRequest.tsx` | 165 | 1 | line 11 `NotebookEditInput`; line 12 `NotebookEditPermissionRequest`; line 154 `_temp` | Inference: Ink/React UI surface for components/permissions/NotebookEditPermissionRequest. |

### `components/permissions/PowerShellPermissionRequest`

- Files: 2
- Lines: 324
- Important anchors: 8
- Public surface entries: 3
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/permissions/PowerShellPermissionRequest/PowerShellPermissionRequest.tsx` | 234 | 1 | line 22 `PowerShellPermissionRequest`; line 74 `useEffect`; line 117 `onSelect` | Inference: Ink/React UI surface for components/permissions/PowerShellPermissionRequest. |
| `restored-src/src/components/permissions/PowerShellPermissionRequest/powershellToolUseOptions.tsx` | 90 | 2 | line 6 `PowerShellToolUseOption`; line 7 `powershellToolUseOptions`; line 17 `onRejectFeedbackChange` | Inference: React component or UI helper for components/permissions/PowerShellPermissionRequest. |

### `components/permissions/rules`

- Files: 8
- Lines: 2372
- Important anchors: 52
- Public surface entries: 10
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/permissions/rules/PermissionRuleList.tsx` | 1178 | 1 | line 33 `TabType`; line 34 `RuleSourceTextProps`; line 37 `RuleSourceText` | Inference: Ink/React UI surface for components/permissions/rules. |
| `restored-src/src/components/permissions/rules/AddWorkspaceDirectory.tsx` | 339 | 1 | line 19 `Props`; line 20 `onAddDirectory`; line 21 `onCancel` | Inference: Ink/React UI surface for components/permissions/rules. |
| `restored-src/src/components/permissions/rules/RecentDenialsTab.tsx` | 206 | 1 | line 10 `Props`; line 19 `RecentDenialsTab`; line 198 `_temp3` | Inference: Ink/React UI surface for components/permissions/rules. |
| `restored-src/src/components/permissions/rules/AddPermissionRules.tsx` | 179 | 2 | line 18 `optionForPermissionSaveDestination`; line 40 `Props`; line 41 `onAddRules` | Inference: Ink/React UI surface for components/permissions/rules. |
| `restored-src/src/components/permissions/rules/WorkspaceTab.tsx` | 149 | 1 | line 11 `Props`; line 16 `onRequestAddDirectory`; line 17 `onRequestRemoveDirectory` | Inference: Ink/React UI surface for components/permissions/rules. |
| `restored-src/src/components/permissions/rules/PermissionRuleInput.tsx` | 137 | 2 | line 14 `PermissionRuleInputProps`; line 15 `onCancel`; line 16 `onSubmit` | Inference: Ink/React UI surface for components/permissions/rules. |
| `restored-src/src/components/permissions/rules/RemoveWorkspaceDirectory.tsx` | 109 | 1 | line 9 `Props`; line 11 `onRemove`; line 12 `onCancel` | Inference: Ink/React UI surface for components/permissions/rules. |
| `restored-src/src/components/permissions/rules/PermissionRuleDescription.tsx` | 75 | 1 | line 6 `RuleSubtitleProps`; line 9 `PermissionRuleDescription` | Inference: Ink/React UI surface for components/permissions/rules. |

### `components/permissions/SedEditPermissionRequest`

- Files: 1
- Lines: 229
- Important anchors: 5
- Public surface entries: 1
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/permissions/SedEditPermissionRequest/SedEditPermissionRequest.tsx` | 229 | 1 | line 14 `SedEditPermissionRequestProps`; line 17 `FileReadResult`; line 21 `SedEditPermissionRequest` | Inference: Ink/React UI surface for components/permissions/SedEditPermissionRequest. |

### `components/permissions/SkillPermissionRequest`

- Files: 1
- Lines: 368
- Important anchors: 3
- Public surface entries: 1
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/permissions/SkillPermissionRequest/SkillPermissionRequest.tsx` | 368 | 1 | line 17 `SkillOptionValue`; line 18 `SkillPermissionRequest`; line 361 `_temp` | Inference: Ink/React UI surface for components/permissions/SkillPermissionRequest. |

### `components/permissions/WebFetchPermissionRequest`

- Files: 1
- Lines: 257
- Important anchors: 2
- Public surface entries: 1
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/permissions/WebFetchPermissionRequest/WebFetchPermissionRequest.tsx` | 257 | 1 | line 12 `inputToPermissionRuleContent`; line 29 `WebFetchPermissionRequest` | Inference: Ink/React UI surface for components/permissions/WebFetchPermissionRequest. |

### `components/PromptInput`

- Files: 21
- Lines: 5161
- Important anchors: 125
- Public surface entries: 33
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/PromptInput/PromptInput.tsx` | 2338 | 1 | line 124 `Props`; line 128 `setToolPermissionContext`; line 135 `onAutoUpdaterResult` | Inference: Ink/React UI surface for components/PromptInput. |
| `restored-src/src/components/PromptInput/PromptInputFooterLeftSide.tsx` | 516 | 1 | line 6 `coordinatorModule`; line 47 `proactiveModule`; line 49 `NO_OP_SUBSCRIBE` | Inference: Ink/React UI surface for components/PromptInput. |
| `restored-src/src/components/PromptInput/PromptInputHelpMenu.tsx` | 357 | 1 | line 13 `formatShortcut`; line 16 `Props`; line 22 `PromptInputHelpMenu` | Inference: Ink/React UI surface for components/PromptInput. |
| `restored-src/src/components/PromptInput/Notifications.tsx` | 331 | 2 | line 37 `VoiceIndicator`; line 40 `FOOTER_TEMPORARY_STATUS_TIMEOUT`; line 41 `Props` | Inference: Ink/React UI surface for components/PromptInput. |
| `restored-src/src/components/PromptInput/PromptInputFooterSuggestions.tsx` | 292 | 5 | line 9 `SuggestionItem`; line 17 `SuggestionType`; line 18 `OVERLAY_MAX_ITEMS` | Inference: Ink/React UI surface for components/PromptInput. |
| `restored-src/src/components/PromptInput/PromptInputFooter.tsx` | 190 | 1 | line 26 `Props`; line 38 `onAutoUpdaterResult`; line 39 `onChangeIsUpdating` | Inference: Ink/React UI surface for components/PromptInput. |
| `restored-src/src/components/PromptInput/useSwarmBanner.ts` | 155 | 1 | line 10 `AgentColorName`; line 29 `SwarmBannerInfo`; line 44 `useSwarmBanner` | Inference: React component or UI helper for components/PromptInput. |
| `restored-src/src/components/PromptInput/ShimmeredInput.tsx` | 142 | 1 | line 6 `Props`; line 10 `LinePart`; line 15 `HighlightedInput` | Inference: Ink/React UI surface for components/PromptInput. |
| `restored-src/src/components/PromptInput/VoiceIndicator.tsx` | 136 | 2 | line 7 `Props`; line 12 `PROCESSING_DIM`; line 17 `PROCESSING_BRIGHT` | Inference: Ink/React UI surface for components/PromptInput. |
| `restored-src/src/components/PromptInput/PromptInputQueuedCommands.tsx` | 116 | 1 | line 14 `EMPTY_SET`; line 20 `isIdleNotification`; line 30 `MAX_VISIBLE_NOTIFICATIONS` | Inference: Ink/React UI surface for components/PromptInput. |
| `restored-src/src/components/PromptInput/PromptInputModeIndicator.tsx` | 92 | 1 | line 10 `Props`; line 21 `getTeammateThemeColor`; line 34 `PromptCharProps` | Inference: Ink/React UI surface for components/PromptInput. |
| `restored-src/src/components/PromptInput/inputPaste.ts` | 90 | 2 | line 4 `TRUNCATION_THRESHOLD`; line 5 `PREVIEW_LENGTH`; line 7 `TruncatedMessage` | Inference: React component or UI helper for components/PromptInput. |
| `restored-src/src/components/PromptInput/usePromptInputPlaceholder.ts` | 76 | 1 | line 11 `proactiveModule`; line 16 `Props`; line 22 `NUM_TIMES_QUEUE_HINT_SHOWN` | Inference: React component or UI helper for components/PromptInput. |
| `restored-src/src/components/PromptInput/SandboxPromptFooterHint.tsx` | 63 | 1 | line 7 `SandboxPromptFooterHint` | Inference: Ink/React UI surface for components/PromptInput. |
| `restored-src/src/components/PromptInput/utils.ts` | 60 | 3 | line 12 `isVimModeEnabled`; line 17 `getNewlineInstructions`; line 39 `isNonSpacePrintable` | Inference: React component or UI helper for components/PromptInput. |
| `restored-src/src/components/PromptInput/useMaybeTruncateInput.ts` | 58 | 1 | line 5 `Props`; line 8 `onInputChange`; line 9 `setCursorOffset` | Inference: React component or UI helper for components/PromptInput. |
| `restored-src/src/components/PromptInput/HistorySearchInput.tsx` | 50 | 1 | line 6 `Props`; line 8 `onChange`; line 11 `HistorySearchInput` | Inference: Ink/React UI surface for components/PromptInput. |
| `restored-src/src/components/PromptInput/inputModes.ts` | 33 | 4 | line 4 `prependModeCharacterToInput`; line 16 `getModeFromInput`; line 23 `getValueFromInput` | Inference: React component or UI helper for components/PromptInput. |
| `restored-src/src/components/PromptInput/useShowFastIconHint.ts` | 31 | 1 | line 3 `HINT_DISPLAY_DURATION_MS`; line 5 `hasShownThisSession`; line 11 `useShowFastIconHint` | Inference: React component or UI helper for components/PromptInput. |
| `restored-src/src/components/PromptInput/PromptInputStashNotice.tsx` | 24 | 1 | line 5 `Props`; line 8 `PromptInputStashNotice` | Inference: Ink/React UI surface for components/PromptInput. |
| `restored-src/src/components/PromptInput/IssueFlagBanner.tsx` | 11 | 1 | line 9 `IssueFlagBanner` | Inference: Ink/React UI surface for components/PromptInput. |

### `components/sandbox`

- Files: 5
- Lines: 695
- Important anchors: 16
- Public surface entries: 5
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/sandbox/SandboxSettings.tsx` | 295 | 1 | line 15 `Props`; line 21 `SandboxMode`; line 22 `SandboxSettings` | Inference: Ink/React UI surface for components/sandbox. |
| `restored-src/src/components/sandbox/SandboxOverridesTab.tsx` | 192 | 1 | line 8 `Props`; line 13 `OverrideMode`; line 14 `SandboxOverridesTab` | Inference: Ink/React UI surface for components/sandbox. |
| `restored-src/src/components/sandbox/SandboxDependenciesTab.tsx` | 119 | 1 | line 6 `Props`; line 9 `SandboxDependenciesTab` | Inference: Ink/React UI surface for components/sandbox. |
| `restored-src/src/components/sandbox/SandboxDoctorSection.tsx` | 45 | 1 | line 5 `SandboxDoctorSection`; line 40 `_temp2`; line 43 `_temp` | Inference: Ink/React UI surface for components/sandbox. |
| `restored-src/src/components/sandbox/SandboxConfigTab.tsx` | 44 | 1 | line 5 `SandboxConfigTab`; line 42 `_temp` | Inference: Ink/React UI surface for components/sandbox. |

### `components/Settings`

- Files: 4
- Lines: 2573
- Important anchors: 36
- Public surface entries: 5
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/Settings/Config.tsx` | 1821 | 1 | line 51 `Props`; line 56 `setTabsHidden`; line 60 `SettingBase` | Inference: Ink/React UI surface for components/Settings. |
| `restored-src/src/components/Settings/Usage.tsx` | 376 | 1 | line 18 `LimitBarProps`; line 25 `LimitBar`; line 174 `Usage` | Inference: Ink/React UI surface for components/Settings. |
| `restored-src/src/components/Settings/Status.tsx` | 240 | 2 | line 15 `Props`; line 19 `buildPrimarySection`; line 37 `buildSecondarySection` | Inference: Ink/React UI surface for components/Settings. |
| `restored-src/src/components/Settings/Settings.tsx` | 136 | 1 | line 15 `Props`; line 22 `Settings`; line 131 `_temp2` | Inference: React component or UI helper for components/Settings. |

### `components/shell`

- Files: 4
- Lines: 374
- Important anchors: 15
- Public surface entries: 9
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/shell/ShellProgressMessage.tsx` | 149 | 1 | line 9 `Props`; line 19 `ShellProgressMessage`; line 147 `_temp` | Inference: Ink/React UI surface for components/shell. |
| `restored-src/src/components/shell/OutputLine.tsx` | 117 | 5 | line 12 `tryFormatJson`; line 32 `MAX_JSON_FORMAT_LENGTH`; line 33 `tryJsonFormatContent` | Inference: Ink/React UI surface for components/shell. |
| `restored-src/src/components/shell/ShellTimeDisplay.tsx` | 73 | 1 | line 5 `Props`; line 9 `ShellTimeDisplay` | Inference: Ink/React UI surface for components/shell. |
| `restored-src/src/components/shell/ExpandShellOutputContext.tsx` | 35 | 2 | line 12 `ExpandShellOutputContext`; line 13 `ExpandShellOutputProvider`; line 33 `useExpandShellOutput` | Inference: React component or UI helper for components/shell. |

### `components/skills`

- Files: 1
- Lines: 236
- Important anchors: 9
- Public surface entries: 1
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/skills/SkillsMenu.tsx` | 236 | 1 | line 16 `SkillCommand`; line 17 `SkillSource`; line 18 `Props` | Inference: Ink/React UI surface for components/skills. |

### `components/Spinner`

- Files: 12
- Lines: 1469
- Important anchors: 57
- Public surface entries: 25
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/Spinner/GlimmerMessage.tsx` | 327 | 1 | line 9 `Props`; line 18 `ERROR_RED`; line 23 `GlimmerMessage` | Inference: Ink/React UI surface for components/Spinner. |
| `restored-src/src/components/Spinner/TeammateSpinnerTree.tsx` | 271 | 1 | line 10 `Props`; line 21 `TeammateSpinnerTree`; line 203 `_temp3` | Inference: Ink/React UI surface for components/Spinner. |
| `restored-src/src/components/Spinner/SpinnerAnimationRow.tsx` | 264 | 2 | line 17 `SEP_WIDTH`; line 18 `THINKING_BARE_WIDTH`; line 19 `SHOW_TOKENS_AFTER_MS` | Inference: Ink/React UI surface for components/Spinner. |
| `restored-src/src/components/Spinner/TeammateSpinnerLine.tsx` | 232 | 1 | line 16 `Props`; line 29 `getMessagePreview`; line 58 `textLines` | Inference: Ink/React UI surface for components/Spinner. |
| `restored-src/src/components/Spinner/utils.ts` | 84 | 5 | line 4 `getDefaultCharacters`; line 14 `interpolateColor`; line 27 `toRGBColor` | Inference: React component or UI helper for components/Spinner. |
| `restored-src/src/components/Spinner/SpinnerGlyph.tsx` | 79 | 1 | line 6 `DEFAULT_CHARACTERS`; line 7 `SPINNER_FRAMES`; line 8 `REDUCED_MOTION_DOT` | Inference: Ink/React UI surface for components/Spinner. |
| `restored-src/src/components/Spinner/useStalledAnimation.ts` | 75 | 1 | line 6 `useStalledAnimation` | Inference: React component or UI helper for components/Spinner. |
| `restored-src/src/components/Spinner/FlashingChar.tsx` | 60 | 1 | line 6 `Props`; line 12 `FlashingChar` | Inference: Ink/React UI surface for components/Spinner. |
| `restored-src/src/components/Spinner/ShimmerChar.tsx` | 35 | 1 | line 5 `Props`; line 12 `ShimmerChar` | Inference: Ink/React UI surface for components/Spinner. |
| `restored-src/src/components/Spinner/useShimmerAnimation.ts` | 31 | 1 | line 6 `useShimmerAnimation` | Inference: Ink/React UI surface for components/Spinner. |
| `restored-src/src/components/Spinner/index.ts` | 10 | 9 | line 1 `FlashingChar`; line 2 `GlimmerMessage`; line 3 `ShimmerChar` | Inference: React component or UI helper for components/Spinner. |
| `restored-src/src/components/Spinner/teammateSelectHint.ts` | 1 | 1 | line 1 `TEAMMATE_SELECT_HINT` | Inference: React component or UI helper for components/Spinner. |

### `components/StructuredDiff`

- Files: 2
- Lines: 523
- Important anchors: 18
- Public surface entries: 11
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/StructuredDiff/Fallback.tsx` | 486 | 6 | line 48 `DiffLine`; line 58 `LineObject`; line 68 `DiffPart` | Inference: Ink/React UI surface for components/StructuredDiff. |
| `restored-src/src/components/StructuredDiff/colorDiff.ts` | 37 | 5 | line 5 `SyntaxTheme`; line 9 `ColorModuleUnavailableReason`; line 18 `getColorModuleUnavailableReason` | Inference: React component or UI helper for components/StructuredDiff. |

### `components/tasks`

- Files: 12
- Lines: 3938
- Important anchors: 76
- Public surface entries: 19
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/tasks/RemoteSessionDetailDialog.tsx` | 903 | 2 | line 30 `Props`; line 44 `formatToolUseSummary`; line 73 `PHASE_LABEL` | Inference: Ink/React UI surface for components/tasks. |
| `restored-src/src/components/tasks/BackgroundTasksDialog.tsx` | 651 | 1 | line 43 `ViewState`; line 49 `Props`; line 56 `ListItem` | Inference: Ink/React UI surface for components/tasks. |
| `restored-src/src/components/tasks/BackgroundTaskStatus.tsx` | 428 | 1 | line 18 `Props`; line 25 `BackgroundTaskStatus`; line 235 `_temp1` | Inference: Ink/React UI surface for components/tasks. |
| `restored-src/src/components/tasks/ShellDetailDialog.tsx` | 403 | 1 | line 16 `Props`; line 24 `SHELL_DETAIL_TAIL_BYTES`; line 25 `TaskOutputResult` | Inference: Ink/React UI surface for components/tasks. |
| `restored-src/src/components/tasks/BackgroundTask.tsx` | 344 | 1 | line 13 `Props`; line 17 `BackgroundTask` | Inference: Ink/React UI surface for components/tasks. |
| `restored-src/src/components/tasks/InProcessTeammateDetailDialog.tsx` | 265 | 1 | line 18 `Props`; line 20 `onDone`; line 25 `InProcessTeammateDetailDialog` | Inference: Ink/React UI surface for components/tasks. |
| `restored-src/src/components/tasks/DreamDetailDialog.tsx` | 250 | 1 | line 13 `Props`; line 15 `onDone`; line 21 `VISIBLE_TURNS` | Inference: Ink/React UI surface for components/tasks. |
| `restored-src/src/components/tasks/RemoteSessionProgress.tsx` | 242 | 2 | line 10 `TICK_MS`; line 11 `ReviewStage`; line 22 `formatReviewStageCounts` | Inference: Ink/React UI surface for components/tasks. |
| `restored-src/src/components/tasks/AsyncAgentDetailDialog.tsx` | 228 | 1 | line 19 `Props`; line 21 `onDone`; line 25 `AsyncAgentDetailDialog` | Inference: Ink/React UI surface for components/tasks. |
| `restored-src/src/components/tasks/taskStatusUtils.tsx` | 106 | 5 | line 16 `isTerminalStatus`; line 23 `getTaskStatusIcon`; line 50 `getTaskStatusColor` | Inference: React component or UI helper for components/tasks. |
| `restored-src/src/components/tasks/ShellProgress.tsx` | 86 | 2 | line 8 `TaskStatusTextProps`; line 13 `TaskStatusText`; line 34 `ShellProgress` | Inference: Ink/React UI surface for components/tasks. |
| `restored-src/src/components/tasks/renderToolActivity.tsx` | 32 | 1 | line 7 `renderToolActivity` | Inference: Ink/React UI surface for components/tasks. |

### `components/teams`

- Files: 2
- Lines: 793
- Important anchors: 16
- Public surface entries: 2
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/teams/TeamsDialog.tsx` | 714 | 1 | line 32 `Props`; line 36 `DialogLevel`; line 48 `TeamsDialog` | Inference: Ink/React UI surface for components/teams. |
| `restored-src/src/components/teams/TeamStatus.tsx` | 79 | 1 | line 5 `Props`; line 14 `TeamStatus`; line 74 `_temp2` | Inference: Ink/React UI surface for components/teams. |

### `components/TrustDialog`

- Files: 2
- Lines: 534
- Important anchors: 22
- Public surface entries: 9
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/TrustDialog/TrustDialog.tsx` | 289 | 1 | line 19 `Props`; line 20 `onDone`; line 23 `TrustDialog` | Inference: Ink/React UI surface for components/TrustDialog. |
| `restored-src/src/components/TrustDialog/utils.ts` | 245 | 8 | line 8 `hasHooks`; line 29 `getHooksSources`; line 45 `hasBashPermission` | Inference: React component or UI helper for components/TrustDialog. |

### `components/ui`

- Files: 3
- Lines: 510
- Important anchors: 14
- Public surface entries: 6
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/ui/TreeSelect.tsx` | 396 | 3 | line 6 `TreeNode`; line 15 `FlattenedNode`; line 22 `TreeSelectProps` | Inference: Ink/React UI surface for components/ui. |
| `restored-src/src/components/ui/OrderedList.tsx` | 70 | 1 | line 5 `OrderedListContext`; line 8 `OrderedListProps`; line 11 `OrderedListComponent` | Inference: Ink/React UI surface for components/ui. |
| `restored-src/src/components/ui/OrderedListItem.tsx` | 44 | 2 | line 4 `OrderedListItemContext`; line 7 `OrderedListItemProps`; line 10 `OrderedListItem` | Inference: Ink/React UI surface for components/ui. |

### `components/wizard`

- Files: 5
- Lines: 321
- Important anchors: 14
- Public surface entries: 12
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/components/wizard/WizardProvider.tsx` | 212 | 2 | line 8 `WizardContext`; line 9 `WizardProvider`; line 204 `_temp3` | Inference: React component or UI helper for components/wizard. |
| `restored-src/src/components/wizard/WizardDialogLayout.tsx` | 64 | 1 | line 7 `Props`; line 14 `WizardDialogLayout` | Inference: React component or UI helper for components/wizard. |
| `restored-src/src/components/wizard/WizardNavigationFooter.tsx` | 23 | 1 | line 7 `Props`; line 10 `WizardNavigationFooter` | Inference: Ink/React UI surface for components/wizard. |
| `restored-src/src/components/wizard/useWizard.ts` | 13 | 1 | line 5 `useWizard` | Inference: React component or UI helper for components/wizard. |
| `restored-src/src/components/wizard/index.ts` | 9 | 7 | line 6 `useWizard`; line 7 `WizardDialogLayout`; line 8 `WizardNavigationFooter` | Inference: React component or UI helper for components/wizard. |

### `constants`

- Files: 21
- Lines: 2648
- Important anchors: 134
- Public surface entries: 161
- Role: Inference: exports `API_IMAGE_MAX_BASE64_SIZE`, `IMAGE_TARGET_RAW_SIZE`, `IMAGE_MAX_WIDTH`, `IMAGE_MAX_HEIGHT` for `constants`.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/constants/prompts.ts` | 914 | 10 | line 66 `getCachedMCConfigForFRC`; line 72 `proactiveModule`; line 102 `CLAUDE_CODE_DOCS_MAP_URL` | Inference: tool implementation, tool UI, or tool registry support for constants. |
| `restored-src/src/constants/oauth.ts` | 234 | 9 | line 4 `OauthConfigType`; line 6 `getOauthConfigType`; line 18 `fileSuffixForOauthConfig` | Inference: constants or product configuration values for constants. |
| `restored-src/src/constants/outputStyles.ts` | 216 | 8 | line 11 `OutputStyleConfig`; line 25 `OutputStyles`; line 30 `EXPLANATORY_FEATURE_PROMPT` | Inference: constants or product configuration values for constants. |
| `restored-src/src/constants/spinnerVerbs.ts` | 204 | 2 | line 3 `getSpinnerVerbs`; line 16 `SPINNER_VERBS` | Inference: constants or product configuration values for constants. |
| `restored-src/src/constants/files.ts` | 156 | 3 | line 5 `BINARY_EXTENSIONS`; line 117 `hasBinaryExtension`; line 125 `BINARY_CHECK_SIZE` | Inference: constants or product configuration values for constants. |
| `restored-src/src/constants/github-app.ts` | 144 | 5 | line 1 `PR_TITLE`; line 3 `GITHUB_ACTION_SETUP_DOCS_URL`; line 6 `WORKFLOW_CONTENT` | Inference: constants or product configuration values for constants. |
| `restored-src/src/constants/tools.ts` | 112 | 5 | line 36 `ALL_AGENT_DISALLOWED_TOOLS`; line 48 `CUSTOM_AGENT_DISALLOWED_TOOLS`; line 55 `ASYNC_AGENT_ALLOWED_TOOLS` | Inference: tool implementation, tool UI, or tool registry support for constants. |
| `restored-src/src/constants/system.ts` | 95 | 4 | line 10 `DEFAULT_PREFIX`; line 11 `AGENT_SDK_CLAUDE_CODE_PRESET_PREFIX`; line 12 `AGENT_SDK_PREFIX` | Inference: constants or product configuration values for constants. |
| `restored-src/src/constants/apiLimits.ts` | 94 | 11 | line 22 `API_IMAGE_MAX_BASE64_SIZE`; line 29 `IMAGE_TARGET_RAW_SIZE`; line 42 `IMAGE_MAX_WIDTH` | Inference: constants or product configuration values for constants. |
| `restored-src/src/constants/xml.ts` | 86 | 33 | line 2 `COMMAND_NAME_TAG`; line 3 `COMMAND_MESSAGE_TAG`; line 4 `COMMAND_ARGS_TAG` | Inference: constants or product configuration values for constants. |
| `restored-src/src/constants/product.ts` | 76 | 8 | line 1 `PRODUCT_URL`; line 4 `CLAUDE_AI_BASE_URL`; line 5 `CLAUDE_AI_STAGING_BASE_URL` | Inference: constants or product configuration values for constants. |
| `restored-src/src/constants/systemPromptSections.ts` | 68 | 4 | line 8 `ComputeFn`; line 10 `SystemPromptSection`; line 20 `systemPromptSection` | Inference: constants or product configuration values for constants. |
| `restored-src/src/constants/toolLimits.ts` | 56 | 6 | line 13 `DEFAULT_MAX_RESULT_SIZE_CHARS`; line 22 `MAX_TOOL_RESULT_TOKENS`; line 28 `BYTES_PER_TOKEN` | Inference: constants or product configuration values for constants. |
| `restored-src/src/constants/betas.ts` | 52 | 20 | line 3 `CLAUDE_CODE_20250219_BETA_HEADER`; line 4 `INTERLEAVED_THINKING_BETA_HEADER`; line 6 `CONTEXT_1M_BETA_HEADER` | Inference: constants or product configuration values for constants. |
| `restored-src/src/constants/figures.ts` | 45 | 25 | line 4 `BLACK_CIRCLE`; line 5 `BULLET_OPERATOR`; line 6 `TEARDROP_ASTERISK` | Inference: constants or product configuration values for constants. |
| `restored-src/src/constants/common.ts` | 33 | 3 | line 4 `getLocalISODate`; line 24 `getSessionStartDate`; line 28 `getLocalMonthYear` | Inference: constants or product configuration values for constants. |
| `restored-src/src/constants/cyberRiskInstruction.ts` | 24 | 1 | line 24 `CYBER_RISK_INSTRUCTION` | Inference: constants or product configuration values for constants. |
| `restored-src/src/constants/errorIds.ts` | 15 | 1 | line 15 `E_TOOL_USE_SUMMARY_GENERATION_FAILED` | Inference: constants or product configuration values for constants. |
| `restored-src/src/constants/turnCompletionVerbs.ts` | 12 | 1 | line 3 `TURN_COMPLETION_VERBS` | Inference: constants or product configuration values for constants. |
| `restored-src/src/constants/keys.ts` | 11 | 1 | line 5 `getGrowthBookClientKey` | Inference: constants or product configuration values for constants. |
| `restored-src/src/constants/messages.ts` | 1 | 1 | line 1 `NO_CONTENT_MESSAGE` | Inference: constants or product configuration values for constants. |

### `context`

- Files: 9
- Lines: 1004
- Important anchors: 73
- Public surface entries: 36
- Role: Inference: exports `FpsMetricsProvider`, `useFpsMetrics`, `MailboxProvider`, `useMailbox` for `context`.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/context/notifications.tsx` | 239 | 3 | line 5 `Priority`; line 6 `BaseNotification`; line 24 `TextNotification` | Inference: React component or UI helper for context. |
| `restored-src/src/context/stats.tsx` | 219 | 9 | line 4 `StatsStore`; line 11 `percentile`; line 21 `Histogram` | Inference: React component or UI helper for context. |
| `restored-src/src/context/overlayContext.tsx` | 150 | 3 | line 21 `NON_MODAL_OVERLAYS`; line 38 `useRegisterOverlay`; line 119 `_temp` | Inference: Ink/React UI surface for context. |
| `restored-src/src/context/promptOverlayContext.tsx` | 124 | 6 | line 24 `PromptOverlayData`; line 29 `Setter`; line 30 `DataContext` | Inference: Ink/React UI surface for context. |
| `restored-src/src/context/voice.tsx` | 87 | 5 | line 4 `VoiceState`; line 11 `DEFAULT_STATE`; line 18 `VoiceStore` | Inference: React component or UI helper for context. |
| `restored-src/src/context/QueuedMessageContext.tsx` | 62 | 2 | line 4 `QueuedMessageContextValue`; line 10 `QueuedMessageContext`; line 11 `useQueuedMessage` | Inference: Ink/React UI surface for context. |
| `restored-src/src/context/modalContext.tsx` | 57 | 4 | line 22 `ModalCtx`; line 27 `ModalContext`; line 28 `useIsInsideModal` | Inference: Ink/React UI surface for context. |
| `restored-src/src/context/mailbox.tsx` | 37 | 2 | line 4 `MailboxContext`; line 5 `Props`; line 8 `MailboxProvider` | Inference: React component or UI helper for context. |
| `restored-src/src/context/fpsMetrics.tsx` | 29 | 2 | line 4 `FpsMetricsGetter`; line 5 `FpsMetricsContext`; line 6 `Props` | Inference: React component or UI helper for context. |

### `coordinator`

- Files: 1
- Lines: 369
- Important anchors: 7
- Public surface entries: 4
- Role: Inference: exports `isCoordinatorMode`, `matchSessionMode`, `getCoordinatorUserContext`, `getCoordinatorSystemPrompt` for `coordinator`.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/coordinator/coordinatorMode.ts` | 369 | 4 | line 5 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 25 `isScratchpadGateEnabled`; line 29 `INTERNAL_WORKER_TOOLS` | Inference: tool implementation, tool UI, or tool registry support for coordinator. |

### `entrypoints`

- Files: 5
- Lines: 1437
- Important anchors: 39
- Public surface entries: 44
- Role: Inference: exports `SDKControlRequest`, `SDKControlResponse`, `Settings`, `ForkSessionOptions` for `entrypoints`.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/entrypoints/agentSdkTypes.ts` | 443 | 34 | line 73 `tool`; line 103 `createSdkMcpServer`; line 109 `AbortError` | Inference: CLI or SDK entrypoint support for agentSdkTypes.ts. |
| `restored-src/src/entrypoints/init.ts` | 340 | 2 | line 55 `telemetryInitialized`; line 57 `init`; line 195 `registerCleanup` | Inference: CLI or SDK entrypoint support for init.ts. |
| `restored-src/src/entrypoints/cli.tsx` | 302 | 0 | line 33 `main` | Inference: CLI or SDK entrypoint support for cli.tsx. |
| `restored-src/src/entrypoints/mcp.ts` | 196 | 1 | line 5 `CallToolResult`; line 7 `ListToolsResult`; line 8 `Tool` | Inference: CLI or SDK entrypoint support for mcp.ts. |
| `restored-src/src/entrypoints/sandboxTypes.ts` | 156 | 7 | line 14 `SandboxNetworkConfigSchema`; line 47 `SandboxFilesystemConfigSchema`; line 91 `SandboxSettingsSchema` | Inference: CLI or SDK entrypoint support for sandboxTypes.ts. |

### `entrypoints/sdk`

- Files: 3
- Lines: 2614
- Important anchors: 27
- Public surface entries: 184
- Role: Inference: exports `JSONRPCMessagePlaceholder`, `SDKHookCallbackMatcherSchema`, `SDKControlInitializeRequestSchema`, `SDKControlInitializeResponseSchema` for `entrypoints/sdk`.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/entrypoints/sdk/coreSchemas.ts` | 1889 | 135 | line 17 `ModelUsageSchema`; line 34 `OutputFormatTypeSchema`; line 36 `BaseOutputFormatSchema` | Inference: CLI or SDK entrypoint support for coreSchemas.ts. |
| `restored-src/src/entrypoints/sdk/controlSchemas.ts` | 663 | 42 | line 37 `JSONRPCMessagePlaceholder`; line 43 `SDKHookCallbackMatcherSchema`; line 57 `SDKControlInitializeRequestSchema` | Inference: CLI or SDK entrypoint support for controlSchemas.ts. |
| `restored-src/src/entrypoints/sdk/coreTypes.ts` | 62 | 7 | line 22 `NonNullableUsage`; line 25 `HOOK_EVENTS`; line 55 `EXIT_REASONS` | Inference: CLI or SDK entrypoint support for coreTypes.ts. |

### `hooks`

- Files: 83
- Lines: 16476
- Important anchors: 498
- Public surface entries: 151
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/hooks/useTypeahead.tsx` | 1384 | 6 | line 37 `AT_TOKEN_HEAD_RE`; line 38 `PATH_CHAR_HEAD_RE`; line 39 `TOKEN_WITH_AT_RE` | Inference: Ink/React UI surface for hooks. |
| `restored-src/src/hooks/useVoice.ts` | 1144 | 4 | line 32 `DEFAULT_STT_LANGUAGE`; line 42 `LANGUAGE_NAME_TO_CODE`; line 93 `SUPPORTED_LANGUAGE_CODES` | Inference: Ink/React UI surface for hooks. |
| `restored-src/src/hooks/useInboxPoller.ts` | 969 | 1 | line 9 `AppState`; line 64 `TeammateMessage`; line 81 `getAgentNameToPoll` | Inference: Ink/React UI surface for hooks. |
| `restored-src/src/hooks/fileSuggestions.ts` | 811 | 10 | line 34 `fileIndex`; line 36 `getFileIndex`; line 47 `onIndexBuildComplete` | Inference: React hook or stateful UI integration for hooks. |
| `restored-src/src/hooks/useReplBridge.tsx` | 722 | 2 | line 29 `BRIDGE_FAILURE_DISMISS_MS`; line 40 `MAX_CONSECUTIVE_INIT_FAILURES`; line 53 `useReplBridge` | Inference: Ink/React UI surface for hooks. |
| `restored-src/src/hooks/useVirtualScroll.ts` | 721 | 2 | line 19 `DEFAULT_ESTIMATE`; line 24 `OVERSCAN_ROWS`; line 26 `COLD_START_COUNT` | Inference: Ink/React UI surface for hooks. |
| `restored-src/src/hooks/useVoiceIntegration.tsx` | 676 | 3 | line 39 `RAPID_KEY_GAP_MS`; line 46 `MODIFIER_FIRST_PRESS_FALLBACK_MS`; line 51 `HOLD_THRESHOLD` | Inference: Ink/React UI surface for hooks. |
| `restored-src/src/hooks/useRemoteSession.ts` | 605 | 1 | line 6 `RemotePermissionResponse`; line 7 `RemoteSessionConfig`; line 30 `StreamingToolUse` | Inference: Ink/React UI surface for hooks. |
| `restored-src/src/hooks/useTextInput.ts` | 529 | 2 | line 27 `MaybeCursor`; line 28 `InputHandler`; line 29 `InputMapper` | Inference: React hook or stateful UI integration for hooks. |
| `restored-src/src/hooks/useDiffInIDE.ts` | 379 | 2 | line 32 `Props`; line 46 `useDiffInIDE`; line 53 `closeTabInIDE` | Inference: Ink/React UI surface for hooks. |
| `restored-src/src/hooks/useSearchInput.ts` | 364 | 1 | line 17 `UseSearchInputOptions`; line 19 `onExit`; line 35 `UseSearchInputReturn` | Inference: Ink/React UI surface for hooks. |
| `restored-src/src/hooks/useSwarmPermissionPoller.ts` | 330 | 11 | line 58 `PermissionResponseCallback`; line 73 `PendingCallbackRegistry`; line 82 `registerPermissionCallback` | Inference: React component or UI helper for hooks. |
| `restored-src/src/hooks/useVimInput.ts` | 316 | 1 | line 16 `OperatorContext`; line 22 `PersistentState`; line 23 `RecordedChange` | Inference: Ink/React UI surface for hooks. |
| `restored-src/src/hooks/useManagePlugins.ts` | 304 | 1 | line 5 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 37 `useManagePlugins`; line 269 `useEffect` | Inference: React component or UI helper for hooks. |
| `restored-src/src/hooks/useHistorySearch.ts` | 303 | 1 | line 15 `useHistorySearch`; line 29 `setHistoryQuery`; line 32 `handleKeyDown` | Inference: Ink/React UI surface for hooks. |
| `restored-src/src/hooks/usePasteHandler.ts` | 285 | 1 | line 15 `CLIPBOARD_CHECK_DEBOUNCE_MS`; line 16 `PASTE_COMPLETION_TIMEOUT_MS`; line 18 `PasteHandlerProps` | Inference: Ink/React UI surface for hooks. |
| `restored-src/src/hooks/useCancelRequest.ts` | 276 | 1 | line 38 `KILL_AGENTS_CONFIRM_WINDOW_MS`; line 40 `CancelRequestHandlerProps`; line 42 `f` | Inference: Ink/React UI surface for hooks. |
| `restored-src/src/hooks/useBackgroundTaskNavigation.ts` | 251 | 1 | line 6 `AppState`; line 19 `InProcessTeammateTaskState`; line 26 `stepTeammateSelection` | Inference: Ink/React UI surface for hooks. |
| `restored-src/src/hooks/useAssistantHistory.ts` | 250 | 1 | line 3 `RefObject`; line 13 `HistoryAuthCtx`; line 14 `HistoryPage` | Inference: Ink/React UI surface for hooks. |
| `restored-src/src/hooks/useTasksV2.ts` | 250 | 2 | line 16 `HIDE_DELAY_MS`; line 17 `DEBOUNCE_MS`; line 18 `FALLBACK_POLL_MS` | Inference: React component or UI helper for hooks. |
| `restored-src/src/hooks/useGlobalKeybindings.tsx` | 248 | 1 | line 17 `Props`; line 36 `GlobalKeybindingHandlers`; line 94 `useAppState` | Inference: Ink/React UI surface for hooks. |
| `restored-src/src/hooks/useSSHSession.ts` | 241 | 1 | line 33 `UseSSHSessionResult`; line 35 `sendMessage`; line 36 `cancelRequest` | Inference: Ink/React UI surface for hooks. |
| `restored-src/src/hooks/useDirectConnect.ts` | 229 | 1 | line 13 `DirectConnectConfig`; line 24 `UseDirectConnectResult`; line 26 `sendMessage` | Inference: Ink/React UI surface for hooks. |
| `restored-src/src/hooks/useArrowKeyHistory.tsx` | 228 | 2 | line 10 `HistoryMode`; line 13 `HISTORY_CHUNK_SIZE`; line 17 `pendingLoad` | Inference: Ink/React UI surface for hooks. |
| `restored-src/src/hooks/useTaskListWatcher.ts` | 221 | 1 | line 10 `Task`; line 14 `DEBOUNCE_MS`; line 16 `Props` | Inference: React component or UI helper for hooks. |
| `restored-src/src/hooks/useTurnDiffs.ts` | 213 | 3 | line 7 `TurnFileDiff`; line 15 `TurnDiff`; line 27 `FileEditResult` | Inference: React component or UI helper for hooks. |
| `restored-src/src/hooks/useCanUseTool.tsx` | 203 | 2 | line 27 `CanUseToolFn`; line 28 `useCanUseTool`; line 192 `_temp2` | Inference: Ink/React UI surface for hooks. |
| `restored-src/src/hooks/unifiedSuggestions.ts` | 202 | 1 | line 12 `FileSuggestionSource`; line 21 `McpResourceSuggestionSource`; line 30 `AgentSuggestionSource` | Inference: React hook or stateful UI integration for hooks. |
| `restored-src/src/hooks/useLspPluginRecommendation.tsx` | 193 | 2 | line 29 `TIMEOUT_THRESHOLD_MS`; line 30 `LspRecommendationState`; line 37 `UseLspPluginRecommendationResult` | Inference: React component or UI helper for hooks. |
| `restored-src/src/hooks/usePromptSuggestion.ts` | 177 | 1 | line 4 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 10 `Props`; line 15 `usePromptSuggestion` | Inference: Ink/React UI surface for hooks. |
| `restored-src/src/hooks/useSessionBackgrounding.ts` | 158 | 1 | line 14 `UseSessionBackgroundingProps`; line 15 `setMessages`; line 16 `setIsLoading` | Inference: React component or UI helper for hooks. |
| `restored-src/src/hooks/useIdeSelection.ts` | 150 | 4 | line 10 `SelectionPoint`; line 15 `SelectionData`; line 24 `IDESelection` | Inference: React component or UI helper for hooks. |
| `restored-src/src/hooks/useScheduledTasks.ts` | 139 | 1 | line 18 `Props`; line 40 `useScheduledTasks`; line 53 `useEffect` | Inference: React component or UI helper for hooks. |
| `restored-src/src/hooks/useIssueFlagBanner.ts` | 133 | 3 | line 6 `EXTERNAL_COMMAND_PATTERNS`; line 27 `FRICTION_PATTERNS`; line 45 `isSessionContainerCompatible` | Inference: React component or UI helper for hooks. |
| `restored-src/src/hooks/useInputBuffer.ts` | 132 | 4 | line 4 `BufferEntry`; line 11 `UseInputBufferProps`; line 16 `UseInputBufferResult` | Inference: React component or UI helper for hooks. |
| `restored-src/src/hooks/useClaudeCodeHintRecommendation.tsx` | 128 | 1 | line 20 `UseClaudeCodeHintRecommendationResult`; line 22 `handleResponse`; line 24 `useClaudeCodeHintRecommendation` | Inference: React component or UI helper for hooks. |
| `restored-src/src/hooks/useAwaySummary.ts` | 125 | 1 | line 12 `BLUR_DELAY_MS`; line 14 `SetMessages`; line 16 `hasSummarySinceLastUserTurn` | Inference: Ink/React UI surface for hooks. |
| `restored-src/src/hooks/useLogMessages.ts` | 119 | 1 | line 19 `useLogMessages`; line 34 `useEffect` | Inference: React component or UI helper for hooks. |
| `restored-src/src/hooks/useDiffData.ts` | 110 | 3 | line 6 `GitDiffResult`; line 7 `GitDiffStats`; line 10 `MAX_LINES_PER_FILE` | Inference: React component or UI helper for hooks. |
| `restored-src/src/hooks/useCommandKeybindings.tsx` | 107 | 1 | line 17 `Props`; line 26 `NOOP_HELPERS`; line 27 `setCursorOffset` | Inference: React component or UI helper for hooks. |
| `restored-src/src/hooks/usePrStatus.ts` | 106 | 2 | line 5 `POLL_INTERVAL_MS`; line 6 `SLOW_GH_THRESHOLD_MS`; line 7 `IDLE_STOP_MS` | Inference: React component or UI helper for hooks. |
| `restored-src/src/hooks/useSkillImprovementSurvey.ts` | 105 | 1 | line 4 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 5 `AnalyticsMetadata_I_VERIFIED_THIS_IS_PII_TAGGED`; line 14 `SkillImprovementSuggestion` | Inference: Ink/React UI surface for hooks. |
| `restored-src/src/hooks/usePluginRecommendationBase.tsx` | 104 | 2 | line 15 `AddNotification`; line 16 `PluginData`; line 24 `usePluginRecommendationBase` | Inference: Ink/React UI surface for hooks. |
| `restored-src/src/hooks/useCopyOnSelect.ts` | 98 | 2 | line 7 `Selection`; line 26 `useCopyOnSelect`; line 41 `useEffect` | Inference: Ink/React UI surface for hooks. |
| `restored-src/src/hooks/useExitOnCtrlCD.ts` | 95 | 2 | line 6 `ExitState`; line 11 `KeybindingOptions`; line 16 `UseKeybindingsHook` | Inference: Ink/React UI surface for hooks. |
| `restored-src/src/hooks/useApiKeyVerification.ts` | 84 | 3 | line 11 `VerificationStatus`; line 18 `ApiKeyVerificationResult`; line 20 `reverify` | Inference: React component or UI helper for hooks. |
| `restored-src/src/hooks/useTeleportResume.tsx` | 84 | 3 | line 9 `TeleportResumeError`; line 14 `TeleportSource`; line 15 `useTeleportResume` | Inference: React component or UI helper for hooks. |
| `restored-src/src/hooks/useSwarmInitialization.ts` | 81 | 1 | line 20 `SetAppState`; line 30 `useSwarmInitialization`; line 35 `useEffect` | Inference: React component or UI helper for hooks. |
| `restored-src/src/hooks/useClipboardImageHint.ts` | 77 | 1 | line 6 `NOTIFICATION_KEY`; line 8 `FOCUS_CHECK_DEBOUNCE_MS`; line 10 `HINT_COOLDOWN_MS` | Inference: React component or UI helper for hooks. |
| `restored-src/src/hooks/useIdeAtMentioned.ts` | 76 | 2 | line 10 `IDEAtMentioned`; line 16 `NOTIFICATION_METHOD`; line 18 `AtMentionedSchema` | Inference: React component or UI helper for hooks. |
| `restored-src/src/hooks/usePromptsFromClaudeInChrome.tsx` | 70 | 1 | line 14 `ClaudeInChromePromptNotificationSchema`; line 31 `usePromptsFromClaudeInChrome`; line 67 `_temp` | Inference: React component or UI helper for hooks. |
| `restored-src/src/hooks/useIDEIntegration.tsx` | 69 | 1 | line 8 `UseIDEIntegrationProps`; line 15 `useIDEIntegration`; line 28 `addIde` | Inference: React component or UI helper for hooks. |
| `restored-src/src/hooks/useQueueProcessor.ts` | 68 | 1 | line 10 `UseQueueProcessorParams`; line 11 `executeQueuedInput`; line 28 `useQueueProcessor` | Inference: React component or UI helper for hooks. |
| `restored-src/src/hooks/useNotifyAfterTimeout.ts` | 65 | 2 | line 9 `DEFAULT_INTERACTION_THRESHOLD_MS`; line 11 `getTimeSinceLastInteraction`; line 15 `hasRecentInteraction` | Inference: Ink/React UI surface for hooks. |
| `restored-src/src/hooks/useTeammateViewAutoExit.ts` | 63 | 1 | line 11 `useTeammateViewAutoExit`; line 25 `useEffect` | Inference: React component or UI helper for hooks. |
| `restored-src/src/hooks/useDoublePress.ts` | 62 | 2 | line 6 `DOUBLE_PRESS_TIMEOUT_MS`; line 8 `useDoublePress`; line 24 `useEffect` | Inference: React component or UI helper for hooks. |
| `restored-src/src/hooks/useSkillsChange.ts` | 62 | 1 | line 24 `useSkillsChange` | Inference: React component or UI helper for hooks. |
| `restored-src/src/hooks/renderPlaceholder.ts` | 51 | 1 | line 3 `PlaceholderRendererProps`; line 13 `renderPlaceholder` | Inference: React hook or stateful UI integration for hooks. |
| `restored-src/src/hooks/useChromeExtensionNotification.tsx` | 49 | 1 | line 7 `getChromeFlag`; line 16 `useChromeExtensionNotification`; line 19 `_temp` | Inference: Ink/React UI surface for hooks. |
| `restored-src/src/hooks/useOfficialMarketplaceNotification.tsx` | 47 | 1 | line 12 `useOfficialMarketplaceNotification`; line 15 `_temp` | Inference: Ink/React UI surface for hooks. |
| `restored-src/src/hooks/useDeferredHookMessages.ts` | 46 | 1 | line 12 `useDeferredHookMessages`; line 19 `useEffect` | Inference: React component or UI helper for hooks. |
| `restored-src/src/hooks/useMergedTools.ts` | 44 | 1 | line 20 `useMergedTools` | Inference: React component or UI helper for hooks. |
| `restored-src/src/hooks/useIdeLogging.ts` | 41 | 1 | line 8 `LogEventSchema`; line 18 `useIdeLogging`; line 19 `useEffect` | Inference: React component or UI helper for hooks. |
| `restored-src/src/hooks/useMemoryUsage.ts` | 39 | 3 | line 4 `MemoryUsageStatus`; line 6 `MemoryUsageInfo`; line 11 `HIGH_MEMORY_THRESHOLD` | Inference: React component or UI helper for hooks. |
| `restored-src/src/hooks/useElapsedTime.ts` | 37 | 1 | line 17 `useElapsedTime`; line 24 `get` | Inference: React component or UI helper for hooks. |
| `restored-src/src/hooks/useMinDisplayTime.ts` | 35 | 1 | line 10 `useMinDisplayTime`; line 14 `useEffect` | Inference: React component or UI helper for hooks. |
| `restored-src/src/hooks/useBlink.ts` | 34 | 1 | line 3 `BLINK_INTERVAL_MS`; line 22 `useBlink` | Inference: React hook or stateful UI integration for hooks. |
| `restored-src/src/hooks/useMainLoopModel.ts` | 34 | 1 | line 6 `ModelName`; line 13 `useMainLoopModel` | Inference: React component or UI helper for hooks. |
| `restored-src/src/hooks/useUpdateNotification.ts` | 34 | 3 | line 4 `getSemverPart`; line 8 `shouldShowUpdateNotification`; line 16 `useUpdateNotification` | Inference: React component or UI helper for hooks. |
| `restored-src/src/hooks/useIdeConnectionStatus.ts` | 33 | 2 | line 4 `IdeStatus`; line 6 `IdeConnectionResult`; line 11 `useIdeConnectionStatus` | Inference: React component or UI helper for hooks. |
| `restored-src/src/hooks/useFileHistorySnapshotInit.ts` | 25 | 1 | line 3 `FileHistorySnapshot`; line 4 `FileHistoryState`; line 9 `useFileHistorySnapshotInit` | Inference: React component or UI helper for hooks. |
| `restored-src/src/hooks/useSettingsChange.ts` | 25 | 1 | line 7 `useSettingsChange` | Inference: React component or UI helper for hooks. |
| `restored-src/src/hooks/useVoiceEnabled.ts` | 25 | 1 | line 19 `useVoiceEnabled` | Inference: React component or UI helper for hooks. |
| `restored-src/src/hooks/useExitOnCtrlCDWithKeybindings.ts` | 24 | 2 | line 4 `ExitState`; line 18 `useExitOnCtrlCDWithKeybindings` | Inference: React hook or stateful UI integration for hooks. |
| `restored-src/src/hooks/useMergedClients.ts` | 23 | 2 | line 5 `mergeClients`; line 15 `useMergedClients` | Inference: React component or UI helper for hooks. |
| `restored-src/src/hooks/useDynamicConfig.ts` | 22 | 1 | line 8 `useDynamicConfig` | Inference: React component or UI helper for hooks. |
| `restored-src/src/hooks/useMailboxBridge.ts` | 21 | 1 | line 4 `Props`; line 6 `onSubmitMessage`; line 9 `useMailboxBridge` | Inference: React component or UI helper for hooks. |
| `restored-src/src/hooks/useAfterFirstRender.ts` | 17 | 1 | line 4 `useAfterFirstRender`; line 5 `useEffect` | Inference: React component or UI helper for hooks. |
| `restored-src/src/hooks/useSettings.ts` | 17 | 2 | line 7 `ReadonlySettings`; line 15 `useSettings` | Inference: React hook or stateful UI integration for hooks. |
| `restored-src/src/hooks/useCommandQueue.ts` | 15 | 1 | line 13 `useCommandQueue` | Inference: React component or UI helper for hooks. |
| `restored-src/src/hooks/useMergedCommands.ts` | 15 | 1 | line 5 `useMergedCommands` | Inference: React component or UI helper for hooks. |
| `restored-src/src/hooks/useTerminalSize.ts` | 15 | 1 | line 3 `TerminalSize`; line 7 `useTerminalSize` | Inference: Ink/React UI surface for hooks. |
| `restored-src/src/hooks/useTimeout.ts` | 14 | 1 | line 3 `useTimeout`; line 6 `useEffect` | Inference: React component or UI helper for hooks. |

### `hooks/notifs`

- Files: 16
- Lines: 1342
- Important anchors: 65
- Public surface entries: 16
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/hooks/notifs/useIDEStatusIndicator.tsx` | 185 | 1 | line 11 `MAX_IDE_HINT_SHOW_COUNT`; line 12 `Props`; line 17 `useIDEStatusIndicator` | Inference: Ink/React UI surface for hooks/notifs. |
| `restored-src/src/hooks/notifs/useFastModeNotification.tsx` | 161 | 1 | line 8 `COOLDOWN_STARTED_KEY`; line 9 `COOLDOWN_EXPIRED_KEY`; line 10 `ORG_CHANGED_KEY` | Inference: React component or UI helper for hooks/notifs. |
| `restored-src/src/hooks/notifs/useLspInitializationNotification.tsx` | 142 | 1 | line 11 `LSP_POLL_INTERVAL_MS`; line 22 `useLspInitializationNotification`; line 134 `_temp2` | Inference: Ink/React UI surface for hooks/notifs. |
| `restored-src/src/hooks/notifs/usePluginInstallationStatus.tsx` | 127 | 1 | line 10 `usePluginInstallationStatus`; line 119 `_temp3`; line 122 `_temp2` | Inference: Ink/React UI surface for hooks/notifs. |
| `restored-src/src/hooks/notifs/useRateLimitWarningNotification.tsx` | 113 | 1 | line 11 `useRateLimitWarningNotification` | Inference: Ink/React UI surface for hooks/notifs. |
| `restored-src/src/hooks/notifs/useMcpConnectivityStatus.tsx` | 87 | 1 | line 9 `Props`; line 12 `EMPTY_MCP_CLIENTS`; line 13 `useMcpConnectivityStatus` | Inference: Ink/React UI surface for hooks/notifs. |
| `restored-src/src/hooks/notifs/usePluginAutoupdateNotification.tsx` | 82 | 1 | line 14 `usePluginAutoupdateNotification`; line 79 `_temp` | Inference: Ink/React UI surface for hooks/notifs. |
| `restored-src/src/hooks/notifs/useTeammateShutdownNotification.ts` | 78 | 1 | line 4 `Notification`; line 10 `parseCount`; line 18 `foldSpawn` | Inference: React component or UI helper for hooks/notifs. |
| `restored-src/src/hooks/notifs/useSettingsErrors.tsx` | 68 | 1 | line 8 `SETTINGS_ERRORS_NOTIFICATION_KEY`; line 9 `useSettingsErrors`; line 63 `_temp` | Inference: React component or UI helper for hooks/notifs. |
| `restored-src/src/hooks/notifs/useCanSwitchToExistingSubscription.tsx` | 59 | 1 | line 8 `MAX_SHOW_COUNT`; line 13 `useCanSwitchToExistingSubscription`; line 21 `_temp2` | Inference: Ink/React UI surface for hooks/notifs. |
| `restored-src/src/hooks/notifs/useAutoModeUnavailableNotification.ts` | 56 | 1 | line 19 `useAutoModeUnavailableNotification`; line 28 `useEffect` | Inference: React component or UI helper for hooks/notifs. |
| `restored-src/src/hooks/notifs/useModelMigrationNotifications.tsx` | 51 | 1 | line 9 `MIGRATIONS`; line 35 `useModelMigrationNotifications`; line 38 `_temp` | Inference: React hook or stateful UI integration for hooks/notifs. |
| `restored-src/src/hooks/notifs/useDeprecationWarningNotification.tsx` | 43 | 1 | line 6 `useDeprecationWarningNotification` | Inference: React component or UI helper for hooks/notifs. |
| `restored-src/src/hooks/notifs/useStartupNotification.ts` | 41 | 1 | line 4 `Notification`; line 9 `Result`; line 19 `useStartupNotification` | Inference: React component or UI helper for hooks/notifs. |
| `restored-src/src/hooks/notifs/useInstallMessages.tsx` | 25 | 1 | line 3 `useInstallMessages`; line 6 `_temp2`; line 10 `_temp` | Inference: React hook or stateful UI integration for hooks/notifs. |
| `restored-src/src/hooks/notifs/useNpmDeprecationNotification.tsx` | 24 | 1 | line 5 `NPM_DEPRECATION_MESSAGE`; line 6 `useNpmDeprecationNotification`; line 9 `_temp` | Inference: React hook or stateful UI integration for hooks/notifs. |

### `hooks/toolPermission`

- Files: 2
- Lines: 626
- Important anchors: 24
- Public surface entries: 13
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/hooks/toolPermission/PermissionContext.ts` | 388 | 8 | line 4 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 42 `PermissionDecisionArgs`; line 45 `PermissionApprovalSource` | Inference: React hook or stateful UI integration for hooks/toolPermission. |
| `restored-src/src/hooks/toolPermission/permissionLogging.ts` | 238 | 5 | line 20 `PermissionLogContext`; line 29 `PermissionDecisionArgs`; line 33 `CODE_EDITING_TOOLS` | Inference: React hook or stateful UI integration for hooks/toolPermission. |

### `hooks/toolPermission/handlers`

- Files: 3
- Lines: 760
- Important anchors: 22
- Public surface entries: 6
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/hooks/toolPermission/handlers/interactiveHandler.ts` | 536 | 2 | line 10 `ChannelPermissionRequestParams`; line 34 `InteractivePermissionParams`; line 57 `handleInteractivePermission` | Inference: React hook or stateful UI integration for hooks/toolPermission/handlers. |
| `restored-src/src/hooks/toolPermission/handlers/swarmWorkerHandler.ts` | 159 | 2 | line 18 `SwarmWorkerPermissionParams`; line 40 `handleSwarmWorkerPermission`; line 61 `clearPendingRequest` | Inference: React hook or stateful UI integration for hooks/toolPermission/handlers. |
| `restored-src/src/hooks/toolPermission/handlers/coordinatorHandler.ts` | 65 | 2 | line 8 `CoordinatorPermissionParams`; line 26 `handleCoordinatorPermission`; line 64 `handleCoordinatorPermission` | Inference: React hook or stateful UI integration for hooks/toolPermission/handlers. |

### `ink`

- Files: 43
- Lines: 13306
- Important anchors: 308
- Public surface entries: 224
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/ink/ink.tsx` | 1722 | 3 | line 45 `ALT_SCREEN_ANCHOR_CURSOR`; line 50 `CURSOR_HOME_PATCH`; line 54 `ERASE_THEN_HOME_PATCH` | Inference: Ink/React UI surface for ink. |
| `restored-src/src/ink/screen.ts` | 1486 | 26 | line 21 `CharPool`; line 57 `HyperlinkPool`; line 112 `StylePool` | Inference: exports `CharPool`, `HyperlinkPool`, `StylePool`, `Hyperlink` for ink. |
| `restored-src/src/ink/render-node-to-output.ts` | 1462 | 12 | line 23 `isXtermJsHost`; line 34 `layoutShifted`; line 36 `resetLayoutShifted` | Inference: exports `resetLayoutShifted`, `didLayoutShift`, `ScrollHint`, `resetScrollHint` for ink. |
| `restored-src/src/ink/selection.ts` | 917 | 21 | line 19 `SelectionState`; line 65 `createSelectionState`; line 79 `startSelection` | Inference: exports `SelectionState`, `createSelectionState`, `startSelection`, `updateSelection` for ink. |
| `restored-src/src/ink/parse-keypress.ts` | 801 | 10 | line 12 `META_KEY_CODE_RE`; line 15 `FN_KEY_RE`; line 84 `DECRPM_STATUS` | Inference: exports `DECRPM_STATUS`, `TerminalResponse`, `KeyParseState`, `INITIAL_STATE` for ink. |
| `restored-src/src/ink/output.ts` | 797 | 3 | line 38 `ClusteredChar`; line 51 `Options`; line 62 `Operation` | Inference: exports `Operation`, `Clip` for ink. |
| `restored-src/src/ink/log-update.ts` | 773 | 1 | line 31 `State`; line 35 `Options`; line 40 `CARRIAGE_RETURN` | Inference: exports `LogUpdate` for ink. |
| `restored-src/src/ink/styles.ts` | 771 | 8 | line 15 `RGBColor`; line 16 `HexColor`; line 17 `Ansi256Color` | Inference: exports `RGBColor`, `HexColor`, `Ansi256Color`, `AnsiColor` for ink. |
| `restored-src/src/ink/reconciler.ts` | 512 | 9 | line 60 `AnyObject`; line 108 `Props`; line 110 `HostContext` | Inference: exports `getOwnerChain`, `isDebugRepaintsEnabled`, `dispatcher`, `recordYogaMs` for ink. |
| `restored-src/src/ink/dom.ts` | 484 | 20 | line 18 `TextName`; line 19 `ElementNames`; line 28 `NodeNames` | Inference: exports `TextName`, `ElementNames`, `NodeNames`, `DOMElement` for ink. |
| `restored-src/src/ink/Ansi.tsx` | 291 | 1 | line 7 `Props`; line 12 `SpanProps`; line 32 `Ansi` | Inference: Ink/React UI surface for ink. |
| `restored-src/src/ink/terminal.ts` | 248 | 10 | line 11 `Progress`; line 25 `isProgressReportingAvailable`; line 70 `isSynchronizedOutputSupported` | Inference: exports `Progress`, `isProgressReportingAvailable`, `isSynchronizedOutputSupported`, `setXtversionName` for ink. |
| `restored-src/src/ink/colorize.ts` | 231 | 6 | line 20 `boostChalkLevelForXtermJs`; line 47 `clampChalkLevelForTmux`; line 61 `CHALK_BOOSTED_FOR_XTERMJS` | Inference: exports `CHALK_BOOSTED_FOR_XTERMJS`, `CHALK_CLAMPED_FOR_TMUX`, `ColorType`, `colorize` for ink. |
| `restored-src/src/ink/render-border.ts` | 231 | 4 | line 9 `BorderTextOptions`; line 16 `CUSTOM_BORDER_STYLES`; line 30 `BorderStyle` | Inference: exports `BorderTextOptions`, `CUSTOM_BORDER_STYLES`, `BorderStyle` for ink. |
| `restored-src/src/ink/render-to-screen.ts` | 231 | 4 | line 18 `Screen`; line 26 `MatchPosition`; line 45 `timing` | Inference: React component or UI helper for ink. |
| `restored-src/src/ink/stringWidth.ts` | 222 | 1 | line 6 `EMOJI_REGEX`; line 20 `stringWidthJavaScript`; line 92 `needsSegmentation` | Inference: exports `stringWidth` for ink. |
| `restored-src/src/ink/terminal-querier.ts` | 212 | 9 | line 30 `TerminalQuery`; line 37 `DecrpmResponse`; line 38 `Da1Response` | Inference: exports `TerminalQuery`, `decrqm`, `da1`, `da2` for ink. |
| `restored-src/src/ink/root.ts` | 184 | 6 | line 8 `RenderOptions`; line 46 `Instance`; line 59 `cleanup` | Inference: Ink/React UI surface for ink. |
| `restored-src/src/ink/focus.ts` | 181 | 3 | line 4 `MAX_FOCUS_STACK`; line 15 `FocusManager`; line 22 `dispatchFocusEvent` | Inference: exports `FocusManager`, `getRootNode`, `getFocusManager` for ink. |
| `restored-src/src/ink/renderer.ts` | 178 | 3 | line 15 `RenderOptions`; line 29 `Renderer`; line 31 `createRenderer` | Inference: exports `RenderOptions`, `Renderer`, `createRenderer` for ink. |
| `restored-src/src/ink/bidi.ts` | 139 | 1 | line 19 `ClusteredChar`; line 29 `needsBidi`; line 39 `getBidi` | Inference: exports `reorderBidi` for ink. |
| `restored-src/src/ink/hit-test.ts` | 130 | 3 | line 18 `hitTest`; line 49 `dispatchClick`; line 102 `dispatchHover` | Inference: exports `hitTest`, `dispatchClick`, `dispatchHover` for ink. |
| `restored-src/src/ink/useTerminalNotification.ts` | 126 | 4 | line 6 `WriteRaw`; line 8 `TerminalWriteContext`; line 10 `TerminalWriteProvider` | Inference: React component or UI helper for ink. |
| `restored-src/src/ink/frame.ts` | 124 | 7 | line 5 `CharPool`; line 7 `HyperlinkPool`; line 8 `Screen` | Inference: exports `Frame`, `emptyFrame`, `FlickerReason`, `FrameEvent` for ink. |
| `restored-src/src/ink/optimizer.ts` | 93 | 1 | line 16 `optimize` | Inference: exports `optimize` for ink. |
| `restored-src/src/ink/searchHighlight.ts` | 93 | 1 | line 4 `Screen`; line 5 `StylePool`; line 27 `applySearchHighlight` | Inference: exports `applySearchHighlight` for ink. |
| `restored-src/src/ink/squash-text-nodes.ts` | 92 | 3 | line 8 `StyledSegment`; line 18 `squashTextNodesToSegments`; line 69 `squashTextNodes` | Inference: exports `StyledSegment`, `squashTextNodesToSegments` for ink. |
| `restored-src/src/ink/clearTerminal.ts` | 74 | 2 | line 14 `CURSOR_HOME_WINDOWS`; line 16 `isWindowsTerminal`; line 20 `isMintty` | Inference: exports `getClearTerminalSequence`, `clearTerminal` for ink. |
| `restored-src/src/ink/wrap-text.ts` | 74 | 1 | line 6 `ELLIPSIS`; line 10 `sliceFit`; line 15 `truncate` | Inference: exports `wrapText` for ink. |
| `restored-src/src/ink/supports-hyperlinks.ts` | 57 | 2 | line 5 `ADDITIONAL_HYPERLINK_TERMINALS`; line 14 `EnvLike`; line 16 `SupportsHyperlinksOptions` | Inference: exports `ADDITIONAL_HYPERLINK_TERMINALS`, `supportsHyperlinks` for ink. |
| `restored-src/src/ink/node-cache.ts` | 54 | 5 | line 10 `CachedLayout`; line 18 `nodeCache`; line 21 `pendingClears` | Inference: exports `CachedLayout`, `nodeCache`, `pendingClears`, `addPendingClear` for ink. |
| `restored-src/src/ink/measure-text.ts` | 47 | 1 | line 3 `Output`; line 11 `measureText`; line 47 `default` | Inference: internal implementation module for ink with detected anchors such as `Output`. |
| `restored-src/src/ink/terminal-focus-state.ts` | 47 | 6 | line 6 `TerminalFocusState`; line 8 `focusState`; line 9 `resolvers` | Inference: exports `TerminalFocusState`, `setTerminalFocused`, `getTerminalFocused`, `getTerminalFocusState` for ink. |
| `restored-src/src/ink/tabstops.ts` | 46 | 1 | line 7 `DEFAULT_TAB_INTERVAL`; line 9 `expandTabs` | Inference: exports `expandTabs` for ink. |
| `restored-src/src/ink/termio.ts` | 42 | 18 | line 24 `Parser`; line 42 `colorsEqual` | Inference: exports `Parser`, `Action`, `Color`, `CursorAction` for ink. |
| `restored-src/src/ink/get-max-width.ts` | 27 | 1 | line 17 `getMaxWidth`; line 27 `default` | Inference: internal implementation module for ink with detected anchors such as `getMaxWidth`. |
| `restored-src/src/ink/line-width-cache.ts` | 24 | 1 | line 6 `cache`; line 8 `MAX_CACHE_SIZE`; line 10 `lineWidth` | Inference: exports `lineWidth` for ink. |
| `restored-src/src/ink/measure-element.ts` | 23 | 1 | line 3 `Output`; line 18 `measureElement`; line 23 `default` | Inference: internal implementation module for ink with detected anchors such as `Output`. |
| `restored-src/src/ink/wrapAnsi.ts` | 20 | 1 | line 3 `WrapAnsiOptions`; line 9 `wrapAnsiBun`; line 20 `wrapAnsi` | Inference: exports `wrapAnsi` for ink. |
| `restored-src/src/ink/widest-line.ts` | 19 | 1 | line 3 `widestLine` | Inference: exports `widestLine` for ink. |
| `restored-src/src/ink/instances.ts` | 10 | 1 | line 9 `instances`; line 10 `default` | Inference: internal implementation module for ink with detected anchors such as `instances`. |
| `restored-src/src/ink/warn.ts` | 9 | 1 | line 3 `ifNotInteger` | Inference: exports `ifNotInteger` for ink. |
| `restored-src/src/ink/constants.ts` | 2 | 1 | line 2 `FRAME_INTERVAL_MS` | Inference: exports `FRAME_INTERVAL_MS` for ink. |

### `ink/components`

- Files: 18
- Lines: 2228
- Important anchors: 86
- Public surface entries: 38
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/ink/components/App.tsx` | 657 | 2 | line 28 `SUPPORTS_SUSPEND`; line 35 `STDIN_RESUME_GAP_MS`; line 36 `Props` | Inference: React component or UI helper for ink/components. |
| `restored-src/src/ink/components/Text.tsx` | 253 | 2 | line 5 `BaseProps`; line 49 `WeightProps`; line 59 `Props` | Inference: React component or UI helper for ink/components. |
| `restored-src/src/ink/components/ScrollBox.tsx` | 236 | 3 | line 10 `ScrollBoxHandle`; line 11 `scrollTo`; line 12 `scrollBy` | Inference: React component or UI helper for ink/components. |
| `restored-src/src/ink/components/Box.tsx` | 213 | 2 | line 11 `Props`; line 51 `Box`; line 213 `default` | Inference: React component or UI helper for ink/components. |
| `restored-src/src/ink/components/Button.tsx` | 191 | 3 | line 10 `ButtonState`; line 15 `Props`; line 20 `onAction` | Inference: React component or UI helper for ink/components. |
| `restored-src/src/ink/components/ClockContext.tsx` | 111 | 4 | line 5 `Clock`; line 6 `subscribe`; line 7 `now` | Inference: React component or UI helper for ink/components. |
| `restored-src/src/ink/components/ErrorOverview.tsx` | 108 | 1 | line 12 `cleanupPath`; line 16 `getStackUtils`; line 25 `Props` | Inference: React component or UI helper for ink/components. |
| `restored-src/src/ink/components/AlternateScreen.tsx` | 79 | 1 | line 8 `Props`; line 33 `AlternateScreen` | Inference: React component or UI helper for ink/components. |
| `restored-src/src/ink/components/NoSelect.tsx` | 67 | 1 | line 4 `Props`; line 35 `NoSelect` | Inference: React component or UI helper for ink/components. |
| `restored-src/src/ink/components/RawAnsi.tsx` | 56 | 1 | line 3 `Props`; line 28 `RawAnsi` | Inference: React component or UI helper for ink/components. |
| `restored-src/src/ink/components/TerminalFocusContext.tsx` | 51 | 4 | line 4 `TerminalFocusState`; line 5 `TerminalFocusContextProps`; line 9 `TerminalFocusContext` | Inference: React component or UI helper for ink/components. |
| `restored-src/src/ink/components/StdinContext.ts` | 49 | 2 | line 5 `Props`; line 35 `StdinContext`; line 39 `setRawMode` | Inference: React component or UI helper for ink/components. |
| `restored-src/src/ink/components/Link.tsx` | 41 | 2 | line 6 `Props`; line 11 `Link` | Inference: Ink/React UI surface for ink/components. |
| `restored-src/src/ink/components/Newline.tsx` | 38 | 2 | line 3 `Props`; line 15 `Newline` | Inference: React component or UI helper for ink/components. |
| `restored-src/src/ink/components/CursorDeclarationContext.ts` | 32 | 3 | line 4 `CursorDeclaration`; line 23 `CursorDeclarationSetter`; line 28 `CursorDeclarationContext` | Inference: React component or UI helper for ink/components. |
| `restored-src/src/ink/components/AppContext.ts` | 21 | 2 | line 3 `Props`; line 14 `AppContext`; line 15 `exit` | Inference: React component or UI helper for ink/components. |
| `restored-src/src/ink/components/Spacer.tsx` | 19 | 1 | line 9 `Spacer` | Inference: React component or UI helper for ink/components. |
| `restored-src/src/ink/components/TerminalSizeContext.tsx` | 6 | 2 | line 2 `TerminalSize`; line 6 `TerminalSizeContext` | Inference: React component or UI helper for ink/components. |

### `ink/events`

- Files: 10
- Lines: 797
- Important anchors: 51
- Public surface entries: 14
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/ink/events/dispatcher.ts` | 233 | 1 | line 13 `DispatchListener`; line 15 `handler`; line 19 `getHandler` | Inference: exports `Dispatcher` for ink/events. |
| `restored-src/src/ink/events/input-event.ts` | 205 | 2 | line 4 `Key`; line 27 `parseKey`; line 192 `InputEvent` | Inference: exports `Key`, `InputEvent` for ink/events. |
| `restored-src/src/ink/events/terminal-event.ts` | 107 | 2 | line 3 `EventPhase`; line 5 `TerminalEventInit`; line 19 `TerminalEvent` | Inference: exports `TerminalEvent`, `EventTarget` for ink/events. |
| `restored-src/src/ink/events/event-handlers.ts` | 73 | 2 | line 7 `KeyboardEventHandler`; line 8 `FocusEventHandler`; line 9 `PasteEventHandler` | Inference: exports `EventHandlerProps`, `EVENT_HANDLER_PROPS` for ink/events. |
| `restored-src/src/ink/events/keyboard-event.ts` | 51 | 1 | line 12 `KeyboardEvent`; line 20 `constructor`; line 32 `keyFromParsed` | Inference: exports `KeyboardEvent` for ink/events. |
| `restored-src/src/ink/events/emitter.ts` | 39 | 1 | line 6 `EventEmitter`; line 7 `constructor`; line 15 `emit` | Inference: exports `EventEmitter` for ink/events. |
| `restored-src/src/ink/events/click-event.ts` | 38 | 1 | line 10 `ClickEvent`; line 32 `constructor` | Inference: exports `ClickEvent` for ink/events. |
| `restored-src/src/ink/events/focus-event.ts` | 21 | 1 | line 11 `FocusEvent` | Inference: exports `FocusEvent` for ink/events. |
| `restored-src/src/ink/events/terminal-focus-event.ts` | 19 | 2 | line 3 `TerminalFocusEventType`; line 12 `TerminalFocusEvent`; line 15 `constructor` | Inference: exports `TerminalFocusEventType`, `TerminalFocusEvent` for ink/events. |
| `restored-src/src/ink/events/event.ts` | 11 | 1 | line 1 `Event`; line 4 `didStopImmediatePropagation`; line 8 `stopImmediatePropagation` | Inference: exports `Event` for ink/events. |

### `ink/hooks`

- Files: 12
- Lines: 677
- Important anchors: 53
- Public surface entries: 15
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/ink/hooks/use-selection.ts` | 104 | 2 | line 5 `FocusMove`; line 6 `SelectionState`; line 14 `useSelection` | Inference: Ink/React UI surface for ink/hooks. |
| `restored-src/src/ink/hooks/use-terminal-viewport.ts` | 96 | 1 | line 5 `ViewportEntry`; line 29 `useTerminalViewport`; line 46 `useLayoutEffect` | Inference: Ink/React UI surface for ink/hooks. |
| `restored-src/src/ink/hooks/use-input.ts` | 92 | 1 | line 6 `Handler`; line 8 `Options`; line 42 `useInput` | Inference: Ink/React UI surface for ink/hooks. |
| `restored-src/src/ink/hooks/use-declared-cursor.ts` | 73 | 1 | line 25 `useDeclaredCursor`; line 54 `useLayoutEffect`; line 66 `useLayoutEffect` | Inference: Ink/React UI surface for ink/hooks. |
| `restored-src/src/ink/hooks/use-tab-status.ts` | 72 | 2 | line 11 `TabStatusKind`; line 13 `rgb`; line 53 `useTabStatus` | Inference: React component or UI helper for ink/hooks. |
| `restored-src/src/ink/hooks/use-interval.ts` | 67 | 2 | line 13 `useAnimationTimer`; line 17 `useEffect`; line 22 `onChange` | Inference: Ink/React UI surface for ink/hooks. |
| `restored-src/src/ink/hooks/use-animation-frame.ts` | 57 | 1 | line 30 `useAnimationFrame`; line 39 `useEffect`; line 44 `onChange` | Inference: Ink/React UI surface for ink/hooks. |
| `restored-src/src/ink/hooks/use-search-highlight.ts` | 53 | 1 | line 18 `useSearchHighlight`; line 19 `setQuery`; line 24 `scanElement` | Inference: Ink/React UI surface for ink/hooks. |
| `restored-src/src/ink/hooks/use-terminal-title.ts` | 31 | 1 | line 17 `useTerminalTitle`; line 20 `useEffect` | Inference: React component or UI helper for ink/hooks. |
| `restored-src/src/ink/hooks/use-terminal-focus.ts` | 16 | 1 | line 13 `useTerminalFocus` | Inference: Ink/React UI surface for ink/hooks. |
| `restored-src/src/ink/hooks/use-app.ts` | 8 | 1 | line 7 `useApp`; line 8 `default` | Inference: Ink/React UI surface for ink/hooks. |
| `restored-src/src/ink/hooks/use-stdin.ts` | 8 | 1 | line 7 `useStdin`; line 8 `default` | Inference: Ink/React UI surface for ink/hooks. |

### `ink/layout`

- Files: 4
- Lines: 563
- Important anchors: 37
- Public surface entries: 40
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/ink/layout/yoga.ts` | 308 | 2 | line 13 `Node`; line 16 `LayoutAlign`; line 18 `LayoutEdge` | Inference: exports `YogaLayoutNode`, `createYogaLayoutNode` for ink/layout. |
| `restored-src/src/ink/layout/node.ts` | 152 | 22 | line 15 `LayoutEdge`; line 22 `LayoutGutter`; line 28 `LayoutDisplay` | Inference: exports `LayoutEdge`, `LayoutEdge`, `LayoutGutter`, `LayoutGutter` for ink/layout. |
| `restored-src/src/ink/layout/geometry.ts` | 97 | 15 | line 1 `Point`; line 6 `Size`; line 11 `Rectangle` | Inference: exports `Point`, `Size`, `Rectangle`, `Edges` for ink/layout. |
| `restored-src/src/ink/layout/engine.ts` | 6 | 1 | line 4 `createLayoutNode` | Inference: exports `createLayoutNode` for ink/layout. |

### `ink/termio`

- Files: 9
- Lines: 2271
- Important anchors: 86
- Public surface entries: 111
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/ink/termio/osc.ts` | 493 | 21 | line 11 `OSC_PREFIX`; line 14 `ST`; line 18 `osc` | Inference: exports `OSC_PREFIX`, `ST`, `osc`, `wrapForMultiplexer` for ink/termio. |
| `restored-src/src/ink/termio/parser.ts` | 394 | 1 | line 29 `isEmoji`; line 39 `isEastAsianWide`; line 54 `hasMultipleCodepoints` | Inference: exports `Parser` for ink/termio. |
| `restored-src/src/ink/termio/csi.ts` | 319 | 44 | line 9 `CSI_PREFIX`; line 14 `CSI_RANGE`; line 24 `isCSIParam` | Inference: exports `CSI_PREFIX`, `CSI_RANGE`, `isCSIParam`, `isCSIIntermediate` for ink/termio. |
| `restored-src/src/ink/termio/tokenize.ts` | 319 | 3 | line 12 `Token`; line 16 `State`; line 26 `Tokenizer` | Inference: exports `Token`, `Tokenizer`, `createTokenizer` for ink/termio. |
| `restored-src/src/ink/termio/sgr.ts` | 308 | 1 | line 11 `NAMED_COLORS`; line 30 `UNDERLINE_STYLES`; line 39 `Param` | Inference: exports `applySGR` for ink/termio. |
| `restored-src/src/ink/termio/types.ts` | 236 | 18 | line 13 `NamedColor`; line 32 `Color`; line 43 `UnderlineStyle` | Inference: exports `NamedColor`, `Color`, `UnderlineStyle`, `TextStyle` for ink/termio. |
| `restored-src/src/ink/termio/ansi.ts` | 75 | 7 | line 10 `C0`; line 47 `ESC`; line 48 `BEL` | Inference: exports `C0`, `ESC`, `BEL`, `SEP` for ink/termio. |
| `restored-src/src/ink/termio/esc.ts` | 67 | 1 | line 14 `parseEsc` | Inference: exports `parseEsc` for ink/termio. |
| `restored-src/src/ink/termio/dec.ts` | 60 | 15 | line 13 `DEC`; line 27 `decset`; line 32 `decreset` | Inference: exports `DEC`, `decset`, `decreset`, `BSU` for ink/termio. |

### `keybindings`

- Files: 14
- Lines: 3159
- Important anchors: 100
- Public surface entries: 58
- Role: Inference: exports `DEFAULT_BINDINGS`, `KeybindingProvider`, `useKeybindingContext`, `useOptionalKeybindingContext` for `keybindings`.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/keybindings/validate.ts` | 498 | 9 | line 16 `KeybindingWarningType`; line 26 `KeybindingWarning`; line 39 `isKeybindingBlock` | Inference: exports `KeybindingWarningType`, `KeybindingWarning`, `checkDuplicateKeysInJson`, `validateUserConfig` for keybindings. |
| `restored-src/src/keybindings/loadUserBindings.ts` | 472 | 11 | line 41 `isKeybindingCustomizationEnabled`; line 51 `FILE_STABILITY_THRESHOLD_MS`; line 61 `KeybindingsLoadResult` | Inference: exports `isKeybindingCustomizationEnabled`, `KeybindingsLoadResult`, `getKeybindingsPath`, `loadKeybindings` for keybindings. |
| `restored-src/src/keybindings/defaultBindings.ts` | 340 | 1 | line 15 `IMAGE_PASTE_KEY`; line 21 `SUPPORTS_TERMINAL_VT_MODE`; line 30 `MODE_CYCLE_KEY` | Inference: exports `DEFAULT_BINDINGS` for keybindings. |
| `restored-src/src/keybindings/KeybindingProviderSetup.tsx` | 307 | 1 | line 30 `CHORD_TIMEOUT_MS`; line 31 `Props`; line 59 `useKeybindingWarnings` | Inference: Ink/React UI surface for keybindings. |
| `restored-src/src/keybindings/resolver.ts` | 244 | 6 | line 10 `ResolveResult`; line 15 `ChordResolveResult`; line 32 `resolveKey` | Inference: exports `ResolveResult`, `ChordResolveResult`, `resolveKey`, `getBindingDisplayText` for keybindings. |
| `restored-src/src/keybindings/KeybindingContext.tsx` | 242 | 4 | line 8 `HandlerRegistration`; line 11 `handler`; line 13 `KeybindingContextValue` | Inference: Ink/React UI surface for keybindings. |
| `restored-src/src/keybindings/schema.ts` | 236 | 5 | line 12 `KEYBINDING_CONTEXTS`; line 64 `KEYBINDING_ACTIONS`; line 177 `KeybindingBlockSchema` | Inference: exports `KEYBINDING_CONTEXTS`, `KEYBINDING_ACTIONS`, `KeybindingBlockSchema`, `KeybindingsSchema` for keybindings. |
| `restored-src/src/keybindings/parser.ts` | 203 | 7 | line 13 `parseKeystroke`; line 80 `parseChord`; line 89 `keystrokeToString` | Inference: exports `parseKeystroke`, `parseChord`, `keystrokeToString`, `chordToString` for keybindings. |
| `restored-src/src/keybindings/useKeybinding.ts` | 196 | 2 | line 7 `Options`; line 33 `useKeybinding`; line 42 `useEffect` | Inference: Ink/React UI surface for keybindings. |
| `restored-src/src/keybindings/reservedShortcuts.ts` | 127 | 6 | line 7 `ReservedShortcut`; line 16 `NON_REBINDABLE`; line 43 `TERMINAL_RESERVED` | Inference: exports `ReservedShortcut`, `NON_REBINDABLE`, `TERMINAL_RESERVED`, `MACOS_RESERVED` for keybindings. |
| `restored-src/src/keybindings/match.ts` | 120 | 3 | line 9 `InkModifiers`; line 15 `getInkModifiers`; line 29 `getKeyName` | Inference: exports `getKeyName`, `matchesKeystroke`, `matchesBinding` for keybindings. |
| `restored-src/src/keybindings/shortcutFormat.ts` | 63 | 1 | line 2 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 19 `LOGGED_FALLBACKS`; line 38 `getShortcutDisplay` | Inference: exports `getShortcutDisplay` for keybindings. |
| `restored-src/src/keybindings/useShortcutDisplay.ts` | 59 | 1 | line 3 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 29 `useShortcutDisplay`; line 42 `useEffect` | Inference: React component or UI helper for keybindings. |
| `restored-src/src/keybindings/template.ts` | 52 | 1 | line 18 `filterReservedShortcuts`; line 40 `generateKeybindingsTemplate` | Inference: exports `generateKeybindingsTemplate` for keybindings. |

### `memdir`

- Files: 8
- Lines: 1736
- Important anchors: 62
- Public surface entries: 48
- Role: Inference: exports `RelevantMemory`, `findRelevantMemories`, `ENTRYPOINT_NAME`, `MAX_ENTRYPOINT_LINES` for `memdir`.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/memdir/memdir.ts` | 507 | 12 | line 34 `ENTRYPOINT_NAME`; line 35 `MAX_ENTRYPOINT_LINES`; line 38 `MAX_ENTRYPOINT_BYTES` | Inference: tool implementation, tool UI, or tool registry support for memdir. |
| `restored-src/src/memdir/teamMemPaths.ts` | 292 | 8 | line 10 `PathTraversalError`; line 11 `constructor`; line 22 `sanitizePathKey` | Inference: exports `PathTraversalError`, `isTeamMemoryEnabled`, `getTeamMemPath`, `getTeamMemEntrypoint` for memdir. |
| `restored-src/src/memdir/paths.ts` | 278 | 8 | line 30 `isAutoMemoryEnabled`; line 69 `isExtractModeActive`; line 85 `getMemoryBaseDir` | Inference: exports `isAutoMemoryEnabled`, `isExtractModeActive`, `getMemoryBaseDir`, `hasAutoMemPathOverride` for memdir. |
| `restored-src/src/memdir/memoryTypes.ts` | 271 | 10 | line 14 `MEMORY_TYPES`; line 21 `MemoryType`; line 28 `parseMemoryType` | Inference: exports `MEMORY_TYPES`, `MemoryType`, `parseMemoryType`, `TYPES_SECTION_COMBINED` for memdir. |
| `restored-src/src/memdir/findRelevantMemories.ts` | 141 | 2 | line 9 `MemoryHeader`; line 13 `RelevantMemory`; line 18 `SELECT_MEMORIES_SYSTEM_PROMPT` | Inference: exports `RelevantMemory`, `findRelevantMemories` for memdir. |
| `restored-src/src/memdir/teamMemPrompts.ts` | 100 | 1 | line 22 `buildCombinedMemoryPrompt` | Inference: exports `buildCombinedMemoryPrompt` for memdir. |
| `restored-src/src/memdir/memoryScan.ts` | 94 | 3 | line 13 `MemoryHeader`; line 21 `MAX_MEMORY_FILES`; line 22 `FRONTMATTER_MAX_LINES` | Inference: exports `MemoryHeader`, `scanMemoryFiles`, `formatMemoryManifest` for memdir. |
| `restored-src/src/memdir/memoryAge.ts` | 53 | 4 | line 6 `memoryAgeDays`; line 15 `memoryAge`; line 33 `memoryFreshnessText` | Inference: exports `memoryAgeDays`, `memoryAge`, `memoryFreshnessText`, `memoryFreshnessNote` for memdir. |

### `migrations`

- Files: 11
- Lines: 603
- Important anchors: 14
- Public surface entries: 11
- Role: Inference: exports `migrateAutoUpdatesToSettings`, `migrateBypassPermissionsAcceptedToSettings`, `migrateEnableAllProjectMcpServersToSettings`, `migrateFennecToOpus` for `migrations`.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/migrations/migrateEnableAllProjectMcpServersToSettings.ts` | 118 | 1 | line 17 `migrateEnableAllProjectMcpServersToSettings` | Inference: startup or settings migration helper for migrations. |
| `restored-src/src/migrations/migrateSonnet45ToSonnet46.ts` | 67 | 1 | line 2 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 29 `migrateSonnet45ToSonnet46` | Inference: startup or settings migration helper for migrations. |
| `restored-src/src/migrations/migrateAutoUpdatesToSettings.ts` | 61 | 1 | line 13 `migrateAutoUpdatesToSettings` | Inference: startup or settings migration helper for migrations. |
| `restored-src/src/migrations/migrateLegacyOpusToCurrent.ts` | 57 | 1 | line 2 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 29 `migrateLegacyOpusToCurrent` | Inference: startup or settings migration helper for migrations. |
| `restored-src/src/migrations/resetAutoModeOptInForDefaultOffer.ts` | 51 | 1 | line 25 `resetAutoModeOptInForDefaultOffer` | Inference: startup or settings migration helper for migrations. |
| `restored-src/src/migrations/resetProToOpusDefault.ts` | 51 | 1 | line 7 `resetProToOpusDefault` | Inference: startup or settings migration helper for migrations. |
| `restored-src/src/migrations/migrateSonnet1mToSonnet45.ts` | 48 | 1 | line 25 `migrateSonnet1mToSonnet45` | Inference: startup or settings migration helper for migrations. |
| `restored-src/src/migrations/migrateFennecToOpus.ts` | 45 | 1 | line 18 `migrateFennecToOpus` | Inference: startup or settings migration helper for migrations. |
| `restored-src/src/migrations/migrateOpusToOpus1m.ts` | 43 | 1 | line 24 `migrateOpusToOpus1m` | Inference: startup or settings migration helper for migrations. |
| `restored-src/src/migrations/migrateBypassPermissionsAcceptedToSettings.ts` | 40 | 1 | line 14 `migrateBypassPermissionsAcceptedToSettings` | Inference: startup or settings migration helper for migrations. |
| `restored-src/src/migrations/migrateReplBridgeEnabledToRemoteControlAtStartup.ts` | 22 | 1 | line 10 `migrateReplBridgeEnabledToRemoteControlAtStartup`; line 15 `oldValue` | Inference: startup or settings migration helper for migrations. |

### `moreright`

- Files: 1
- Lines: 25
- Important anchors: 11
- Public surface entries: 1
- Role: Inference: exports `useMoreRight` for `moreright`.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/moreright/useMoreRight.tsx` | 25 | 1 | line 8 `M`; line 9 `useMoreRight`; line 11 `setMessages` | Inference: exports `useMoreRight` for moreright. |

### `native-ts/color-diff`

- Files: 1
- Lines: 999
- Important anchors: 12
- Public surface entries: 10
- Role: Inference: exports `Hunk`, `SyntaxTheme`, `NativeModule`, `ColorDiff` for `native-ts/color-diff`.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/native-ts/color-diff/index.ts` | 999 | 10 | line 33 `HLJSApi`; line 52 `Hunk`; line 60 `SyntaxTheme` | Inference: exports `Hunk`, `SyntaxTheme`, `NativeModule`, `ColorDiff` for native-ts/color-diff. |

### `native-ts/file-index`

- Files: 1
- Lines: 370
- Important anchors: 12
- Public surface entries: 6
- Role: Inference: exports `SearchResult`, `FileIndex`, `yieldToEventLoop`, `CHUNK_MS` for `native-ts/file-index`.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/native-ts/file-index/index.ts` | 370 | 6 | line 18 `SearchResult`; line 24 `SCORE_MATCH`; line 25 `BONUS_BOUNDARY` | Inference: exports `SearchResult`, `FileIndex`, `yieldToEventLoop`, `CHUNK_MS` for native-ts/file-index. |

### `native-ts/yoga-layout`

- Files: 2
- Lines: 2712
- Important anchors: 24
- Public surface entries: 57
- Role: Inference: exports `Align`, `Align`, `BoxSizing`, `BoxSizing` for `native-ts/yoga-layout`.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/native-ts/yoga-layout/index.ts` | 2578 | 25 | line 82 `Value`; line 87 `UNDEFINED_VALUE`; line 120 `Layout` | Inference: exports `Align`, `BoxSizing`, `Dimension`, `Direction` for native-ts/yoga-layout. |
| `restored-src/src/native-ts/yoga-layout/enums.ts` | 134 | 32 | line 18 `Align`; line 24 `BoxSizing`; line 30 `Dimension` | Inference: exports `Align`, `Align`, `BoxSizing`, `BoxSizing` for native-ts/yoga-layout. |

### `outputStyles`

- Files: 1
- Lines: 98
- Important anchors: 3
- Public surface entries: 2
- Role: Inference: extension, plugin, skill, or output-style system support.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/outputStyles/loadOutputStylesDir.ts` | 98 | 2 | line 26 `getOutputStyleDirStyles`; line 41 `name`; line 94 `clearOutputStyleCaches` | Inference: exports `getOutputStyleDirStyles`, `clearOutputStyleCaches` for outputStyles. |

### `plugins`

- Files: 1
- Lines: 159
- Important anchors: 9
- Public surface entries: 7
- Role: Inference: extension, plugin, skill, or output-style system support.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/plugins/builtinPlugins.ts` | 159 | 7 | line 21 `BUILTIN_PLUGINS`; line 23 `BUILTIN_MARKETPLACE_NAME`; line 28 `registerBuiltinPlugin` | Inference: extension system support for plugins. |

### `plugins/bundled`

- Files: 1
- Lines: 23
- Important anchors: 1
- Public surface entries: 1
- Role: Inference: extension, plugin, skill, or output-style system support.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/plugins/bundled/index.ts` | 23 | 1 | line 20 `initBuiltinPlugins` | Inference: extension system support for plugins/bundled. |

### `query`

- Files: 4
- Lines: 652
- Important anchors: 17
- Public surface entries: 8
- Role: Inference: exports `QueryConfig`, `buildQueryConfig`, `QueryDeps`, `productionDeps` for `query`.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/query/stopHooks.ts` | 473 | 0 | line 5 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 42 `extractMemoriesModule`; line 45 `jobClassifierModule` | Inference: tool implementation, tool UI, or tool registry support for query. |
| `restored-src/src/query/tokenBudget.ts` | 93 | 4 | line 3 `COMPLETION_THRESHOLD`; line 4 `DIMINISHING_THRESHOLD`; line 6 `BudgetTracker` | Inference: exports `BudgetTracker`, `createBudgetTracker`, `TokenBudgetDecision`, `checkTokenBudget` for query. |
| `restored-src/src/query/config.ts` | 46 | 2 | line 15 `QueryConfig`; line 29 `buildQueryConfig` | Inference: exports `QueryConfig`, `buildQueryConfig` for query. |
| `restored-src/src/query/deps.ts` | 40 | 2 | line 21 `QueryDeps`; line 30 `uuid`; line 33 `productionDeps` | Inference: exports `QueryDeps`, `productionDeps` for query. |

### `remote`

- Files: 4
- Lines: 1127
- Important anchors: 46
- Public surface entries: 14
- Role: Inference: remote bridge, remote session, and cross-process coordination support.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/remote/SessionsWebSocket.ts` | 404 | 2 | line 17 `RECONNECT_DELAY_MS`; line 18 `MAX_RECONNECT_ATTEMPTS`; line 19 `PING_INTERVAL_MS` | Inference: remote bridge or remote session support for remote. |
| `restored-src/src/remote/RemoteSessionManager.ts` | 343 | 5 | line 11 `RemoteMessageContent`; line 16 `SessionsWebSocketCallbacks`; line 22 `isSDKMessage` | Inference: remote bridge or remote session support for remote. |
| `restored-src/src/remote/sdkMessageAdapter.ts` | 302 | 5 | line 31 `convertAssistantMessage`; line 45 `convertStreamEvent`; line 55 `convertResultMessage` | Inference: remote bridge or remote session support for remote. |
| `restored-src/src/remote/remotePermissionBridge.ts` | 78 | 2 | line 12 `createSyntheticAssistantMessage`; line 53 `createToolStub`; line 57 `isEnabled` | Inference: tool implementation, tool UI, or tool registry support for remote. |

### `schemas`

- Files: 1
- Lines: 222
- Important anchors: 12
- Public surface entries: 10
- Role: Inference: exports `HookCommandSchema`, `HookMatcherSchema`, `HooksSchema`, `HookCommand` for `schemas`.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/schemas/hooks.ts` | 222 | 10 | line 19 `IfConditionSchema`; line 31 `buildHookSchemas`; line 176 `HookCommandSchema` | Inference: exports `HookCommandSchema`, `HookMatcherSchema`, `HooksSchema`, `HookCommand` for schemas. |

### `screens`

- Files: 3
- Lines: 5977
- Important anchors: 35
- Public surface entries: 5
- Role: Inference: terminal UI, Ink rendering, and React hook surfaces.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/screens/REPL.tsx` | 5005 | 3 | line 98 `useVoiceIntegration`; line 103 `VoiceKeybindingHandler`; line 107 `useFrustrationDetection` | Inference: Ink/React UI surface for screens. |
| `restored-src/src/screens/Doctor.tsx` | 574 | 1 | line 32 `Props`; line 37 `AgentInfo`; line 51 `VersionLockInfo` | Inference: Ink/React UI surface for screens. |
| `restored-src/src/screens/ResumeConversation.tsx` | 398 | 1 | line 36 `parsePrIdentifier`; line 47 `Props`; line 67 `ResumeConversation` | Inference: Ink/React UI surface for screens. |

### `server`

- Files: 3
- Lines: 358
- Important anchors: 21
- Public surface entries: 11
- Role: Inference: exports `DirectConnectError`, `createDirectConnectSession`, `DirectConnectConfig`, `DirectConnectCallbacks` for `server`.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/server/directConnectManager.ts` | 213 | 3 | line 13 `DirectConnectConfig`; line 20 `DirectConnectCallbacks`; line 21 `onMessage` | Inference: exports `DirectConnectConfig`, `DirectConnectCallbacks`, `DirectConnectSessionManager` for server. |
| `restored-src/src/server/createDirectConnectSession.ts` | 88 | 2 | line 11 `DirectConnectError`; line 12 `constructor`; line 26 `createDirectConnectSession` | Inference: exports `DirectConnectError`, `createDirectConnectSession` for server. |
| `restored-src/src/server/types.ts` | 57 | 6 | line 5 `connectResponseSchema`; line 13 `ServerConfig`; line 26 `SessionState` | Inference: exports `connectResponseSchema`, `ServerConfig`, `SessionState`, `SessionInfo` for server. |

### `services`

- Files: 16
- Lines: 4906
- Important anchors: 141
- Public surface entries: 87
- Role: Inference: service-layer clients, integrations, and runtime support.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/services/mockRateLimits.ts` | 882 | 21 | line 43 `MockHeaderKey`; line 60 `MockScenario`; line 100 `setMockHeader` | Inference: service-layer implementation for services. |
| `restored-src/src/services/voiceStreamSTT.ts` | 544 | 6 | line 29 `KEEPALIVE_MSG`; line 30 `CLOSE_STREAM_MSG`; line 44 `FINALIZE_TIMEOUTS_MS` | Inference: service-layer implementation for services. |
| `restored-src/src/services/voice.ts` | 525 | 8 | line 20 `AudioNapi`; line 21 `audioNapi`; line 72 `ArecordProbeResult` | Inference: service-layer implementation for services. |
| `restored-src/src/services/claudeAiLimits.ts` | 515 | 14 | line 27 `QuotaStatus`; line 29 `RateLimitType`; line 87 `getRateLimitDisplayName` | Inference: service-layer implementation for services. |
| `restored-src/src/services/tokenEstimation.ts` | 495 | 8 | line 32 `TOKEN_COUNT_THINKING_BUDGET`; line 33 `TOKEN_COUNT_MAX_TOKENS`; line 38 `hasThinkingBlocks` | Inference: service-layer implementation for services. |
| `restored-src/src/services/vcr.ts` | 406 | 2 | line 23 `shouldUseVCR`; line 39 `withFixture`; line 88 `withVCR` | Inference: service-layer implementation for services. |
| `restored-src/src/services/diagnosticTracking.ts` | 397 | 4 | line 10 `DiagnosticsTrackingError`; line 12 `MAX_DIAGNOSTICS_SUMMARY_CHARS`; line 14 `Diagnostic` | Inference: service-layer implementation for services. |
| `restored-src/src/services/rateLimitMessages.ts` | 344 | 7 | line 15 `FEEDBACK_CHANNEL_ANT`; line 21 `RATE_LIMIT_ERROR_PREFIXES`; line 32 `isRateLimitErrorMessage` | Inference: service-layer implementation for services. |
| `restored-src/src/services/preventSleep.ts` | 165 | 3 | line 21 `CAFFEINATE_TIMEOUT_SECONDS`; line 25 `RESTART_INTERVAL_MS`; line 27 `caffeinateProcess` | Inference: service-layer implementation for services. |
| `restored-src/src/services/notifier.ts` | 156 | 2 | line 8 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 12 `NotificationOptions`; line 18 `sendNotification` | Inference: service-layer implementation for services. |
| `restored-src/src/services/rateLimitMocking.ts` | 144 | 5 | line 19 `processRateLimitHeaders`; line 32 `shouldProcessRateLimits`; line 42 `checkMockRateLimitError` | Inference: service-layer implementation for services. |
| `restored-src/src/services/voiceKeyterms.ts` | 106 | 2 | line 13 `GLOBAL_KEYTERMS`; line 40 `splitIdentifier`; line 48 `fileNameWords` | Inference: service-layer implementation for services. |
| `restored-src/src/services/internalLogging.ts` | 90 | 2 | line 6 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 17 `getKubernetesNamespace`; line 35 `getContainerId` | Inference: tool implementation, tool UI, or tool registry support for services. |
| `restored-src/src/services/awaySummary.ts` | 74 | 1 | line 16 `RECENT_MESSAGE_WINDOW`; line 18 `buildAwaySummaryPrompt`; line 29 `generateAwaySummary` | Inference: tool implementation, tool UI, or tool registry support for services. |
| `restored-src/src/services/mcpServerApproval.tsx` | 40 | 1 | line 15 `handleMcpjsonServerApprovals`; line 24 `done` | Inference: Ink/React UI surface for services. |
| `restored-src/src/services/claudeAiLimitsHook.ts` | 23 | 1 | line 3 `ClaudeAILimits`; line 8 `useClaudeAiLimits`; line 11 `useEffect` | Inference: React component or UI helper for services. |

### `services/AgentSummary`

- Files: 1
- Lines: 179
- Important anchors: 12
- Public surface entries: 1
- Role: Inference: service-layer clients, integrations, and runtime support.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/services/AgentSummary/agentSummary.ts` | 179 | 1 | line 19 `CacheSafeParams`; line 26 `SUMMARY_INTERVAL_MS`; line 28 `buildSummaryPrompt` | Inference: tool implementation, tool UI, or tool registry support for services/AgentSummary. |

### `services/analytics`

- Files: 9
- Lines: 4040
- Important anchors: 85
- Public surface entries: 68
- Role: Inference: service-layer clients, integrations, and runtime support.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/services/analytics/growthbook.ts` | 1155 | 22 | line 32 `GrowthBookUserAttributes`; line 139 `onGrowthBookRefresh`; line 199 `hasGrowthBookEnvOverride` | Inference: service-layer implementation for services/analytics. |
| `restored-src/src/services/analytics/metadata.ts` | 973 | 18 | line 57 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 70 `sanitizeToolNameForAnalytics`; line 86 `isToolDetailsLoggingEnabled` | Inference: service-layer implementation for services/analytics. |
| `restored-src/src/services/analytics/firstPartyEventLoggingExporter.ts` | 806 | 1 | line 38 `BATCH_UUID`; line 41 `FILE_PREFIX`; line 44 `getStorageDir` | Inference: service-layer implementation for services/analytics. |
| `restored-src/src/services/analytics/firstPartyEventLogger.ts` | 449 | 10 | line 32 `EventSamplingConfig`; line 38 `EVENT_SAMPLING_CONFIG_NAME`; line 43 `getEventSamplingConfig` | Inference: service-layer implementation for services/analytics. |
| `restored-src/src/services/analytics/datadog.ts` | 307 | 3 | line 12 `DATADOG_LOGS_ENDPOINT`; line 14 `DATADOG_CLIENT_TOKEN`; line 15 `DEFAULT_FLUSH_INTERVAL_MS` | Inference: service-layer implementation for services/analytics. |
| `restored-src/src/services/analytics/index.ts` | 173 | 8 | line 19 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 33 `AnalyticsMetadata_I_VERIFIED_THIS_IS_PII_TAGGED`; line 45 `stripProtoFields` | Inference: service-layer implementation for services/analytics. |
| `restored-src/src/services/analytics/sink.ts` | 114 | 2 | line 18 `LogEventMetadata`; line 20 `DATADOG_GATE_NAME`; line 23 `isDatadogGateEnabled` | Inference: service-layer implementation for services/analytics. |
| `restored-src/src/services/analytics/config.ts` | 38 | 2 | line 19 `isAnalyticsDisabled`; line 36 `isFeedbackSurveyDisabled` | Inference: service-layer implementation for services/analytics. |
| `restored-src/src/services/analytics/sinkKillswitch.ts` | 25 | 2 | line 4 `SINK_KILLSWITCH_CONFIG_NAME`; line 6 `SinkName`; line 18 `isSinkKilled` | Inference: service-layer implementation for services/analytics. |

### `services/api`

- Files: 20
- Lines: 10477
- Important anchors: 182
- Public surface entries: 152
- Role: Inference: service-layer clients, integrations, and runtime support.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/services/api/claude.ts` | 3419 | 21 | line 272 `getExtraBodyParams`; line 333 `getPromptCachingEnabled`; line 358 `getCacheControl` | Inference: tool implementation, tool UI, or tool registry support for services/api. |
| `restored-src/src/services/api/errors.ts` | 1207 | 32 | line 54 `API_ERROR_MESSAGE_PREFIX`; line 56 `startsWithApiErrorPrefix`; line 62 `PROMPT_TOO_LONG_ERROR_MESSAGE` | Inference: API client or API data helper for services/api. |
| `restored-src/src/services/api/withRetry.ts` | 822 | 8 | line 50 `abortError`; line 52 `DEFAULT_MAX_RETRIES`; line 53 `FLOOR_OUTPUT_TOKENS` | Inference: API client or API data helper for services/api. |
| `restored-src/src/services/api/logging.ts` | 788 | 6 | line 42 `NonNullableUsage`; line 43 `EMPTY_USAGE`; line 46 `GlobalCacheStrategy` | Inference: tool implementation, tool UI, or tool registry support for services/api. |
| `restored-src/src/services/api/filesApi.ts` | 748 | 13 | line 52 `File`; line 60 `FilesApiConfig`; line 72 `DownloadResult` | Inference: API client or API data helper for services/api. |
| `restored-src/src/services/api/promptCacheBreakDetection.ts` | 727 | 8 | line 19 `getCacheBreakDiffPath`; line 28 `PreviousState`; line 71 `PendingChanges` | Inference: API client or API data helper for services/api. |
| `restored-src/src/services/api/sessionIngress.ts` | 514 | 6 | line 15 `SessionIngressError`; line 23 `lastUuidMap`; line 25 `MAX_RETRIES` | Inference: API client or API data helper for services/api. |
| `restored-src/src/services/api/client.ts` | 389 | 2 | line 73 `createStderrLogger`; line 75 `error`; line 79 `warn` | Inference: API client or API data helper for services/api. |
| `restored-src/src/services/api/grove.ts` | 357 | 10 | line 23 `GROVE_CACHE_EXPIRATION_MS`; line 25 `AccountSettings`; line 30 `GroveConfig` | Inference: API client or API data helper for services/api. |
| `restored-src/src/services/api/referral.ts` | 281 | 9 | line 21 `CACHE_EXPIRATION_MS`; line 24 `fetchInProgress`; line 26 `fetchReferralEligibility` | Inference: API client or API data helper for services/api. |
| `restored-src/src/services/api/errorUtils.ts` | 260 | 5 | line 5 `SSL_ERROR_CODES`; line 31 `ConnectionErrorDetails`; line 42 `extractConnectionErrorDetails` | Inference: API client or API data helper for services/api. |
| `restored-src/src/services/api/dumpPrompts.ts` | 226 | 7 | line 9 `hashString`; line 14 `MAX_CACHED_REQUESTS`; line 15 `cachedApiRequests` | Inference: API client or API data helper for services/api. |
| `restored-src/src/services/api/metricsOptOut.ts` | 159 | 2 | line 12 `MetricsEnabledResponse`; line 16 `MetricsStatus`; line 22 `CACHE_TTL_MS` | Inference: API client or API data helper for services/api. |
| `restored-src/src/services/api/bootstrap.ts` | 141 | 1 | line 19 `bootstrapResponseSchema`; line 40 `BootstrapResponse`; line 42 `fetchBootstrapAPI` | Inference: API client or API data helper for services/api. |
| `restored-src/src/services/api/overageCreditGrant.ts` | 137 | 6 | line 9 `OverageCreditGrantInfo`; line 17 `CachedGrantEntry`; line 22 `CACHE_TTL_MS` | Inference: API client or API data helper for services/api. |
| `restored-src/src/services/api/adminRequests.ts` | 119 | 8 | line 5 `AdminRequestType`; line 7 `AdminRequestStatus`; line 9 `AdminRequestSeatUpgradeDetails` | Inference: API client or API data helper for services/api. |
| `restored-src/src/services/api/usage.ts` | 63 | 4 | line 12 `RateLimit`; line 17 `ExtraUsage`; line 24 `Utilization` | Inference: API client or API data helper for services/api. |
| `restored-src/src/services/api/firstTokenDate.ts` | 60 | 1 | line 12 `fetchAndStoreClaudeCodeFirstTokenDate` | Inference: API client or API data helper for services/api. |
| `restored-src/src/services/api/ultrareviewQuota.ts` | 38 | 2 | line 7 `UltrareviewQuotaResponse`; line 19 `fetchUltrareviewQuota` | Inference: API client or API data helper for services/api. |
| `restored-src/src/services/api/emptyUsage.ts` | 22 | 1 | line 8 `EMPTY_USAGE` | Inference: API client or API data helper for services/api. |

### `services/autoDream`

- Files: 4
- Lines: 550
- Important anchors: 21
- Public surface entries: 9
- Role: Inference: service-layer clients, integrations, and runtime support.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/services/autoDream/autoDream.ts` | 324 | 2 | line 56 `SESSION_SCAN_INTERVAL_MS`; line 58 `AutoDreamConfig`; line 63 `DEFAULTS` | Inference: tool implementation, tool UI, or tool registry support for services/autoDream. |
| `restored-src/src/services/autoDream/consolidationLock.ts` | 140 | 5 | line 16 `LOCK_FILE`; line 19 `HOLDER_STALE_MS`; line 21 `lockPath` | Inference: service-layer implementation for services/autoDream. |
| `restored-src/src/services/autoDream/consolidationPrompt.ts` | 65 | 1 | line 10 `buildConsolidationPrompt` | Inference: service-layer implementation for services/autoDream. |
| `restored-src/src/services/autoDream/config.ts` | 21 | 1 | line 13 `isAutoDreamEnabled` | Inference: service-layer implementation for services/autoDream. |

### `services/compact`

- Files: 11
- Lines: 3960
- Important anchors: 76
- Public surface entries: 72
- Role: Inference: service-layer clients, integrations, and runtime support.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/services/compact/compact.ts` | 1705 | 25 | line 122 `POST_COMPACT_MAX_FILES_TO_RESTORE`; line 123 `POST_COMPACT_TOKEN_BUDGET`; line 124 `POST_COMPACT_MAX_TOKENS_PER_FILE` | Inference: tool implementation, tool UI, or tool registry support for services/compact. |
| `restored-src/src/services/compact/sessionMemoryCompact.ts` | 630 | 10 | line 47 `SessionMemoryCompactConfig`; line 57 `DEFAULT_SM_COMPACT_CONFIG`; line 64 `smCompactConfig` | Inference: service-layer implementation for services/compact. |
| `restored-src/src/services/compact/microCompact.ts` | 530 | 11 | line 36 `TIME_BASED_MC_CLEARED_MESSAGE`; line 38 `IMAGE_MAX_TOKEN_SIZE`; line 88 `consumePendingCacheEdits` | Inference: tool implementation, tool UI, or tool registry support for services/compact. |
| `restored-src/src/services/compact/prompt.ts` | 374 | 4 | line 6 `proactiveModule`; line 19 `NO_TOOLS_PREAMBLE`; line 31 `DETAILED_ANALYSIS_INSTRUCTION_BASE` | Inference: service-layer implementation for services/compact. |
| `restored-src/src/services/compact/autoCompact.ts` | 351 | 11 | line 30 `MAX_OUTPUT_TOKENS_FOR_SUMMARY`; line 33 `getEffectiveContextWindowSize`; line 51 `AutoCompactTrackingState` | Inference: tool implementation, tool UI, or tool registry support for services/compact. |
| `restored-src/src/services/compact/apiMicrocompact.ts` | 153 | 3 | line 16 `DEFAULT_MAX_INPUT_TOKENS`; line 17 `DEFAULT_TARGET_INPUT_TOKENS`; line 19 `TOOLS_CLEARABLE_RESULTS` | Inference: tool implementation, tool UI, or tool registry support for services/compact. |
| `restored-src/src/services/compact/postCompactCleanup.ts` | 77 | 1 | line 31 `runPostCompactCleanup` | Inference: tool implementation, tool UI, or tool registry support for services/compact. |
| `restored-src/src/services/compact/grouping.ts` | 63 | 1 | line 22 `groupMessagesByApiRound` | Inference: service-layer implementation for services/compact. |
| `restored-src/src/services/compact/timeBasedMCConfig.ts` | 43 | 2 | line 18 `TimeBasedMCConfig`; line 30 `TIME_BASED_MC_CONFIG_DEFAULTS`; line 36 `getTimeBasedMCConfig` | Inference: service-layer implementation for services/compact. |
| `restored-src/src/services/compact/compactWarningState.ts` | 18 | 3 | line 8 `compactWarningStore`; line 11 `suppressCompactWarning`; line 16 `clearCompactWarningSuppression` | Inference: service-layer implementation for services/compact. |
| `restored-src/src/services/compact/compactWarningHook.ts` | 16 | 1 | line 11 `useCompactWarningSuppression` | Inference: React component or UI helper for services/compact. |

### `services/extractMemories`

- Files: 2
- Lines: 769
- Important anchors: 15
- Public surface entries: 6
- Role: Inference: service-layer clients, integrations, and runtime support.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/services/extractMemories/extractMemories.ts` | 615 | 4 | line 65 `teamMemPaths`; line 78 `isModelVisibleMessage`; line 82 `countModelVisibleMessagesSince` | Inference: tool implementation, tool UI, or tool registry support for services/extractMemories. |
| `restored-src/src/services/extractMemories/prompts.ts` | 154 | 2 | line 29 `opener`; line 50 `buildExtractAutoOnlyPrompt`; line 101 `buildExtractCombinedPrompt` | Inference: tool implementation, tool UI, or tool registry support for services/extractMemories. |

### `services/lsp`

- Files: 7
- Lines: 2460
- Important anchors: 65
- Public surface entries: 25
- Role: Inference: service-layer clients, integrations, and runtime support.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/services/lsp/LSPServerInstance.ts` | 511 | 2 | line 17 `LSP_ERROR_CONTENT_MODIFIED`; line 22 `MAX_RETRIES_FOR_TRANSIENT_ERRORS`; line 28 `RETRY_BASE_DELAY_MS` | Inference: service-layer implementation for services/lsp. |
| `restored-src/src/services/lsp/LSPClient.ts` | 447 | 2 | line 4 `MessageConnection`; line 21 `LSPClient`; line 32 `initialize` | Inference: service-layer implementation for services/lsp. |
| `restored-src/src/services/lsp/LSPServerManager.ts` | 420 | 2 | line 9 `LSPServerInstance`; line 16 `LSPServerManager`; line 18 `initialize` | Inference: service-layer implementation for services/lsp. |
| `restored-src/src/services/lsp/LSPDiagnosticRegistry.ts` | 386 | 7 | line 12 `PendingLSPDiagnostic`; line 42 `MAX_DIAGNOSTICS_PER_FILE`; line 43 `MAX_TOTAL_DIAGNOSTICS` | Inference: service-layer implementation for services/lsp. |
| `restored-src/src/services/lsp/passiveFeedback.ts` | 328 | 3 | line 18 `mapLSPSeverity`; line 43 `formatDiagnosticsForAttachment`; line 105 `HandlerRegistrationResult` | Inference: service-layer implementation for services/lsp. |
| `restored-src/src/services/lsp/manager.ts` | 289 | 8 | line 7 `LSPServerManager`; line 14 `InitializationState`; line 25 `initializationState` | Inference: service-layer implementation for services/lsp. |
| `restored-src/src/services/lsp/config.ts` | 79 | 1 | line 15 `getAllLspServers` | Inference: service-layer implementation for services/lsp. |

### `services/MagicDocs`

- Files: 2
- Lines: 381
- Important anchors: 16
- Public surface entries: 5
- Role: Inference: service-layer clients, integrations, and runtime support.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/services/MagicDocs/magicDocs.ts` | 254 | 4 | line 15 `Output`; line 33 `MAGIC_DOC_HEADER_PATTERN`; line 35 `ITALICS_PATTERN` | Inference: tool implementation, tool UI, or tool registry support for services/MagicDocs. |
| `restored-src/src/services/MagicDocs/prompts.ts` | 127 | 1 | line 8 `getUpdatePromptTemplate`; line 66 `loadMagicDocsPrompt`; line 81 `substituteVariables` | Inference: service-layer implementation for services/MagicDocs. |

### `services/mcp`

- Files: 23
- Lines: 12310
- Important anchors: 201
- Public surface entries: 200
- Role: Inference: service-layer clients, integrations, and runtime support.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/services/mcp/client.ts` | 3348 | 28 | line 152 `McpAuthError`; line 177 `McpToolCallError_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 193 `isMcpSessionExpiredError` | Inference: tool implementation, tool UI, or tool registry support for services/mcp. |
| `restored-src/src/services/mcp/auth.ts` | 2465 | 13 | line 157 `normalizeOAuthErrorBody`; line 313 `AuthenticationCancelledError`; line 325 `getServerKey` | Inference: MCP client/server integration support for services/mcp. |
| `restored-src/src/services/mcp/config.ts` | 1578 | 20 | line 62 `getEnterpriseMcpFilePath`; line 182 `unwrapCcrProxyUrl`; line 202 `getMcpServerSignature` | Inference: MCP client/server integration support for services/mcp. |
| `restored-src/src/services/mcp/useManageMCPConnections.ts` | 1141 | 1 | line 22 `fetchMcpSkillsForClient`; line 27 `clearSkillIndexCache`; line 41 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` | Inference: React component or UI helper for services/mcp. |
| `restored-src/src/services/mcp/utils.ts` | 575 | 22 | line 39 `filterToolsByServer`; line 52 `commandBelongsToServer`; line 70 `filterCommandsByServer` | Inference: tool implementation, tool UI, or tool registry support for services/mcp. |
| `restored-src/src/services/mcp/xaa.ts` | 511 | 12 | line 77 `XaaTokenExchangeError`; line 126 `ProtectedResourceMetadata`; line 135 `discoverProtectedResource` | Inference: MCP client/server integration support for services/mcp. |
| `restored-src/src/services/mcp/xaaIdpLogin.ts` | 487 | 13 | line 32 `isXaaEnabled`; line 36 `XaaIdpSettings`; line 47 `getXaaIdpSettings` | Inference: MCP client/server integration support for services/mcp. |
| `restored-src/src/services/mcp/channelNotification.ts` | 316 | 10 | line 32 `ChannelAllowlistEntry`; line 37 `ChannelMessageNotificationSchema`; line 62 `CHANNEL_PERMISSION_METHOD` | Inference: MCP client/server integration support for services/mcp. |
| `restored-src/src/services/mcp/elicitationHandler.ts` | 313 | 5 | line 4 `ElicitRequestParams`; line 6 `ElicitResult`; line 17 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` | Inference: MCP client/server integration support for services/mcp. |
| `restored-src/src/services/mcp/types.ts` | 258 | 35 | line 21 `ConfigScope`; line 26 `Transport`; line 137 `McpStdioServerConfig` | Inference: MCP client/server integration support for services/mcp. |
| `restored-src/src/services/mcp/channelPermissions.ts` | 240 | 8 | line 36 `isChannelPermissionRelayEnabled`; line 40 `ChannelPermissionResponse`; line 46 `ChannelPermissionCallbacks` | Inference: MCP client/server integration support for services/mcp. |
| `restored-src/src/services/mcp/claudeai.ts` | 164 | 4 | line 5 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 16 `ClaudeAIMcpServer`; line 24 `ClaudeAIMcpServersResponse` | Inference: MCP client/server integration support for services/mcp. |
| `restored-src/src/services/mcp/headersHelper.ts` | 138 | 2 | line 20 `isMcpServerFromProjectOrLocalSettings`; line 32 `getMcpHeadersFromHelper`; line 125 `getMcpServerHeaders` | Inference: MCP client/server integration support for services/mcp. |
| `restored-src/src/services/mcp/SdkControlTransport.ts` | 136 | 3 | line 45 `SendMcpMessageCallback`; line 60 `SdkControlClientTransport`; line 72 `start` | Inference: MCP client/server integration support for services/mcp. |
| `restored-src/src/services/mcp/vscodeSdkMcp.ts` | 112 | 3 | line 13 `AutoModeEnabledState`; line 14 `readAutoModeEnabledState`; line 22 `LogEventNotificationSchema` | Inference: MCP client/server integration support for services/mcp. |
| `restored-src/src/services/mcp/mcpStringUtils.ts` | 106 | 6 | line 19 `mcpInfoFromString`; line 39 `getMcpPrefix`; line 50 `buildMcpToolName` | Inference: MCP client/server integration support for services/mcp. |
| `restored-src/src/services/mcp/oauthPort.ts` | 78 | 2 | line 9 `REDIRECT_PORT_RANGE`; line 13 `REDIRECT_PORT_FALLBACK`; line 21 `buildRedirectUri` | Inference: MCP client/server integration support for services/mcp. |
| `restored-src/src/services/mcp/channelAllowlist.ts` | 76 | 4 | line 23 `ChannelAllowlistEntry`; line 28 `ChannelAllowlistSchema`; line 37 `getChannelAllowlist` | Inference: MCP client/server integration support for services/mcp. |
| `restored-src/src/services/mcp/MCPConnectionManager.tsx` | 72 | 3 | line 7 `MCPConnectionContextValue`; line 8 `reconnectMcpServer`; line 14 `toggleMcpServer` | Inference: React component or UI helper for services/mcp. |
| `restored-src/src/services/mcp/officialRegistry.ts` | 72 | 3 | line 5 `RegistryServer`; line 11 `RegistryResponse`; line 17 `officialUrls` | Inference: MCP client/server integration support for services/mcp. |
| `restored-src/src/services/mcp/InProcessTransport.ts` | 63 | 1 | line 11 `InProcessTransport`; line 20 `_setPeer`; line 24 `start` | Inference: MCP client/server integration support for services/mcp. |
| `restored-src/src/services/mcp/envExpansion.ts` | 38 | 1 | line 10 `expandEnvVarsInString` | Inference: MCP client/server integration support for services/mcp. |
| `restored-src/src/services/mcp/normalization.ts` | 23 | 1 | line 7 `CLAUDEAI_SERVER_PREFIX`; line 17 `normalizeNameForMCP` | Inference: MCP client/server integration support for services/mcp. |

### `services/oauth`

- Files: 5
- Lines: 1051
- Important anchors: 35
- Public surface entries: 19
- Role: Inference: service-layer clients, integrations, and runtime support.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/services/oauth/client.ts` | 566 | 12 | line 38 `shouldUseClaudeAIAuth`; line 42 `parseScopes`; line 46 `buildAuthUrl` | Inference: service-layer implementation for services/oauth. |
| `restored-src/src/services/oauth/auth-code-listener.ts` | 211 | 1 | line 18 `AuthCodeListener`; line 27 `constructor`; line 37 `start` | Inference: service-layer implementation for services/oauth. |
| `restored-src/src/services/oauth/index.ts` | 198 | 1 | line 21 `OAuthService`; line 28 `constructor`; line 33 `authURLHandler` | Inference: service-layer implementation for services/oauth. |
| `restored-src/src/services/oauth/getOauthProfile.ts` | 53 | 2 | line 7 `getOauthProfileFromApiKey`; line 37 `getOauthProfileFromOauthToken` | Inference: service-layer implementation for services/oauth. |
| `restored-src/src/services/oauth/crypto.ts` | 23 | 3 | line 3 `base64URLEncode`; line 11 `generateCodeVerifier`; line 15 `generateCodeChallenge` | Inference: service-layer implementation for services/oauth. |

### `services/plugins`

- Files: 3
- Lines: 1616
- Important anchors: 28
- Public surface entries: 26
- Role: Inference: service-layer clients, integrations, and runtime support.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/services/plugins/pluginOperations.ts` | 1088 | 17 | line 72 `VALID_INSTALLABLE_SCOPES`; line 75 `InstallableScope`; line 78 `VALID_UPDATE_SCOPES` | Inference: service-layer implementation for services/plugins. |
| `restored-src/src/services/plugins/pluginCliCommands.ts` | 344 | 8 | line 22 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 23 `AnalyticsMetadata_I_VERIFIED_THIS_IS_PII_TAGGED`; line 30 `InstallableScope` | Inference: service-layer implementation for services/plugins. |
| `restored-src/src/services/plugins/PluginInstallationManager.ts` | 184 | 1 | line 25 `SetAppState`; line 30 `updateMarketplaceStatus`; line 60 `performBackgroundPluginInstallations` | Inference: service-layer implementation for services/plugins. |

### `services/policyLimits`

- Files: 2
- Lines: 690
- Important anchors: 15
- Public surface entries: 13
- Role: Inference: service-layer clients, integrations, and runtime support.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/services/policyLimits/index.ts` | 663 | 10 | line 50 `isNodeError`; line 55 `CACHE_FILENAME`; line 79 `_resetPolicyLimitsForTesting` | Inference: service-layer implementation for services/policyLimits. |
| `restored-src/src/services/policyLimits/types.ts` | 27 | 3 | line 8 `PolicyLimitsResponseSchema`; line 14 `PolicyLimitsResponse`; line 21 `PolicyLimitsFetchResult` | Inference: service-layer implementation for services/policyLimits. |

### `services/PromptSuggestion`

- Files: 2
- Lines: 1514
- Important anchors: 24
- Public surface entries: 19
- Role: Inference: service-layer clients, integrations, and runtime support.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/services/PromptSuggestion/speculation.ts` | 991 | 7 | line 58 `MAX_SPECULATION_TURNS`; line 59 `MAX_SPECULATION_MESSAGES`; line 61 `WRITE_TOOLS` | Inference: tool implementation, tool UI, or tool registry support for services/PromptSuggestion. |
| `restored-src/src/services/PromptSuggestion/promptSuggestion.ts` | 523 | 12 | line 31 `PromptVariant`; line 33 `getPromptVariant`; line 37 `shouldEnablePromptSuggestion` | Inference: service-layer implementation for services/PromptSuggestion. |

### `services/remoteManagedSettings`

- Files: 5
- Lines: 950
- Important anchors: 29
- Public surface entries: 22
- Role: Inference: service-layer clients, integrations, and runtime support.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/services/remoteManagedSettings/index.ts` | 638 | 9 | line 52 `SETTINGS_TIMEOUT_MS`; line 53 `DEFAULT_MAX_RETRIES`; line 54 `POLLING_INTERVAL_MS` | Inference: service-layer implementation for services/remoteManagedSettings. |
| `restored-src/src/services/remoteManagedSettings/syncCache.ts` | 112 | 2 | line 27 `resetSyncCache`; line 49 `isRemoteManagedSettingsEligible` | Inference: service-layer implementation for services/remoteManagedSettings. |
| `restored-src/src/services/remoteManagedSettings/syncCacheState.ts` | 96 | 5 | line 32 `SETTINGS_FILENAME`; line 34 `sessionCache`; line 37 `setSessionCache` | Inference: service-layer implementation for services/remoteManagedSettings. |
| `restored-src/src/services/remoteManagedSettings/securityCheck.tsx` | 73 | 3 | line 12 `SecurityCheckResult`; line 22 `checkManagedSettingsSecurity`; line 43 `void` | Inference: Ink/React UI surface for services/remoteManagedSettings. |
| `restored-src/src/services/remoteManagedSettings/types.ts` | 31 | 3 | line 10 `RemoteManagedSettingsResponseSchema`; line 18 `RemoteManagedSettingsResponse`; line 25 `RemoteManagedSettingsFetchResult` | Inference: service-layer implementation for services/remoteManagedSettings. |

### `services/SessionMemory`

- Files: 3
- Lines: 1026
- Important anchors: 36
- Public surface entries: 29
- Role: Inference: service-layer clients, integrations, and runtime support.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/services/SessionMemory/sessionMemory.ts` | 495 | 6 | line 80 `isSessionMemoryGateEnabled`; line 88 `getSessionMemoryRemoteConfig`; line 104 `resetLastMemoryMessageUuid` | Inference: tool implementation, tool UI, or tool registry support for services/SessionMemory. |
| `restored-src/src/services/SessionMemory/prompts.ts` | 324 | 6 | line 8 `MAX_SECTION_LENGTH`; line 9 `MAX_TOTAL_SESSION_MEMORY_TOKENS`; line 11 `DEFAULT_SESSION_MEMORY_TEMPLATE` | Inference: service-layer implementation for services/SessionMemory. |
| `restored-src/src/services/SessionMemory/sessionMemoryUtils.ts` | 207 | 17 | line 18 `SessionMemoryConfig`; line 32 `DEFAULT_SESSION_MEMORY_CONFIG`; line 58 `getLastSummarizedMessageId` | Inference: service-layer implementation for services/SessionMemory. |

### `services/settingsSync`

- Files: 2
- Lines: 648
- Important anchors: 20
- Public surface entries: 10
- Role: Inference: service-layer clients, integrations, and runtime support.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/services/settingsSync/index.ts` | 581 | 4 | line 51 `SETTINGS_SYNC_TIMEOUT_MS`; line 52 `DEFAULT_MAX_RETRIES`; line 53 `MAX_FILE_SIZE_BYTES` | Inference: service-layer implementation for services/settingsSync. |
| `restored-src/src/services/settingsSync/types.ts` | 67 | 6 | line 16 `UserSyncContentSchema`; line 25 `UserSyncDataSchema`; line 35 `UserSyncData` | Inference: service-layer implementation for services/settingsSync. |

### `services/teamMemorySync`

- Files: 5
- Lines: 2167
- Important anchors: 45
- Public surface entries: 28
- Role: Inference: service-layer clients, integrations, and runtime support.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/services/teamMemorySync/index.ts` | 1256 | 8 | line 71 `TEAM_MEMORY_SYNC_TIMEOUT_MS`; line 75 `MAX_FILE_SIZE_BYTES`; line 89 `MAX_PUT_BODY_BYTES` | Inference: service-layer implementation for services/teamMemorySync. |
| `restored-src/src/services/teamMemorySync/watcher.ts` | 387 | 6 | line 35 `DEBOUNCE_MS`; line 38 `watcher`; line 39 `debounceTimer` | Inference: service-layer implementation for services/teamMemorySync. |
| `restored-src/src/services/teamMemorySync/secretScanner.ts` | 324 | 4 | line 23 `SecretRule`; line 32 `SecretMatch`; line 46 `ANT_KEY_PFX` | Inference: service-layer implementation for services/teamMemorySync. |
| `restored-src/src/services/teamMemorySync/types.ts` | 156 | 9 | line 16 `TeamMemoryContentSchema`; line 29 `TeamMemoryDataSchema`; line 47 `TeamMemoryTooManyEntriesSchema` | Inference: service-layer implementation for services/teamMemorySync. |
| `restored-src/src/services/teamMemorySync/teamMemSecretGuard.ts` | 44 | 1 | line 15 `checkTeamMemSecrets` | Inference: service-layer implementation for services/teamMemorySync. |

### `services/tips`

- Files: 3
- Lines: 761
- Important anchors: 18
- Public surface entries: 6
- Role: Inference: service-layer clients, integrations, and runtime support.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/services/tips/tipRegistry.ts` | 686 | 1 | line 60 `isOfficialMarketplaceInstalled`; line 69 `isMarketplacePluginRelevant`; line 95 `externalTips` | Inference: tool implementation, tool UI, or tool registry support for services/tips. |
| `restored-src/src/services/tips/tipScheduler.ts` | 58 | 3 | line 3 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 10 `selectTipWithLongestTimeSinceShown`; line 32 `getTipToShowOnSpinner` | Inference: service-layer implementation for services/tips. |
| `restored-src/src/services/tips/tipHistory.ts` | 17 | 2 | line 3 `recordTipShown`; line 12 `getSessionsSinceLastShown` | Inference: service-layer implementation for services/tips. |

### `services/tools`

- Files: 4
- Lines: 3113
- Important anchors: 34
- Public surface entries: 9
- Role: Inference: service-layer clients, integrations, and runtime support.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/services/tools/toolExecution.ts` | 1745 | 5 | line 134 `HOOK_TIMING_DISPLAY_THRESHOLD_MS`; line 137 `SLOW_PHASE_LOG_THRESHOLD_MS`; line 150 `classifyToolError` | Inference: tool implementation, tool UI, or tool registry support for services/tools. |
| `restored-src/src/services/tools/toolHooks.ts` | 650 | 2 | line 2 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 27 `PermissionDecisionReason`; line 28 `PermissionResult` | Inference: tool implementation, tool UI, or tool registry support for services/tools. |
| `restored-src/src/services/tools/StreamingToolExecutor.ts` | 530 | 1 | line 14 `MessageUpdate`; line 19 `ToolStatus`; line 21 `TrackedTool` | Inference: tool implementation, tool UI, or tool registry support for services/tools. |
| `restored-src/src/services/tools/toolOrchestration.ts` | 188 | 1 | line 8 `getMaxToolUseConcurrency`; line 14 `MessageUpdate`; line 84 `Batch` | Inference: tool implementation, tool UI, or tool registry support for services/tools. |

### `services/toolUseSummary`

- Files: 1
- Lines: 112
- Important anchors: 5
- Public surface entries: 2
- Role: Inference: service-layer clients, integrations, and runtime support.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/services/toolUseSummary/toolUseSummaryGenerator.ts` | 112 | 2 | line 15 `TOOL_USE_SUMMARY_SYSTEM_PROMPT`; line 26 `ToolInfo`; line 32 `GenerateToolUseSummaryParams` | Inference: service-layer implementation for services/toolUseSummary. |

### `skills`

- Files: 3
- Lines: 1350
- Important anchors: 28
- Public surface entries: 25
- Role: Inference: extension, plugin, skill, or output-style system support.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/skills/loadSkillsDir.ts` | 1086 | 17 | line 67 `LoadedFrom`; line 78 `getSkillsPath`; line 100 `estimateSkillFrontmatterTokens` | Inference: extension system support for skills. |
| `restored-src/src/skills/bundledSkills.ts` | 220 | 5 | line 15 `BundledSkillDefinition`; line 44 `bundledSkills`; line 53 `registerBundledSkill` | Inference: tool implementation, tool UI, or tool registry support for skills. |
| `restored-src/src/skills/mcpSkillBuilders.ts` | 44 | 3 | line 26 `MCPSkillBuilders`; line 31 `builders`; line 33 `registerMCPSkillBuilders` | Inference: extension system support for skills. |

### `skills/bundled`

- Files: 17
- Lines: 2716
- Important anchors: 85
- Public surface entries: 19
- Role: Inference: extension, plugin, skill, or output-style system support.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/skills/bundled/updateConfig.ts` | 475 | 0 | line 10 `generateSettingsSchema`; line 15 `SETTINGS_EXAMPLES_DOCS` | Inference: extension system support for skills/bundled. |
| `restored-src/src/skills/bundled/scheduleRemoteAgents.ts` | 447 | 1 | line 18 `EnvironmentResource`; line 24 `BASE58`; line 35 `taggedIdToUUID` | Inference: tool implementation, tool UI, or tool registry support for skills/bundled. |
| `restored-src/src/skills/bundled/keybindings.ts` | 339 | 1 | line 20 `generateContextsTable`; line 33 `generateActionsTable`; line 61 `inferContextFromAction` | Inference: extension system support for skills/bundled. |
| `restored-src/src/skills/bundled/loremIpsum.ts` | 282 | 1 | line 5 `ONE_TOKEN_WORDS`; line 202 `generateLoremIpsum`; line 234 `registerLoremIpsumSkill` | Inference: extension system support for skills/bundled. |
| `restored-src/src/skills/bundled/skillify.ts` | 197 | 1 | line 6 `extractUserMessages`; line 22 `SKILLIFY_PROMPT`; line 158 `registerSkillifySkill` | Inference: extension system support for skills/bundled. |
| `restored-src/src/skills/bundled/claudeApi.ts` | 196 | 1 | line 7 `SkillContent`; line 9 `DetectedLanguage`; line 19 `LANGUAGE_INDICATORS` | Inference: extension system support for skills/bundled. |
| `restored-src/src/skills/bundled/batch.ts` | 124 | 1 | line 9 `MIN_AGENTS`; line 10 `MAX_AGENTS`; line 12 `WORKER_INSTRUCTIONS` | Inference: tool implementation, tool UI, or tool registry support for skills/bundled. |
| `restored-src/src/skills/bundled/debug.ts` | 103 | 1 | line 9 `DEFAULT_DEBUG_LINES_READ`; line 10 `TAIL_READ_BYTES`; line 12 `registerDebugSkill` | Inference: tool implementation, tool UI, or tool registry support for skills/bundled. |
| `restored-src/src/skills/bundled/loop.ts` | 92 | 1 | line 9 `DEFAULT_INTERVAL`; line 11 `USAGE_MESSAGE`; line 25 `buildPrompt` | Inference: tool implementation, tool UI, or tool registry support for skills/bundled. |
| `restored-src/src/skills/bundled/remember.ts` | 82 | 1 | line 4 `registerRememberSkill`; line 71 `isEnabled`; line 72 `getPromptForCommand` | Inference: extension system support for skills/bundled. |
| `restored-src/src/skills/bundled/index.ts` | 79 | 1 | line 24 `initBundledSkills` | Inference: extension system support for skills/bundled. |
| `restored-src/src/skills/bundled/stuck.ts` | 79 | 1 | line 6 `STUCK_PROMPT`; line 61 `registerStuckSkill`; line 71 `getPromptForCommand` | Inference: extension system support for skills/bundled. |
| `restored-src/src/skills/bundled/claudeApiContent.ts` | 75 | 3 | line 36 `SKILL_MODEL_VARS`; line 47 `SKILL_PROMPT`; line 49 `SKILL_FILES` | Inference: extension system support for skills/bundled. |
| `restored-src/src/skills/bundled/simplify.ts` | 69 | 1 | line 4 `SIMPLIFY_PROMPT`; line 55 `registerSimplifySkill`; line 61 `getPromptForCommand` | Inference: tool implementation, tool UI, or tool registry support for skills/bundled. |
| `restored-src/src/skills/bundled/claudeInChrome.ts` | 34 | 1 | line 6 `CLAUDE_IN_CHROME_MCP_TOOLS`; line 10 `SKILL_ACTIVATION_MESSAGE`; line 16 `registerClaudeInChromeSkill` | Inference: extension system support for skills/bundled. |
| `restored-src/src/skills/bundled/verify.ts` | 30 | 1 | line 7 `DESCRIPTION`; line 12 `registerVerifySkill`; line 22 `getPromptForCommand` | Inference: extension system support for skills/bundled. |
| `restored-src/src/skills/bundled/verifyContent.ts` | 13 | 2 | line 8 `SKILL_MD`; line 10 `SKILL_FILES` | Inference: extension system support for skills/bundled. |

### `startup`

- Files: 79
- Lines: 5028
- Important anchors: 199
- Public surface entries: 102
- Role: Inference: exports `processPendingAgentMemorySnapshotUpdate`, `registerAntMiscCommands`, `registerAntVersionCommands`, `launchAssistantViewerSession` for `startup`.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/startup/resumeSourceLoading.ts` | 217 | 1 | line 4 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 14 `ProcessedResume`; line 18 `ExitWithError` | Inference: exports `loadOrdinaryResumeSources` for startup. |
| `restored-src/src/startup/remoteSessionLaunch.ts` | 184 | 1 | line 8 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 21 `LaunchReplRoot`; line 22 `LaunchReplAppProps` | Inference: exports `launchRemoteSession` for startup. |
| `restored-src/src/startup/assistantViewerLaunch.ts` | 181 | 1 | line 15 `LaunchReplRoot`; line 16 `LaunchReplAppProps`; line 17 `LaunchReplProps` | Inference: exports `launchAssistantViewerSession` for startup. |
| `restored-src/src/startup/headlessMcpConnect.ts` | 145 | 1 | line 20 `CLAUDE_AI_MCP_TIMEOUT_MS`; line 22 `connectHeadlessMcpServers`; line 31 `connectMcpBatch` | Inference: exports `connectHeadlessMcpServers` for startup. |
| `restored-src/src/startup/directConnectCommands.ts` | 144 | 1 | line 6 `registerDirectConnectCommands`; line 73 `shutdown` | Inference: exports `registerDirectConnectCommands` for startup. |
| `restored-src/src/startup/dynamicMcpConfigPreparation.ts` | 142 | 1 | line 22 `prepareDynamicMcpConfig` | Inference: exports `prepareDynamicMcpConfig` for startup. |
| `restored-src/src/startup/pluginCommands.ts` | 130 | 1 | line 8 `registerPluginCommands`; line 10 `coworkOption` | Inference: exports `registerPluginCommands` for startup. |
| `restored-src/src/startup/teleportResume.ts` | 127 | 1 | line 9 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 30 `resumeTeleportSession` | Inference: exports `resumeTeleportSession` for startup. |
| `restored-src/src/startup/continueConversationLaunch.ts` | 119 | 1 | line 8 `LaunchRoot`; line 9 `LaunchAppProps`; line 10 `LaunchReplProps` | Inference: exports `launchContinueConversation` for startup. |
| `restored-src/src/startup/resumeLaunchDispatch.ts` | 112 | 2 | line 7 `LaunchRoot`; line 8 `LaunchAppProps`; line 9 `LaunchReplProps` | Inference: exports `prepareResumeLaunchData`, `launchResumeDataOrChooser` for startup. |
| `restored-src/src/startup/channelFlags.ts` | 109 | 1 | line 5 `ChannelEntry`; line 9 `parseChannelEntries`; line 47 `joinPluginIds` | Inference: exports `prepareChannelFlags` for startup. |
| `restored-src/src/startup/antMiscCommands.ts` | 107 | 1 | line 5 `registerAntMiscCommands`; line 8 `validateLogId` | Inference: exports `registerAntMiscCommands` for startup. |
| `restored-src/src/startup/settingsFlags.ts` | 100 | 1 | line 15 `loadSettingsFromFlag`; line 68 `loadSettingSourcesFromFlag`; line 86 `eagerLoadSettings` | Inference: exports `eagerLoadSettings` for startup. |
| `restored-src/src/startup/claudeInChromeSetup.ts` | 99 | 2 | line 19 `PreparedClaudeInChromeSetup`; line 25 `prepareClaudeInChromeSetup`; line 90 `logForDebugging` | Inference: exports `PreparedClaudeInChromeSetup`, `prepareClaudeInChromeSetup` for startup. |
| `restored-src/src/startup/directConnectLaunch.ts` | 99 | 2 | line 8 `LaunchReplRoot`; line 9 `LaunchReplAppProps`; line 10 `LaunchReplProps` | Inference: exports `PendingDirectConnectLaunch`, `launchDirectConnectInteractiveSession` for startup. |
| `restored-src/src/startup/deferredPrefetches.ts` | 98 | 1 | line 26 `prefetchSystemContextIfSafe`; line 54 `startDeferredPrefetches`; line 65 `isBareMode` | Inference: exports `startDeferredPrefetches` for startup. |
| `restored-src/src/startup/telemetry.ts` | 97 | 3 | line 4 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 32 `logManagedSettings`; line 53 `logSessionTelemetry` | Inference: exports `logManagedSettings`, `logSessionTelemetry`, `logStartupTelemetry` for startup. |
| `restored-src/src/startup/headlessRunOptions.ts` | 95 | 2 | line 3 `HeadlessRunOptions`; line 5 `prepareHeadlessRunOptions` | Inference: exports `HeadlessRunOptions`, `prepareHeadlessRunOptions` for startup. |
| `restored-src/src/startup/setupBootstrap.ts` | 93 | 2 | line 6 `AgentDefinitionsResult`; line 16 `PreparedSetupBootstrap`; line 22 `prepareSetupBootstrap` | Inference: tool implementation, tool UI, or tool registry support for startup. |
| `restored-src/src/startup/freshSessionLaunch.ts` | 85 | 1 | line 6 `LaunchRoot`; line 7 `LaunchAppProps`; line 8 `LaunchReplProps` | Inference: exports `launchFreshSession` for startup. |
| `restored-src/src/startup/mainThreadAgentSelection.ts` | 84 | 2 | line 4 `AgentDefinition`; line 5 `AgentDefinitionsResult`; line 12 `MainThreadAgentSelection` | Inference: tool implementation, tool UI, or tool registry support for startup. |
| `restored-src/src/startup/headlessLaunchSequence.ts` | 79 | 1 | line 8 `launchHeadlessAfterStore`; line 71 `getAppState` | Inference: exports `launchHeadlessAfterStore` for startup. |
| `restored-src/src/startup/mcpConfigPromises.ts` | 79 | 2 | line 14 `PreparedMcpConfigPromises`; line 18 `getMcpConfigResolvedMs`; line 21 `prepareMcpConfigPromises` | Inference: exports `PreparedMcpConfigPromises`, `prepareMcpConfigPromises` for startup. |
| `restored-src/src/startup/teammateCustomAgentPrompt.ts` | 78 | 2 | line 6 `TeammateCustomAgentPromptOptions`; line 13 `appendTeammateCustomAgentPrompt` | Inference: tool implementation, tool UI, or tool registry support for startup. |
| `restored-src/src/startup/mcpCommands.ts` | 73 | 1 | line 7 `registerMcpCommands` | Inference: exports `registerMcpCommands` for startup. |
| `restored-src/src/startup/toolPermissionContextPreparation.ts` | 73 | 2 | line 6 `DangerousPermissionInfo`; line 13 `PreparedToolPermissionContext`; line 18 `prepareToolPermissionContext` | Inference: tool implementation, tool UI, or tool registry support for startup. |
| `restored-src/src/startup/promptOptions.ts` | 70 | 2 | line 6 `PreparedPromptOptions`; line 11 `preparePromptOptions` | Inference: exports `PreparedPromptOptions`, `preparePromptOptions` for startup. |
| `restored-src/src/startup/conditionalRootOptions.ts` | 69 | 1 | line 5 `registerConditionalRootOptions` | Inference: exports `registerConditionalRootOptions` for startup. |
| `restored-src/src/startup/resumeInputPreparation.ts` | 66 | 1 | line 8 `prepareResumeInputs` | Inference: exports `prepareResumeInputs` for startup. |
| `restored-src/src/startup/startupBackgroundPrefetches.ts` | 64 | 1 | line 15 `startStartupBackgroundPrefetches` | Inference: exports `startStartupBackgroundPrefetches` for startup. |
| `restored-src/src/startup/structuredOutput.ts` | 63 | 2 | line 2 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 12 `PreparedStructuredOutput`; line 17 `prepareStructuredOutput` | Inference: tool implementation, tool UI, or tool registry support for startup. |
| `restored-src/src/startup/inputOutputValidation.ts` | 62 | 1 | line 3 `validateInputOutputOptions` | Inference: exports `validateInputOutputOptions` for startup. |
| `restored-src/src/startup/freshSessionMessages.ts` | 60 | 1 | line 7 `InitialMessage`; line 9 `prepareFreshSessionInitialMessages` | Inference: exports `prepareFreshSessionInitialMessages` for startup. |
| `restored-src/src/startup/promptToolLoading.ts` | 60 | 2 | line 7 `GetInputPrompt`; line 12 `PreparedPromptAndTools`; line 17 `preparePromptAndTools` | Inference: tool implementation, tool UI, or tool registry support for startup. |
| `restored-src/src/startup/thinkingRuntime.ts` | 60 | 1 | line 3 `ThinkingConfig`; line 6 `prepareThinkingRuntime` | Inference: exports `prepareThinkingRuntime` for startup. |
| `restored-src/src/startup/finalResumeDispatch.ts` | 57 | 1 | line 3 `ResumeDispatchOptions`; line 5 `launchFinalResumeDispatch`; line 34 `activateProactive` | Inference: exports `launchFinalResumeDispatch` for startup. |
| `restored-src/src/startup/headlessInitialState.ts` | 56 | 1 | line 15 `prepareHeadlessInitialState` | Inference: tool implementation, tool UI, or tool registry support for startup. |
| `restored-src/src/startup/headlessCommandStore.ts` | 55 | 1 | line 10 `prepareHeadlessCommandStore` | Inference: tool implementation, tool UI, or tool registry support for startup. |
| `restored-src/src/startup/mcpConfigAssembly.ts` | 55 | 2 | line 8 `AssembledMcpConfigs`; line 14 `assembleResolvedMcpConfigs`; line 22 `getMcpConfigResolvedMs` | Inference: exports `AssembledMcpConfigs`, `assembleResolvedMcpConfigs` for startup. |
| `restored-src/src/startup/mainThreadAgentPromptModel.ts` | 54 | 2 | line 4 `ModelName`; line 8 `PreparedMainThreadAgentPromptModel`; line 13 `prepareMainThreadAgentPromptAndModel` | Inference: tool implementation, tool UI, or tool registry support for startup. |
| `restored-src/src/startup/agentMemorySnapshotUpdate.ts` | 49 | 1 | line 5 `AgentDefinition`; line 9 `processPendingAgentMemorySnapshotUpdate` | Inference: tool implementation, tool UI, or tool registry support for startup. |
| `restored-src/src/startup/commandAgentJoin.ts` | 49 | 2 | line 4 `AgentDefinitionsResult`; line 11 `JoinedCommandsAndAgents`; line 17 `joinCommandsAndAgents` | Inference: tool implementation, tool UI, or tool registry support for startup. |
| `restored-src/src/startup/nonInteractivePrefetch.ts` | 49 | 1 | line 5 `startNonInteractivePrefetches` | Inference: exports `startNonInteractivePrefetches` for startup. |
| `restored-src/src/startup/migrations.ts` | 47 | 1 | line 18 `CURRENT_MIGRATION_VERSION`; line 20 `runMigrations`; line 43 `migrateChangelogFromConfig` | Inference: exports `runMigrations` for startup. |
| `restored-src/src/startup/interactiveSessionStartHooks.ts` | 46 | 2 | line 3 `InteractiveSessionStartHooksPromise`; line 7 `startInteractiveSessionStartHooks` | Inference: exports `InteractiveSessionStartHooksPromise`, `startInteractiveSessionStartHooks` for startup. |
| `restored-src/src/startup/mcpResourcePrefetch.ts` | 46 | 1 | line 5 `McpResourcePrefetchResult`; line 7 `EMPTY_MCP_PREFETCH_RESULT`; line 13 `createMcpResourcePrefetchPromise` | Inference: exports `createMcpResourcePrefetchPromise` for startup. |
| `restored-src/src/startup/rootOptions.ts` | 44 | 1 | line 4 `registerRootOptions` | Inference: exports `registerRootOptions` for startup. |
| `restored-src/src/startup/chicagoMcpSetup.ts` | 43 | 1 | line 8 `prepareChicagoMcpSetup` | Inference: exports `prepareChicagoMcpSetup` for startup. |
| `restored-src/src/startup/permissionModePreparation.ts` | 43 | 2 | line 9 `PreparedPermissionMode`; line 14 `preparePermissionMode` | Inference: exports `PreparedPermissionMode`, `preparePermissionMode` for startup. |
| `restored-src/src/startup/postOnboardingAuthRefresh.ts` | 43 | 1 | line 6 `processPostOnboardingAuthRefresh` | Inference: exports `processPostOnboardingAuthRefresh` for startup. |
| `restored-src/src/startup/authCommands.ts` | 42 | 1 | line 4 `registerAuthCommands` | Inference: exports `registerAuthCommands` for startup. |
| `restored-src/src/startup/headlessPermissionChecks.ts` | 42 | 1 | line 9 `kickOffHeadlessPermissionChecks` | Inference: tool implementation, tool UI, or tool registry support for startup. |
| `restored-src/src/startup/cliAgentMerge.ts` | 37 | 1 | line 2 `AgentDefinition`; line 3 `AgentDefinitionsResult`; line 10 `mergeCliAgents` | Inference: tool implementation, tool UI, or tool registry support for startup. |
| `restored-src/src/startup/fileResourceDownloads.ts` | 37 | 2 | line 7 `FileDownloadPromise`; line 9 `startFileResourceDownloads` | Inference: exports `FileDownloadPromise`, `startFileResourceDownloads` for startup. |
| `restored-src/src/startup/resumeFileDownloads.ts` | 37 | 1 | line 7 `ExitWithError`; line 9 `waitForResumeFileDownloads` | Inference: exports `waitForResumeFileDownloads` for startup. |
| `restored-src/src/startup/bridgeCommands.ts` | 35 | 1 | line 4 `registerBridgeCommands` | Inference: exports `registerBridgeCommands` for startup. |
| `restored-src/src/startup/headlessRunInvocation.ts` | 35 | 1 | line 4 `startHeadlessRun` | Inference: exports `startHeadlessRun` for startup. |
| `restored-src/src/startup/sessionIdValidation.ts` | 35 | 1 | line 5 `validateSessionIdOption` | Inference: exports `validateSessionIdOption` for startup. |
| `restored-src/src/startup/autoModeCommands.ts` | 34 | 1 | line 5 `registerAutoModeCommands` | Inference: exports `registerAutoModeCommands` for startup. |
| `restored-src/src/startup/enterpriseMcpValidation.ts` | 33 | 1 | line 8 `validateEnterpriseMcpConfigCompatibility` | Inference: exports `validateEnterpriseMcpConfigCompatibility` for startup. |
| `restored-src/src/startup/pluginStartupBookkeeping.ts` | 31 | 1 | line 7 `runPluginStartupBookkeeping` | Inference: exports `runPluginStartupBookkeeping` for startup. |
| `restored-src/src/startup/rootActionPreflight.ts` | 30 | 1 | line 4 `prepareRootActionPrompt` | Inference: exports `prepareRootActionPrompt` for startup. |
| `restored-src/src/startup/antVersionCommands.ts` | 28 | 1 | line 3 `registerAntVersionCommands` | Inference: exports `registerAntVersionCommands` for startup. |
| `restored-src/src/startup/headlessSessionStartHooks.ts` | 28 | 2 | line 3 `HeadlessSessionStartHooksPromise`; line 7 `startHeadlessSessionStartHooks` | Inference: exports `HeadlessSessionStartHooksPromise`, `startHeadlessSessionStartHooks` for startup. |
| `restored-src/src/startup/headlessPrintRuntime.ts` | 27 | 2 | line 6 `HeadlessPrintRunner`; line 9 `prepareHeadlessPrintRuntime` | Inference: exports `HeadlessPrintRunner`, `prepareHeadlessPrintRuntime` for startup. |
| `restored-src/src/startup/sdkSendUserMessageOptIn.ts` | 27 | 1 | line 5 `prepareSdkSendUserMessageOptIn` | Inference: tool implementation, tool UI, or tool registry support for startup. |
| `restored-src/src/startup/replayUserMessages.ts` | 26 | 1 | line 3 `prepareEffectiveReplayUserMessages` | Inference: exports `prepareEffectiveReplayUserMessages` for startup. |
| `restored-src/src/startup/commanderHelp.ts` | 25 | 1 | line 1 `CommanderOptionLike`; line 11 `createSortedHelpConfig`; line 15 `getOptionSortKey` | Inference: exports `createSortedHelpConfig` for startup. |
| `restored-src/src/startup/interactiveSettingsValidation.ts` | 24 | 1 | line 6 `showInteractiveSettingsValidationDialog`; line 21 `onExit` | Inference: exports `showInteractiveSettingsValidationDialog` for startup. |
| `restored-src/src/startup/utilityCommands.ts` | 24 | 1 | line 4 `registerUtilityCommands` | Inference: exports `registerUtilityCommands` for startup. |
| `restored-src/src/startup/headlessGlobalState.ts` | 22 | 1 | line 7 `prepareHeadlessGlobalState` | Inference: exports `prepareHeadlessGlobalState` for startup. |
| `restored-src/src/startup/teammatePrompt.ts` | 20 | 2 | line 3 `TeammatePromptOptions`; line 9 `appendTeammatePromptAddendum` | Inference: exports `TeammatePromptOptions`, `appendTeammatePromptAddendum` for startup. |
| `restored-src/src/startup/headlessCommands.ts` | 19 | 1 | line 3 `prepareHeadlessCommands` | Inference: exports `prepareHeadlessCommands` for startup. |
| `restored-src/src/startup/updateCommand.ts` | 16 | 1 | line 3 `registerUpdateCommand` | Inference: exports `registerUpdateCommand` for startup. |
| `restored-src/src/startup/doctorCommand.ts` | 15 | 1 | line 4 `registerDoctorCommand` | Inference: exports `registerDoctorCommand` for startup. |
| `restored-src/src/startup/installCommand.ts` | 13 | 1 | line 3 `registerInstallCommand` | Inference: exports `registerInstallCommand` for startup. |
| `restored-src/src/startup/forceLoginOrgValidation.ts` | 10 | 1 | line 5 `validateInteractiveForceLoginOrg` | Inference: exports `validateInteractiveForceLoginOrg` for startup. |
| `restored-src/src/startup/nonInteractiveForceLoginOrgValidation.ts` | 9 | 1 | line 3 `validateNonInteractiveForceLoginOrg` | Inference: exports `validateNonInteractiveForceLoginOrg` for startup. |
| `restored-src/src/startup/gracefulShutdownGuard.ts` | 8 | 1 | line 3 `shouldSkipAfterGracefulShutdown` | Inference: exports `shouldSkipAfterGracefulShutdown` for startup. |

### `state`

- Files: 6
- Lines: 1190
- Important anchors: 46
- Public surface entries: 31
- Role: Inference: exports `AppState`, `AppStateStore`, `CompletionBoundary`, `getDefaultAppState` for `state`.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/state/AppStateStore.ts` | 569 | 8 | line 14 `Tool`; line 15 `ToolPermissionContext`; line 26 `AttributionState` | Inference: tool implementation, tool UI, or tool registry support for state. |
| `restored-src/src/state/AppState.tsx` | 199 | 13 | line 26 `AppState`; line 27 `AppStoreContext`; line 28 `Props` | Inference: React component or UI helper for state. |
| `restored-src/src/state/onChangeAppState.ts` | 171 | 2 | line 18 `SessionExternalMetadata`; line 24 `externalMetadataToAppState`; line 43 `onChangeAppState` | Inference: exports `externalMetadataToAppState`, `onChangeAppState` for state. |
| `restored-src/src/state/teammateViewHelpers.ts` | 141 | 3 | line 7 `PANEL_GRACE_MS`; line 14 `isLocalAgent`; line 28 `release` | Inference: exports `enterTeammateView`, `exitTeammateView`, `stopOrDismissAgent` for state. |
| `restored-src/src/state/selectors.ts` | 76 | 3 | line 18 `getViewedTeammateTask`; line 46 `ActiveAgentForInput`; line 59 `getActiveAgentForInput` | Inference: exports `getViewedTeammateTask`, `ActiveAgentForInput`, `getActiveAgentForInput` for state. |
| `restored-src/src/state/store.ts` | 34 | 2 | line 1 `Listener`; line 2 `OnChange`; line 4 `Store` | Inference: exports `Store`, `createStore` for state. |

### `tasks`

- Files: 4
- Lines: 707
- Important anchors: 23
- Public surface entries: 13
- Role: Inference: exports `LocalMainSessionTaskState`, `registerMainSessionTask`, `completeMainSessionTask`, `foregroundMainSessionTask` for `tasks`.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tasks/LocalMainSessionTask.ts` | 479 | 6 | line 55 `LocalMainSessionTaskState`; line 62 `DEFAULT_MAIN_SESSION_AGENT`; line 73 `TASK_ID_ALPHABET` | Inference: tool implementation, tool UI, or tool registry support for tasks. |
| `restored-src/src/tasks/stopTask.ts` | 100 | 2 | line 10 `StopTaskError`; line 20 `StopTaskContext`; line 21 `getAppState` | Inference: exports `StopTaskError`, `stopTask` for tasks. |
| `restored-src/src/tasks/pillLabel.ts` | 82 | 2 | line 10 `getPillLabel`; line 74 `pillNeedsCta` | Inference: exports `getPillLabel`, `pillNeedsCta` for tasks. |
| `restored-src/src/tasks/types.ts` | 46 | 3 | line 12 `TaskState`; line 22 `BackgroundTaskState`; line 37 `isBackgroundTask` | Inference: exports `TaskState`, `BackgroundTaskState`, `isBackgroundTask` for tasks. |

### `tasks/DreamTask`

- Files: 1
- Lines: 157
- Important anchors: 11
- Public surface entries: 9
- Role: Inference: exports `DreamTurn`, `DreamPhase`, `DreamTaskState`, `isDreamTask` for `tasks/DreamTask`.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tasks/DreamTask/DreamTask.ts` | 157 | 9 | line 12 `MAX_TURNS`; line 15 `DreamTurn`; line 23 `DreamPhase` | Inference: exports `DreamTurn`, `DreamPhase`, `DreamTaskState`, `isDreamTask` for tasks/DreamTask. |

### `tasks/InProcessTeammateTask`

- Files: 2
- Lines: 246
- Important anchors: 13
- Public surface entries: 12
- Role: Inference: exports `InProcessTeammateTask`, `requestTeammateShutdown`, `appendTeammateMessage`, `injectUserMessageToTeammate` for `tasks/InProcessTeammateTask`.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tasks/InProcessTeammateTask/InProcessTeammateTask.tsx` | 125 | 7 | line 24 `InProcessTeammateTask`; line 27 `kill`; line 35 `requestTeammateShutdown` | Inference: exports `InProcessTeammateTask`, `requestTeammateShutdown`, `appendTeammateMessage`, `injectUserMessageToTeammate` for tasks/InProcessTeammateTask. |
| `restored-src/src/tasks/InProcessTeammateTask/types.ts` | 121 | 5 | line 13 `TeammateIdentity`; line 22 `InProcessTeammateTaskState`; line 78 `isInProcessTeammateTask` | Inference: tool implementation, tool UI, or tool registry support for tasks/InProcessTeammateTask. |

### `tasks/LocalAgentTask`

- Files: 1
- Lines: 682
- Important anchors: 12
- Public surface entries: 28
- Role: Inference: exports `ToolActivity`, `AgentProgress`, `ProgressTracker`, `createProgressTracker` for `tasks/LocalAgentTask`.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tasks/LocalAgentTask/LocalAgentTask.tsx` | 682 | 28 | line 23 `ToolActivity`; line 33 `AgentProgress`; line 41 `ProgressTracker` | Inference: tool implementation, tool UI, or tool registry support for tasks/LocalAgentTask. |

### `tasks/LocalShellTask`

- Files: 3
- Lines: 639
- Important anchors: 18
- Public surface entries: 15
- Role: Inference: exports `BashTaskKind`, `LocalShellTaskState`, `isLocalShellTask`, `killTask` for `tasks/LocalShellTask`.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tasks/LocalShellTask/LocalShellTask.tsx` | 522 | 10 | line 23 `BACKGROUND_BASH_SUMMARY_PREFIX`; line 24 `STALL_CHECK_INTERVAL_MS`; line 25 `STALL_THRESHOLD_MS` | Inference: exports `BACKGROUND_BASH_SUMMARY_PREFIX`, `looksLikePrompt`, `LocalShellTask`, `spawnShellTask` for tasks/LocalShellTask. |
| `restored-src/src/tasks/LocalShellTask/killShellTasks.ts` | 76 | 2 | line 14 `SetAppStateFn`; line 16 `killTask`; line 53 `killShellTasksForAgent` | Inference: exports `killTask`, `killShellTasksForAgent` for tasks/LocalShellTask. |
| `restored-src/src/tasks/LocalShellTask/guards.ts` | 41 | 3 | line 9 `BashTaskKind`; line 11 `LocalShellTaskState`; line 34 `isLocalShellTask` | Inference: exports `BashTaskKind`, `LocalShellTaskState`, `isLocalShellTask` for tasks/LocalShellTask. |

### `tasks/RemoteAgentTask`

- Files: 1
- Lines: 855
- Important anchors: 12
- Public surface entries: 15
- Role: Inference: exports `RemoteAgentTaskState`, `RemoteTaskType`, `AutofixPrRemoteTaskMetadata`, `RemoteTaskMetadata` for `tasks/RemoteAgentTask`.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tasks/RemoteAgentTask/RemoteAgentTask.tsx` | 855 | 15 | line 22 `RemoteAgentTaskState`; line 61 `RemoteTaskType`; line 65 `AutofixPrRemoteTaskMetadata` | Inference: tool implementation, tool UI, or tool registry support for tasks/RemoteAgentTask. |

### `tools`

- Files: 1
- Lines: 40
- Important anchors: 2
- Public surface entries: 2
- Role: Inference: model-callable tool implementations, prompts, permissions, and tool UI.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tools/utils.ts` | 40 | 2 | line 12 `tagMessagesWithToolUseID`; line 30 `getToolUseIDFromParentMessage` | Inference: tool implementation, tool UI, or tool registry support for tools. |

### `tools/AgentTool`

- Files: 14
- Lines: 6072
- Important anchors: 118
- Public surface entries: 89
- Role: Inference: model-callable tool implementations, prompts, permissions, and tool UI.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tools/AgentTool/AgentTool.tsx` | 1397 | 5 | line 59 `proactiveModule`; line 110 `inputSchema`; line 126 `InputSchema` | Inference: React component or UI helper for tools/AgentTool. |
| `restored-src/src/tools/AgentTool/runAgent.ts` | 973 | 1 | line 52 `CacheSafeParams`; line 73 `SystemPrompt`; line 95 `initializeAgentMcpServers` | Inference: tool implementation, tool UI, or tool registry support for tools/AgentTool. |
| `restored-src/src/tools/AgentTool/UI.tsx` | 871 | 12 | line 184 `AgentPromptDisplay`; line 208 `AgentResponseDisplay`; line 315 `renderToolResultMessage` | Inference: Ink/React UI surface for tools/AgentTool. |
| `restored-src/src/tools/AgentTool/loadAgentsDir.ts` | 755 | 18 | line 58 `AgentMcpServerSpec`; line 106 `BaseAgentDefinition`; line 136 `BuiltInAgentDefinition` | Inference: tool implementation, tool UI, or tool registry support for tools/AgentTool. |
| `restored-src/src/tools/AgentTool/agentToolUtils.ts` | 686 | 12 | line 62 `ResolvedAgentTools`; line 70 `filterToolsForAgent`; line 122 `resolveAgentTools` | Inference: tool implementation, tool UI, or tool registry support for tools/AgentTool. |
| `restored-src/src/tools/AgentTool/prompt.ts` | 287 | 3 | line 15 `getToolsDescription`; line 43 `formatAgentLine`; line 59 `shouldInjectAgentListInMessages` | Inference: tool implementation, tool UI, or tool registry support for tools/AgentTool. |
| `restored-src/src/tools/AgentTool/resumeAgent.ts` | 265 | 2 | line 37 `ResumeAgentResult`; line 42 `resumeAgentBackground`; line 235 `makeStream` | Inference: tool implementation, tool UI, or tool registry support for tools/AgentTool. |
| `restored-src/src/tools/AgentTool/forkSubagent.ts` | 210 | 7 | line 32 `isForkSubagentEnabled`; line 42 `FORK_SUBAGENT_TYPE`; line 60 `FORK_AGENT` | Inference: tool implementation, tool UI, or tool registry support for tools/AgentTool. |
| `restored-src/src/tools/AgentTool/agentMemorySnapshot.ts` | 197 | 5 | line 10 `SNAPSHOT_BASE`; line 11 `SNAPSHOT_JSON`; line 12 `SYNCED_JSON` | Inference: tool implementation, tool UI, or tool registry support for tools/AgentTool. |
| `restored-src/src/tools/AgentTool/agentMemory.ts` | 177 | 6 | line 13 `AgentMemoryScope`; line 20 `sanitizeAgentTypeForPath`; line 29 `getLocalAgentMemoryDir` | Inference: tool implementation, tool UI, or tool registry support for tools/AgentTool. |
| `restored-src/src/tools/AgentTool/agentDisplay.ts` | 104 | 7 | line 9 `SettingSource`; line 13 `AgentSource`; line 15 `AgentSourceGroup` | Inference: tool implementation, tool UI, or tool registry support for tools/AgentTool. |
| `restored-src/src/tools/AgentTool/builtInAgents.ts` | 72 | 2 | line 13 `areExplorePlanAgentsEnabled`; line 22 `getBuiltInAgents` | Inference: tool implementation, tool UI, or tool registry support for tools/AgentTool. |
| `restored-src/src/tools/AgentTool/agentColorManager.ts` | 66 | 5 | line 4 `AgentColorName`; line 14 `AGENT_COLORS`; line 25 `AGENT_COLOR_TO_THEME_COLOR` | Inference: tool implementation, tool UI, or tool registry support for tools/AgentTool. |
| `restored-src/src/tools/AgentTool/constants.ts` | 12 | 4 | line 1 `AGENT_TOOL_NAME`; line 3 `LEGACY_AGENT_TOOL_NAME`; line 4 `VERIFICATION_AGENT_TYPE` | Inference: tool implementation, tool UI, or tool registry support for tools/AgentTool. |

### `tools/AgentTool/built-in`

- Files: 6
- Lines: 710
- Important anchors: 25
- Public surface entries: 8
- Role: Inference: model-callable tool implementations, prompts, permissions, and tool UI.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tools/AgentTool/built-in/claudeCodeGuideAgent.ts` | 205 | 2 | line 17 `CLAUDE_CODE_DOCS_MAP_URL`; line 19 `CDP_DOCS_MAP_URL`; line 21 `CLAUDE_CODE_GUIDE_AGENT_TYPE` | Inference: tool implementation, tool UI, or tool registry support for tools/AgentTool/built-in. |
| `restored-src/src/tools/AgentTool/built-in/verificationAgent.ts` | 152 | 1 | line 10 `VERIFICATION_SYSTEM_PROMPT`; line 131 `VERIFICATION_WHEN_TO_USE`; line 134 `VERIFICATION_AGENT` | Inference: tool implementation, tool UI, or tool registry support for tools/AgentTool/built-in. |
| `restored-src/src/tools/AgentTool/built-in/statuslineSetup.ts` | 144 | 1 | line 3 `STATUSLINE_SYSTEM_PROMPT`; line 134 `STATUSLINE_SETUP_AGENT`; line 143 `getSystemPrompt` | Inference: tool implementation, tool UI, or tool registry support for tools/AgentTool/built-in. |
| `restored-src/src/tools/AgentTool/built-in/planAgent.ts` | 92 | 1 | line 14 `getPlanV2SystemPrompt`; line 73 `PLAN_AGENT`; line 91 `getSystemPrompt` | Inference: tool implementation, tool UI, or tool registry support for tools/AgentTool/built-in. |
| `restored-src/src/tools/AgentTool/built-in/exploreAgent.ts` | 83 | 2 | line 13 `getExploreSystemPrompt`; line 59 `EXPLORE_AGENT_MIN_QUERIES`; line 61 `EXPLORE_WHEN_TO_USE` | Inference: tool implementation, tool UI, or tool registry support for tools/AgentTool/built-in. |
| `restored-src/src/tools/AgentTool/built-in/generalPurposeAgent.ts` | 34 | 1 | line 3 `SHARED_PREFIX`; line 5 `SHARED_GUIDELINES`; line 19 `getGeneralPurposeSystemPrompt` | Inference: tool implementation, tool UI, or tool registry support for tools/AgentTool/built-in. |

### `tools/AskUserQuestionTool`

- Files: 2
- Lines: 309
- Important anchors: 17
- Public surface entries: 11
- Role: Inference: model-callable tool implementations, prompts, permissions, and tool UI.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tools/AskUserQuestionTool/AskUserQuestionTool.tsx` | 265 | 6 | line 14 `questionOptionSchema`; line 19 `questionSchema`; line 25 `annotationsSchema` | Inference: Ink/React UI surface for tools/AskUserQuestionTool. |
| `restored-src/src/tools/AskUserQuestionTool/prompt.ts` | 44 | 5 | line 3 `ASK_USER_QUESTION_TOOL_NAME`; line 5 `ASK_USER_QUESTION_TOOL_CHIP_WIDTH`; line 7 `DESCRIPTION` | Inference: tool implementation, tool UI, or tool registry support for tools/AskUserQuestionTool. |

### `tools/BashTool`

- Files: 18
- Lines: 12411
- Important anchors: 144
- Public surface entries: 78
- Role: Inference: model-callable tool implementations, prompts, permissions, and tool UI.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tools/BashTool/bashPermissions.ts` | 2621 | 23 | line 103 `MAX_SUBCOMMANDS_FOR_SECURITY_CHECK`; line 110 `MAX_SUGGESTED_RULES_FOR_COMPOUND`; line 161 `getSimpleCommandPrefix` | Inference: tool implementation, tool UI, or tool registry support for tools/BashTool. |
| `restored-src/src/tools/BashTool/bashSecurity.ts` | 2592 | 4 | line 12 `HEREDOC_IN_SUBSTITUTION`; line 16 `COMMAND_SUBSTITUTION_PATTERNS`; line 461 `sortedVerified` | Inference: tool implementation, tool UI, or tool registry support for tools/BashTool. |
| `restored-src/src/tools/BashTool/readOnlyValidation.ts` | 1990 | 2 | line 35 `CommandConfig`; line 55 `FD_SAFE_FLAGS`; line 128 `COMMAND_ALLOWLIST` | Inference: tool implementation, tool UI, or tool registry support for tools/BashTool. |
| `restored-src/src/tools/BashTool/pathValidation.ts` | 1303 | 5 | line 27 `PathCommand`; line 70 `checkDangerousRemovalPaths`; line 126 `filterOutFlags` | Inference: tool implementation, tool UI, or tool registry support for tools/BashTool. |
| `restored-src/src/tools/BashTool/BashTool.tsx` | 1143 | 6 | line 52 `EOL`; line 55 `PROGRESS_THRESHOLD_MS`; line 57 `ASSISTANT_BLOCKING_BUDGET_MS` | Inference: React component or UI helper for tools/BashTool. |
| `restored-src/src/tools/BashTool/sedValidation.ts` | 684 | 6 | line 13 `validateFlagsAgainstAllowlist`; line 44 `isLinePrintingCommand`; line 128 `isPrintCommand` | Inference: tool implementation, tool UI, or tool registry support for tools/BashTool. |
| `restored-src/src/tools/BashTool/prompt.ts` | 369 | 2 | line 27 `getDefaultTimeoutMs`; line 31 `getMaxTimeoutMs`; line 35 `getBackgroundUsageNote` | Inference: tool implementation, tool UI, or tool registry support for tools/BashTool. |
| `restored-src/src/tools/BashTool/sedEditParser.ts` | 322 | 4 | line 10 `BACKSLASH_PLACEHOLDER`; line 11 `PLUS_PLACEHOLDER`; line 12 `QUESTION_PLACEHOLDER` | Inference: tool implementation, tool UI, or tool registry support for tools/BashTool. |
| `restored-src/src/tools/BashTool/bashCommandHelpers.ts` | 265 | 2 | line 8 `IParsedCommand`; line 18 `CommandIdentityCheckers`; line 19 `isNormalizedCdCommand` | Inference: tool implementation, tool UI, or tool registry support for tools/BashTool. |
| `restored-src/src/tools/BashTool/utils.ts` | 223 | 9 | line 22 `stripEmptyLines`; line 49 `isImageOutput`; line 53 `DATA_URI_RE` | Inference: tool implementation, tool UI, or tool registry support for tools/BashTool. |
| `restored-src/src/tools/BashTool/BashToolResultMessage.tsx` | 190 | 1 | line 10 `Props`; line 18 `SHELL_CWD_RESET_PATTERN`; line 24 `extractSandboxViolations` | Inference: Ink/React UI surface for tools/BashTool. |
| `restored-src/src/tools/BashTool/UI.tsx` | 184 | 6 | line 26 `MAX_COMMAND_DISPLAY_LINES`; line 27 `MAX_COMMAND_DISPLAY_CHARS`; line 31 `BackgroundHint` | Inference: Ink/React UI surface for tools/BashTool. |
| `restored-src/src/tools/BashTool/shouldUseSandbox.ts` | 153 | 1 | line 13 `SandboxInput`; line 21 `containsExcludedCommand`; line 130 `shouldUseSandbox` | Inference: tool implementation, tool UI, or tool registry support for tools/BashTool. |
| `restored-src/src/tools/BashTool/commandSemantics.ts` | 140 | 2 | line 10 `CommandSemantic`; line 22 `DEFAULT_SEMANTIC`; line 31 `COMMAND_SEMANTICS` | Inference: tool implementation, tool UI, or tool registry support for tools/BashTool. |
| `restored-src/src/tools/BashTool/modeValidation.ts` | 115 | 2 | line 7 `ACCEPT_EDITS_ALLOWED_COMMANDS`; line 17 `FilesystemCommand`; line 19 `isFilesystemCommand` | Inference: tool implementation, tool UI, or tool registry support for tools/BashTool. |
| `restored-src/src/tools/BashTool/destructiveCommandWarning.ts` | 102 | 1 | line 7 `DestructivePattern`; line 12 `DESTRUCTIVE_PATTERNS`; line 95 `getDestructiveCommandWarning` | Inference: tool implementation, tool UI, or tool registry support for tools/BashTool. |
| `restored-src/src/tools/BashTool/commentLabel.ts` | 13 | 1 | line 8 `extractBashCommentLabel`; line 10 `firstLine` | Inference: tool implementation, tool UI, or tool registry support for tools/BashTool. |
| `restored-src/src/tools/BashTool/toolName.ts` | 2 | 1 | line 2 `BASH_TOOL_NAME` | Inference: tool implementation, tool UI, or tool registry support for tools/BashTool. |

### `tools/BriefTool`

- Files: 5
- Lines: 610
- Important anchors: 36
- Public surface entries: 17
- Role: Inference: model-callable tool implementations, prompts, permissions, and tool UI.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tools/BriefTool/BriefTool.ts` | 204 | 4 | line 20 `inputSchema`; line 38 `InputSchema`; line 42 `outputSchema` | Inference: tool implementation, tool UI, or tool registry support for tools/BriefTool. |
| `restored-src/src/tools/BriefTool/upload.ts` | 174 | 2 | line 32 `MAX_UPLOAD_BYTES`; line 34 `UPLOAD_TIMEOUT_MS`; line 43 `MIME_BY_EXT` | Inference: tool implementation, tool UI, or tool registry support for tools/BriefTool. |
| `restored-src/src/tools/BriefTool/attachments.ts` | 110 | 3 | line 19 `ResolvedAttachment`; line 26 `validateAttachmentPaths`; line 63 `resolveAttachments` | Inference: tool implementation, tool UI, or tool registry support for tools/BriefTool. |
| `restored-src/src/tools/BriefTool/UI.tsx` | 100 | 3 | line 12 `renderToolUseMessage`; line 15 `renderToolResultMessage`; line 19 `hasAttachments` | Inference: Ink/React UI surface for tools/BriefTool. |
| `restored-src/src/tools/BriefTool/prompt.ts` | 22 | 5 | line 1 `BRIEF_TOOL_NAME`; line 2 `LEGACY_BRIEF_TOOL_NAME`; line 4 `DESCRIPTION` | Inference: tool implementation, tool UI, or tool registry support for tools/BriefTool. |

### `tools/ConfigTool`

- Files: 5
- Lines: 809
- Important anchors: 31
- Public surface entries: 15
- Role: Inference: model-callable tool implementations, prompts, permissions, and tool UI.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tools/ConfigTool/ConfigTool.ts` | 467 | 3 | line 4 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 9 `GlobalConfig`; line 36 `inputSchema` | Inference: tool implementation, tool UI, or tool registry support for tools/ConfigTool. |
| `restored-src/src/tools/ConfigTool/supportedSettings.ts` | 211 | 6 | line 13 `SyncableAppStateKey`; line 15 `SettingConfig`; line 29 `SUPPORTED_SETTINGS` | Inference: tool implementation, tool UI, or tool registry support for tools/ConfigTool. |
| `restored-src/src/tools/ConfigTool/prompt.ts` | 93 | 2 | line 9 `DESCRIPTION`; line 14 `generatePrompt`; line 79 `generateModelSection` | Inference: tool implementation, tool UI, or tool registry support for tools/ConfigTool. |
| `restored-src/src/tools/ConfigTool/UI.tsx` | 37 | 3 | line 6 `renderToolUseMessage`; line 15 `renderToolResultMessage`; line 35 `renderToolUseRejectedMessage` | Inference: Ink/React UI surface for tools/ConfigTool. |
| `restored-src/src/tools/ConfigTool/constants.ts` | 1 | 1 | line 1 `CONFIG_TOOL_NAME` | Inference: tool implementation, tool UI, or tool registry support for tools/ConfigTool. |

### `tools/EnterPlanModeTool`

- Files: 4
- Lines: 329
- Important anchors: 20
- Public surface entries: 7
- Role: Inference: model-callable tool implementations, prompts, permissions, and tool UI.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tools/EnterPlanModeTool/prompt.ts` | 170 | 1 | line 4 `WHAT_HAPPENS_SECTION`; line 16 `getEnterPlanModeToolPromptExternal`; line 101 `getEnterPlanModeToolPromptAnt` | Inference: tool implementation, tool UI, or tool registry support for tools/EnterPlanModeTool. |
| `restored-src/src/tools/EnterPlanModeTool/EnterPlanModeTool.ts` | 126 | 2 | line 21 `inputSchema`; line 26 `InputSchema`; line 28 `outputSchema` | Inference: tool implementation, tool UI, or tool registry support for tools/EnterPlanModeTool. |
| `restored-src/src/tools/EnterPlanModeTool/UI.tsx` | 32 | 3 | line 9 `renderToolUseMessage`; line 12 `renderToolResultMessage`; line 27 `renderToolUseRejectedMessage` | Inference: Ink/React UI surface for tools/EnterPlanModeTool. |
| `restored-src/src/tools/EnterPlanModeTool/constants.ts` | 1 | 1 | line 1 `ENTER_PLAN_MODE_TOOL_NAME` | Inference: tool implementation, tool UI, or tool registry support for tools/EnterPlanModeTool. |

### `tools/EnterWorktreeTool`

- Files: 4
- Lines: 177
- Important anchors: 16
- Public surface entries: 6
- Role: Inference: model-callable tool implementations, prompts, permissions, and tool UI.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tools/EnterWorktreeTool/EnterWorktreeTool.ts` | 127 | 2 | line 23 `inputSchema`; line 40 `InputSchema`; line 42 `outputSchema` | Inference: tool implementation, tool UI, or tool registry support for tools/EnterWorktreeTool. |
| `restored-src/src/tools/EnterWorktreeTool/prompt.ts` | 30 | 1 | line 1 `getEnterWorktreeToolPrompt` | Inference: tool implementation, tool UI, or tool registry support for tools/EnterWorktreeTool. |
| `restored-src/src/tools/EnterWorktreeTool/UI.tsx` | 19 | 2 | line 7 `renderToolUseMessage`; line 10 `renderToolResultMessage` | Inference: Ink/React UI surface for tools/EnterWorktreeTool. |
| `restored-src/src/tools/EnterWorktreeTool/constants.ts` | 1 | 1 | line 1 `ENTER_WORKTREE_TOOL_NAME` | Inference: tool implementation, tool UI, or tool registry support for tools/EnterWorktreeTool. |

### `tools/ExitPlanModeTool`

- Files: 4
- Lines: 605
- Important anchors: 19
- Public surface entries: 11
- Role: Inference: model-callable tool implementations, prompts, permissions, and tool UI.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tools/ExitPlanModeTool/ExitPlanModeV2Tool.ts` | 493 | 5 | line 15 `Tool`; line 52 `autoModeStateModule`; line 55 `permissionSetupModule` | Inference: tool implementation, tool UI, or tool registry support for tools/ExitPlanModeTool. |
| `restored-src/src/tools/ExitPlanModeTool/UI.tsx` | 81 | 3 | line 14 `renderToolUseMessage`; line 17 `renderToolResultMessage`; line 68 `renderToolUseRejectedMessage` | Inference: Ink/React UI surface for tools/ExitPlanModeTool. |
| `restored-src/src/tools/ExitPlanModeTool/prompt.ts` | 29 | 1 | line 4 `ASK_USER_QUESTION_TOOL_NAME`; line 6 `EXIT_PLAN_MODE_V2_TOOL_PROMPT` | Inference: tool implementation, tool UI, or tool registry support for tools/ExitPlanModeTool. |
| `restored-src/src/tools/ExitPlanModeTool/constants.ts` | 2 | 2 | line 1 `EXIT_PLAN_MODE_TOOL_NAME`; line 2 `EXIT_PLAN_MODE_V2_TOOL_NAME` | Inference: tool implementation, tool UI, or tool registry support for tools/ExitPlanModeTool. |

### `tools/ExitWorktreeTool`

- Files: 4
- Lines: 386
- Important anchors: 16
- Public surface entries: 6
- Role: Inference: model-callable tool implementations, prompts, permissions, and tool UI.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tools/ExitWorktreeTool/ExitWorktreeTool.ts` | 329 | 2 | line 30 `inputSchema`; line 45 `InputSchema`; line 47 `outputSchema` | Inference: tool implementation, tool UI, or tool registry support for tools/ExitWorktreeTool. |
| `restored-src/src/tools/ExitWorktreeTool/prompt.ts` | 32 | 1 | line 1 `getExitWorktreeToolPrompt` | Inference: tool implementation, tool UI, or tool registry support for tools/ExitWorktreeTool. |
| `restored-src/src/tools/ExitWorktreeTool/UI.tsx` | 24 | 2 | line 7 `renderToolUseMessage`; line 10 `renderToolResultMessage` | Inference: Ink/React UI surface for tools/ExitWorktreeTool. |
| `restored-src/src/tools/ExitWorktreeTool/constants.ts` | 1 | 1 | line 1 `EXIT_WORKTREE_TOOL_NAME` | Inference: tool implementation, tool UI, or tool registry support for tools/ExitWorktreeTool. |

### `tools/FileEditTool`

- Files: 6
- Lines: 1812
- Important anchors: 50
- Public surface entries: 36
- Role: Inference: model-callable tool implementations, prompts, permissions, and tool UI.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tools/FileEditTool/utils.ts` | 775 | 18 | line 21 `LEFT_SINGLE_CURLY_QUOTE`; line 22 `RIGHT_SINGLE_CURLY_QUOTE`; line 23 `LEFT_DOUBLE_CURLY_QUOTE` | Inference: tool implementation, tool UI, or tool registry support for tools/FileEditTool. |
| `restored-src/src/tools/FileEditTool/FileEditTool.ts` | 625 | 1 | line 34 `LineEndingType`; line 41 `ToolUseDiff`; line 59 `FileEditInput` | Inference: tool implementation, tool UI, or tool registry support for tools/FileEditTool. |
| `restored-src/src/tools/FileEditTool/UI.tsx` | 288 | 6 | line 24 `userFacingName`; line 46 `getToolUseSummary`; line 57 `renderToolUseMessage` | Inference: Ink/React UI surface for tools/FileEditTool. |
| `restored-src/src/tools/FileEditTool/types.ts` | 85 | 8 | line 6 `inputSchema`; line 20 `InputSchema`; line 24 `FileEditInput` | Inference: tool implementation, tool UI, or tool registry support for tools/FileEditTool. |
| `restored-src/src/tools/FileEditTool/prompt.ts` | 28 | 1 | line 4 `getPreReadInstruction`; line 8 `getEditToolDescription`; line 12 `getDefaultEditDescription` | Inference: tool implementation, tool UI, or tool registry support for tools/FileEditTool. |
| `restored-src/src/tools/FileEditTool/constants.ts` | 11 | 2 | line 2 `FILE_EDIT_TOOL_NAME`; line 5 `CLAUDE_FOLDER_PERMISSION_PATTERN` | Inference: tool implementation, tool UI, or tool registry support for tools/FileEditTool. |

### `tools/FileReadTool`

- Files: 5
- Lines: 1602
- Important anchors: 43
- Public surface entries: 28
- Role: Inference: model-callable tool implementations, prompts, permissions, and tool UI.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tools/FileReadTool/FileReadTool.ts` | 1183 | 7 | line 98 `BLOCKED_DEVICE_PATHS`; line 162 `FileReadListener`; line 165 `registerFileReadListener` | Inference: tool implementation, tool UI, or tool registry support for tools/FileReadTool. |
| `restored-src/src/tools/FileReadTool/UI.tsx` | 184 | 6 | line 18 `getAgentOutputTaskId`; line 30 `renderToolUseMessage`; line 66 `renderToolUseTag` | Inference: Ink/React UI surface for tools/FileReadTool. |
| `restored-src/src/tools/FileReadTool/imageProcessor.ts` | 94 | 4 | line 4 `SharpInstance`; line 5 `metadata`; line 18 `toBuffer` | Inference: tool implementation, tool UI, or tool registry support for tools/FileReadTool. |
| `restored-src/src/tools/FileReadTool/limits.ts` | 92 | 3 | line 18 `DEFAULT_MAX_OUTPUT_TOKENS`; line 24 `getEnvMaxTokens`; line 35 `FileReadingLimits` | Inference: tool implementation, tool UI, or tool registry support for tools/FileReadTool. |
| `restored-src/src/tools/FileReadTool/prompt.ts` | 49 | 8 | line 5 `FILE_READ_TOOL_NAME`; line 7 `FILE_UNCHANGED_STUB`; line 10 `MAX_LINES_TO_READ` | Inference: tool implementation, tool UI, or tool registry support for tools/FileReadTool. |

### `tools/FileWriteTool`

- Files: 3
- Lines: 856
- Important anchors: 28
- Public surface entries: 14
- Role: Inference: model-callable tool implementations, prompts, permissions, and tool UI.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tools/FileWriteTool/FileWriteTool.ts` | 434 | 3 | line 32 `ToolUseDiff`; line 56 `inputSchema`; line 66 `InputSchema` | Inference: tool implementation, tool UI, or tool registry support for tools/FileWriteTool. |
| `restored-src/src/tools/FileWriteTool/UI.tsx` | 404 | 8 | line 26 `MAX_LINES_TO_RENDER`; line 29 `EOL`; line 35 `countLines` | Inference: Ink/React UI surface for tools/FileWriteTool. |
| `restored-src/src/tools/FileWriteTool/prompt.ts` | 18 | 3 | line 3 `FILE_WRITE_TOOL_NAME`; line 4 `DESCRIPTION`; line 6 `getPreReadInstruction` | Inference: tool implementation, tool UI, or tool registry support for tools/FileWriteTool. |

### `tools/GlobTool`

- Files: 3
- Lines: 267
- Important anchors: 19
- Public surface entries: 9
- Role: Inference: model-callable tool implementations, prompts, permissions, and tool UI.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tools/GlobTool/GlobTool.ts` | 198 | 2 | line 26 `inputSchema`; line 37 `InputSchema`; line 39 `outputSchema` | Inference: tool implementation, tool UI, or tool registry support for tools/GlobTool. |
| `restored-src/src/tools/GlobTool/UI.tsx` | 62 | 5 | line 11 `userFacingName`; line 14 `renderToolUseMessage`; line 33 `renderToolUseErrorMessage` | Inference: Ink/React UI surface for tools/GlobTool. |
| `restored-src/src/tools/GlobTool/prompt.ts` | 7 | 2 | line 1 `GLOB_TOOL_NAME`; line 3 `DESCRIPTION` | Inference: tool implementation, tool UI, or tool registry support for tools/GlobTool. |

### `tools/GrepTool`

- Files: 3
- Lines: 795
- Important anchors: 20
- Public surface entries: 7
- Role: Inference: model-callable tool implementations, prompts, permissions, and tool UI.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tools/GrepTool/GrepTool.ts` | 577 | 1 | line 33 `inputSchema`; line 91 `InputSchema`; line 95 `VCS_DIRECTORIES_TO_EXCLUDE` | Inference: tool implementation, tool UI, or tool registry support for tools/GrepTool. |
| `restored-src/src/tools/GrepTool/UI.tsx` | 200 | 4 | line 16 `SearchResultSummary`; line 119 `Output`; line 127 `renderToolUseMessage` | Inference: Ink/React UI surface for tools/GrepTool. |
| `restored-src/src/tools/GrepTool/prompt.ts` | 18 | 2 | line 4 `GREP_TOOL_NAME`; line 6 `getDescription` | Inference: tool implementation, tool UI, or tool registry support for tools/GrepTool. |

### `tools/ListMcpResourcesTool`

- Files: 3
- Lines: 171
- Important anchors: 17
- Public surface entries: 7
- Role: Inference: model-callable tool implementations, prompts, permissions, and tool UI.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tools/ListMcpResourcesTool/ListMcpResourcesTool.ts` | 123 | 2 | line 15 `inputSchema`; line 23 `InputSchema`; line 25 `outputSchema` | Inference: tool implementation, tool UI, or tool registry support for tools/ListMcpResourcesTool. |
| `restored-src/src/tools/ListMcpResourcesTool/UI.tsx` | 28 | 2 | line 9 `renderToolUseMessage`; line 14 `renderToolResultMessage` | Inference: Ink/React UI surface for tools/ListMcpResourcesTool. |
| `restored-src/src/tools/ListMcpResourcesTool/prompt.ts` | 20 | 3 | line 1 `LIST_MCP_RESOURCES_TOOL_NAME`; line 3 `DESCRIPTION`; line 12 `PROMPT` | Inference: tool implementation, tool UI, or tool registry support for tools/ListMcpResourcesTool. |

### `tools/LSPTool`

- Files: 6
- Lines: 2005
- Important anchors: 36
- Public surface entries: 21
- Role: Inference: model-callable tool implementations, prompts, permissions, and tool UI.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tools/LSPTool/LSPTool.ts` | 860 | 3 | line 53 `MAX_LSP_FILE_SIZE_BYTES`; line 59 `inputSchema`; line 87 `InputSchema` | Inference: tool implementation, tool UI, or tool registry support for tools/LSPTool. |
| `restored-src/src/tools/LSPTool/formatters.ts` | 592 | 8 | line 24 `formatUri`; line 78 `groupByFile`; line 99 `formatLocation` | Inference: tool implementation, tool UI, or tool registry support for tools/LSPTool. |
| `restored-src/src/tools/LSPTool/UI.tsx` | 227 | 4 | line 61 `LSPResultSummary`; line 160 `userFacingName`; line 163 `renderToolUseMessage` | Inference: Ink/React UI surface for tools/LSPTool. |
| `restored-src/src/tools/LSPTool/schemas.ts` | 215 | 3 | line 8 `lspToolInputSchema`; line 196 `LSPToolInput`; line 201 `isValidLSPOperation` | Inference: tool implementation, tool UI, or tool registry support for tools/LSPTool. |
| `restored-src/src/tools/LSPTool/symbolContext.ts` | 90 | 1 | line 6 `MAX_READ_BYTES`; line 21 `getSymbolAtPosition` | Inference: tool implementation, tool UI, or tool registry support for tools/LSPTool. |
| `restored-src/src/tools/LSPTool/prompt.ts` | 21 | 2 | line 1 `LSP_TOOL_NAME`; line 3 `DESCRIPTION` | Inference: tool implementation, tool UI, or tool registry support for tools/LSPTool. |

### `tools/McpAuthTool`

- Files: 1
- Lines: 215
- Important anchors: 12
- Public surface entries: 2
- Role: Inference: model-callable tool implementations, prompts, permissions, and tool UI.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tools/McpAuthTool/McpAuthTool.ts` | 215 | 2 | line 23 `inputSchema`; line 24 `InputSchema`; line 26 `McpAuthOutput` | Inference: tool implementation, tool UI, or tool registry support for tools/McpAuthTool. |

### `tools/MCPTool`

- Files: 4
- Lines: 1086
- Important anchors: 30
- Public surface entries: 14
- Role: Inference: model-callable tool implementations, prompts, permissions, and tool UI.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tools/MCPTool/classifyForCollapse.ts` | 604 | 1 | line 14 `SEARCH_TOOLS`; line 142 `READ_TOOLS`; line 588 `normalize` | Inference: tool implementation, tool UI, or tool registry support for tools/MCPTool. |
| `restored-src/src/tools/MCPTool/UI.tsx` | 402 | 6 | line 21 `MCP_OUTPUT_WARNING_THRESHOLD_TOKENS`; line 26 `MAX_INPUT_VALUE_CHARS`; line 30 `MAX_FLAT_JSON_KEYS` | Inference: Ink/React UI surface for tools/MCPTool. |
| `restored-src/src/tools/MCPTool/MCPTool.ts` | 77 | 5 | line 14 `inputSchema`; line 15 `InputSchema`; line 17 `outputSchema` | Inference: tool implementation, tool UI, or tool registry support for tools/MCPTool. |
| `restored-src/src/tools/MCPTool/prompt.ts` | 3 | 2 | line 2 `PROMPT`; line 3 `DESCRIPTION` | Inference: tool implementation, tool UI, or tool registry support for tools/MCPTool. |

### `tools/NotebookEditTool`

- Files: 4
- Lines: 587
- Important anchors: 20
- Public surface entries: 12
- Role: Inference: model-callable tool implementations, prompts, permissions, and tool UI.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tools/NotebookEditTool/NotebookEditTool.ts` | 490 | 4 | line 30 `inputSchema`; line 58 `InputSchema`; line 60 `outputSchema` | Inference: tool implementation, tool UI, or tool registry support for tools/NotebookEditTool. |
| `restored-src/src/tools/NotebookEditTool/UI.tsx` | 92 | 5 | line 16 `getToolUseSummary`; line 22 `renderToolUseMessage`; line 48 `renderToolUseRejectedMessage` | Inference: Ink/React UI surface for tools/NotebookEditTool. |
| `restored-src/src/tools/NotebookEditTool/prompt.ts` | 3 | 2 | line 1 `DESCRIPTION`; line 3 `PROMPT` | Inference: tool implementation, tool UI, or tool registry support for tools/NotebookEditTool. |
| `restored-src/src/tools/NotebookEditTool/constants.ts` | 2 | 1 | line 2 `NOTEBOOK_EDIT_TOOL_NAME` | Inference: tool implementation, tool UI, or tool registry support for tools/NotebookEditTool. |

### `tools/PowerShellTool`

- Files: 14
- Lines: 8959
- Important anchors: 105
- Public surface entries: 45
- Role: Inference: model-callable tool implementations, prompts, permissions, and tool UI.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tools/PowerShellTool/pathValidation.ts` | 2049 | 3 | line 46 `MAX_DIRS_TO_LIST`; line 50 `GLOB_PATTERN_REGEX`; line 52 `FileOperationType` | Inference: tool implementation, tool UI, or tool registry support for tools/PowerShellTool. |
| `restored-src/src/tools/PowerShellTool/readOnlyValidation.ts` | 1823 | 10 | line 12 `ParsedStatement`; line 32 `DOTNET_READ_ONLY_FLAGS`; line 39 `CommandConfig` | Inference: tool implementation, tool UI, or tool registry support for tools/PowerShellTool. |
| `restored-src/src/tools/PowerShellTool/powershellPermissions.ts` | 1648 | 4 | line 62 `PS_ASSIGN_PREFIX_RE`; line 70 `GIT_SAFETY_WRITE_CMDLETS`; line 96 `GIT_SAFETY_ARCHIVE_EXTRACTORS` | Inference: tool implementation, tool UI, or tool registry support for tools/PowerShellTool. |
| `restored-src/src/tools/PowerShellTool/powershellSecurity.ts` | 1090 | 1 | line 30 `PowerShellSecurityResult`; line 35 `POWERSHELL_EXECUTABLES`; line 46 `isPowerShellExecutable` | Inference: tool implementation, tool UI, or tool registry support for tools/PowerShellTool. |
| `restored-src/src/tools/PowerShellTool/PowerShellTool.tsx` | 1000 | 5 | line 48 `EOL`; line 54 `PS_SEARCH_COMMANDS`; line 67 `PS_READ_COMMANDS` | Inference: React component or UI helper for tools/PowerShellTool. |
| `restored-src/src/tools/PowerShellTool/modeValidation.ts` | 404 | 2 | line 33 `ACCEPT_EDITS_ALLOWED_CMDLETS`; line 40 `isAcceptEditsAllowedCmdlet`; line 56 `LINK_ITEM_TYPES` | Inference: tool implementation, tool UI, or tool registry support for tools/PowerShellTool. |
| `restored-src/src/tools/PowerShellTool/clmTypes.ts` | 211 | 3 | line 18 `CLM_ALLOWED_TYPES`; line 194 `normalizeTypeName`; line 209 `isClmAllowedType` | Inference: tool implementation, tool UI, or tool registry support for tools/PowerShellTool. |
| `restored-src/src/tools/PowerShellTool/gitSafety.ts` | 176 | 2 | line 23 `resolveCwdReentry`; line 48 `normalizeGitPathArg`; line 89 `GIT_INTERNAL_PREFIXES` | Inference: tool implementation, tool UI, or tool registry support for tools/PowerShellTool. |
| `restored-src/src/tools/PowerShellTool/prompt.ts` | 145 | 3 | line 5 `PowerShellEdition`; line 18 `getDefaultTimeoutMs`; line 22 `getMaxTimeoutMs` | Inference: tool implementation, tool UI, or tool registry support for tools/PowerShellTool. |
| `restored-src/src/tools/PowerShellTool/commandSemantics.ts` | 142 | 2 | line 20 `CommandSemantic`; line 32 `DEFAULT_SEMANTIC`; line 41 `GREP_SEMANTIC` | Inference: tool implementation, tool UI, or tool registry support for tools/PowerShellTool. |
| `restored-src/src/tools/PowerShellTool/UI.tsx` | 130 | 5 | line 17 `MAX_COMMAND_DISPLAY_LINES`; line 18 `MAX_COMMAND_DISPLAY_CHARS`; line 19 `renderToolUseMessage` | Inference: Ink/React UI surface for tools/PowerShellTool. |
| `restored-src/src/tools/PowerShellTool/destructiveCommandWarning.ts` | 109 | 1 | line 7 `DestructivePattern`; line 12 `DESTRUCTIVE_PATTERNS`; line 102 `getDestructiveCommandWarning` | Inference: tool implementation, tool UI, or tool registry support for tools/PowerShellTool. |
| `restored-src/src/tools/PowerShellTool/commonParameters.ts` | 30 | 3 | line 12 `COMMON_SWITCHES`; line 14 `COMMON_VALUE_PARAMS`; line 27 `COMMON_PARAMETERS` | Inference: tool implementation, tool UI, or tool registry support for tools/PowerShellTool. |
| `restored-src/src/tools/PowerShellTool/toolName.ts` | 2 | 1 | line 2 `POWERSHELL_TOOL_NAME` | Inference: tool implementation, tool UI, or tool registry support for tools/PowerShellTool. |

### `tools/ReadMcpResourceTool`

- Files: 3
- Lines: 210
- Important anchors: 17
- Public surface entries: 9
- Role: Inference: model-callable tool implementations, prompts, permissions, and tool UI.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tools/ReadMcpResourceTool/ReadMcpResourceTool.ts` | 158 | 4 | line 2 `ReadResourceResult`; line 22 `inputSchema`; line 28 `InputSchema` | Inference: tool implementation, tool UI, or tool registry support for tools/ReadMcpResourceTool. |
| `restored-src/src/tools/ReadMcpResourceTool/UI.tsx` | 36 | 3 | line 10 `renderToolUseMessage`; line 16 `userFacingName`; line 19 `renderToolResultMessage` | Inference: Ink/React UI surface for tools/ReadMcpResourceTool. |
| `restored-src/src/tools/ReadMcpResourceTool/prompt.ts` | 16 | 2 | line 1 `DESCRIPTION`; line 10 `PROMPT` | Inference: tool implementation, tool UI, or tool registry support for tools/ReadMcpResourceTool. |

### `tools/registry`

- Files: 4
- Lines: 427
- Important anchors: 17
- Public surface entries: 25
- Role: Inference: model-callable tool implementations, prompts, permissions, and tool UI.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tools/registry/baseTools.ts` | 257 | 21 | line 47 `REPLTool`; line 51 `SuggestBackgroundPRTool`; line 56 `SleepTool` | Inference: tool implementation, tool UI, or tool registry support for tools/registry. |
| `restored-src/src/tools/registry/runtimeTools.ts` | 81 | 1 | line 24 `getTools` | Inference: tool implementation, tool UI, or tool registry support for tools/registry. |
| `restored-src/src/tools/registry/toolPool.ts` | 68 | 2 | line 23 `assembleToolPool`; line 40 `byName`; line 61 `getMergedTools` | Inference: tool implementation, tool UI, or tool registry support for tools/registry. |
| `restored-src/src/tools/registry/filtering.ts` | 21 | 1 | line 13 `filterToolsByDenyRules` | Inference: tool implementation, tool UI, or tool registry support for tools/registry. |

### `tools/RemoteTriggerTool`

- Files: 3
- Lines: 192
- Important anchors: 17
- Public surface entries: 8
- Role: Inference: model-callable tool implementations, prompts, permissions, and tool UI.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tools/RemoteTriggerTool/RemoteTriggerTool.ts` | 161 | 3 | line 18 `inputSchema`; line 32 `InputSchema`; line 33 `Input` | Inference: tool implementation, tool UI, or tool registry support for tools/RemoteTriggerTool. |
| `restored-src/src/tools/RemoteTriggerTool/UI.tsx` | 16 | 2 | line 6 `renderToolUseMessage`; line 9 `renderToolResultMessage` | Inference: Ink/React UI surface for tools/RemoteTriggerTool. |
| `restored-src/src/tools/RemoteTriggerTool/prompt.ts` | 15 | 3 | line 1 `REMOTE_TRIGGER_TOOL_NAME`; line 3 `DESCRIPTION`; line 6 `PROMPT` | Inference: tool implementation, tool UI, or tool registry support for tools/RemoteTriggerTool. |

### `tools/REPLTool`

- Files: 2
- Lines: 85
- Important anchors: 4
- Public surface entries: 4
- Role: Inference: model-callable tool implementations, prompts, permissions, and tool UI.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tools/REPLTool/constants.ts` | 46 | 3 | line 11 `REPL_TOOL_NAME`; line 23 `isReplModeEnabled`; line 37 `REPL_ONLY_TOOLS` | Inference: tool implementation, tool UI, or tool registry support for tools/REPLTool. |
| `restored-src/src/tools/REPLTool/primitiveTools.ts` | 39 | 1 | line 28 `getReplPrimitiveTools` | Inference: tool implementation, tool UI, or tool registry support for tools/REPLTool. |

### `tools/ScheduleCronTool`

- Files: 5
- Lines: 543
- Important anchors: 54
- Public surface entries: 24
- Role: Inference: model-callable tool implementations, prompts, permissions, and tool UI.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tools/ScheduleCronTool/CronCreateTool.ts` | 157 | 2 | line 25 `MAX_JOBS`; line 27 `inputSchema`; line 43 `InputSchema` | Inference: tool implementation, tool UI, or tool registry support for tools/ScheduleCronTool. |
| `restored-src/src/tools/ScheduleCronTool/prompt.ts` | 135 | 12 | line 8 `DEFAULT_MAX_AGE_DAYS`; line 36 `isKairosCronEnabled`; line 56 `isDurableCronEnabled` | Inference: tool implementation, tool UI, or tool registry support for tools/ScheduleCronTool. |
| `restored-src/src/tools/ScheduleCronTool/CronListTool.ts` | 97 | 2 | line 17 `inputSchema`; line 18 `InputSchema`; line 20 `outputSchema` | Inference: tool implementation, tool UI, or tool registry support for tools/ScheduleCronTool. |
| `restored-src/src/tools/ScheduleCronTool/CronDeleteTool.ts` | 95 | 2 | line 20 `inputSchema`; line 25 `InputSchema`; line 27 `outputSchema` | Inference: tool implementation, tool UI, or tool registry support for tools/ScheduleCronTool. |
| `restored-src/src/tools/ScheduleCronTool/UI.tsx` | 59 | 6 | line 11 `renderCreateToolUseMessage`; line 17 `renderCreateResultMessage`; line 28 `renderDeleteToolUseMessage` | Inference: Ink/React UI surface for tools/ScheduleCronTool. |

### `tools/SendMessageTool`

- Files: 4
- Lines: 997
- Important anchors: 17
- Public surface entries: 13
- Role: Inference: model-callable tool implementations, prompts, permissions, and tool UI.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tools/SendMessageTool/SendMessageTool.ts` | 917 | 8 | line 46 `StructuredMessage`; line 67 `inputSchema`; line 88 `InputSchema` | Inference: tool implementation, tool UI, or tool registry support for tools/SendMessageTool. |
| `restored-src/src/tools/SendMessageTool/prompt.ts` | 49 | 2 | line 3 `DESCRIPTION`; line 5 `getPrompt` | Inference: tool implementation, tool UI, or tool registry support for tools/SendMessageTool. |
| `restored-src/src/tools/SendMessageTool/UI.tsx` | 30 | 2 | line 6 `renderToolUseMessage`; line 15 `renderToolResultMessage` | Inference: Ink/React UI surface for tools/SendMessageTool. |
| `restored-src/src/tools/SendMessageTool/constants.ts` | 1 | 1 | line 1 `SEND_MESSAGE_TOOL_NAME` | Inference: tool implementation, tool UI, or tool registry support for tools/SendMessageTool. |

### `tools/shared`

- Files: 2
- Lines: 1370
- Important anchors: 24
- Public surface entries: 11
- Role: Inference: model-callable tool implementations, prompts, permissions, and tool UI.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tools/shared/spawnMultiAgent.ts` | 1093 | 5 | line 72 `getDefaultTeammateModel`; line 93 `resolveTeammateModel`; line 107 `SpawnOutput` | Inference: React component or UI helper for tools/shared. |
| `restored-src/src/tools/shared/gitOperationTracking.ts` | 277 | 6 | line 23 `gitCmdRe`; line 29 `GIT_COMMIT_RE`; line 30 `GIT_PUSH_RE` | Inference: tool implementation, tool UI, or tool registry support for tools/shared. |

### `tools/SkillTool`

- Files: 4
- Lines: 1477
- Important anchors: 33
- Public surface entries: 22
- Role: Inference: model-callable tool implementations, prompts, permissions, and tool UI.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tools/SkillTool/SkillTool.ts` | 1108 | 5 | line 81 `getAllCommands`; line 97 `Progress`; line 108 `remoteSkillModules` | Inference: tool implementation, tool UI, or tool registry support for tools/SkillTool. |
| `restored-src/src/tools/SkillTool/prompt.ts` | 241 | 11 | line 21 `SKILL_BUDGET_CONTEXT_PERCENT`; line 22 `CHARS_PER_TOKEN`; line 23 `DEFAULT_CHAR_BUDGET` | Inference: tool implementation, tool UI, or tool registry support for tools/SkillTool. |
| `restored-src/src/tools/SkillTool/UI.tsx` | 127 | 5 | line 17 `Input`; line 18 `MAX_PROGRESS_MESSAGES_TO_SHOW`; line 19 `INITIALIZING_TEXT` | Inference: Ink/React UI surface for tools/SkillTool. |
| `restored-src/src/tools/SkillTool/constants.ts` | 1 | 1 | line 1 `SKILL_TOOL_NAME` | Inference: tool implementation, tool UI, or tool registry support for tools/SkillTool. |

### `tools/SleepTool`

- Files: 1
- Lines: 17
- Important anchors: 3
- Public surface entries: 3
- Role: Inference: model-callable tool implementations, prompts, permissions, and tool UI.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tools/SleepTool/prompt.ts` | 17 | 3 | line 3 `SLEEP_TOOL_NAME`; line 5 `DESCRIPTION`; line 7 `SLEEP_TOOL_PROMPT` | Inference: tool implementation, tool UI, or tool registry support for tools/SleepTool. |

### `tools/SyntheticOutputTool`

- Files: 1
- Lines: 163
- Important anchors: 12
- Public surface entries: 5
- Role: Inference: model-callable tool implementations, prompts, permissions, and tool UI.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tools/SyntheticOutputTool/SyntheticOutputTool.ts` | 163 | 5 | line 11 `inputSchema`; line 12 `InputSchema`; line 14 `outputSchema` | Inference: tool implementation, tool UI, or tool registry support for tools/SyntheticOutputTool. |

### `tools/TaskCreateTool`

- Files: 3
- Lines: 195
- Important anchors: 15
- Public surface entries: 5
- Role: Inference: model-callable tool implementations, prompts, permissions, and tool UI.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tools/TaskCreateTool/TaskCreateTool.ts` | 138 | 2 | line 18 `inputSchema`; line 34 `InputSchema`; line 36 `outputSchema` | Inference: tool implementation, tool UI, or tool registry support for tools/TaskCreateTool. |
| `restored-src/src/tools/TaskCreateTool/prompt.ts` | 56 | 2 | line 3 `DESCRIPTION`; line 5 `getPrompt` | Inference: tool implementation, tool UI, or tool registry support for tools/TaskCreateTool. |
| `restored-src/src/tools/TaskCreateTool/constants.ts` | 1 | 1 | line 1 `TASK_CREATE_TOOL_NAME` | Inference: tool implementation, tool UI, or tool registry support for tools/TaskCreateTool. |

### `tools/TaskGetTool`

- Files: 3
- Lines: 153
- Important anchors: 15
- Public surface entries: 5
- Role: Inference: model-callable tool implementations, prompts, permissions, and tool UI.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tools/TaskGetTool/TaskGetTool.ts` | 128 | 2 | line 13 `inputSchema`; line 18 `InputSchema`; line 20 `outputSchema` | Inference: tool implementation, tool UI, or tool registry support for tools/TaskGetTool. |
| `restored-src/src/tools/TaskGetTool/prompt.ts` | 24 | 2 | line 1 `DESCRIPTION`; line 3 `PROMPT` | Inference: tool implementation, tool UI, or tool registry support for tools/TaskGetTool. |
| `restored-src/src/tools/TaskGetTool/constants.ts` | 1 | 1 | line 1 `TASK_GET_TOOL_NAME` | Inference: tool implementation, tool UI, or tool registry support for tools/TaskGetTool. |

### `tools/TaskListTool`

- Files: 3
- Lines: 166
- Important anchors: 15
- Public surface entries: 5
- Role: Inference: model-callable tool implementations, prompts, permissions, and tool UI.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tools/TaskListTool/TaskListTool.ts` | 116 | 2 | line 13 `inputSchema`; line 14 `InputSchema`; line 16 `outputSchema` | Inference: tool implementation, tool UI, or tool registry support for tools/TaskListTool. |
| `restored-src/src/tools/TaskListTool/prompt.ts` | 49 | 2 | line 3 `DESCRIPTION`; line 5 `getPrompt` | Inference: tool implementation, tool UI, or tool registry support for tools/TaskListTool. |
| `restored-src/src/tools/TaskListTool/constants.ts` | 1 | 1 | line 1 `TASK_LIST_TOOL_NAME` | Inference: tool implementation, tool UI, or tool registry support for tools/TaskListTool. |

### `tools/TaskOutputTool`

- Files: 2
- Lines: 584
- Important anchors: 13
- Public surface entries: 4
- Role: Inference: model-callable tool implementations, prompts, permissions, and tool UI.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tools/TaskOutputTool/TaskOutputTool.tsx` | 583 | 3 | line 30 `inputSchema`; line 35 `InputSchema`; line 36 `TaskOutputToolInput` | Inference: Ink/React UI surface for tools/TaskOutputTool. |
| `restored-src/src/tools/TaskOutputTool/constants.ts` | 1 | 1 | line 1 `TASK_OUTPUT_TOOL_NAME` | Inference: tool implementation, tool UI, or tool registry support for tools/TaskOutputTool. |

### `tools/TaskStopTool`

- Files: 3
- Lines: 179
- Important anchors: 19
- Public surface entries: 6
- Role: Inference: model-callable tool implementations, prompts, permissions, and tool UI.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tools/TaskStopTool/TaskStopTool.ts` | 131 | 2 | line 10 `inputSchema`; line 20 `InputSchema`; line 22 `outputSchema` | Inference: tool implementation, tool UI, or tool registry support for tools/TaskStopTool. |
| `restored-src/src/tools/TaskStopTool/UI.tsx` | 40 | 2 | line 7 `renderToolUseMessage`; line 10 `MAX_COMMAND_DISPLAY_LINES`; line 11 `MAX_COMMAND_DISPLAY_CHARS` | Inference: Ink/React UI surface for tools/TaskStopTool. |
| `restored-src/src/tools/TaskStopTool/prompt.ts` | 8 | 2 | line 1 `TASK_STOP_TOOL_NAME`; line 3 `DESCRIPTION` | Inference: tool implementation, tool UI, or tool registry support for tools/TaskStopTool. |

### `tools/TaskUpdateTool`

- Files: 3
- Lines: 484
- Important anchors: 15
- Public surface entries: 5
- Role: Inference: model-callable tool implementations, prompts, permissions, and tool UI.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tools/TaskUpdateTool/TaskUpdateTool.ts` | 406 | 2 | line 18 `TaskStatus`; line 33 `inputSchema`; line 67 `InputSchema` | Inference: tool implementation, tool UI, or tool registry support for tools/TaskUpdateTool. |
| `restored-src/src/tools/TaskUpdateTool/prompt.ts` | 77 | 2 | line 1 `DESCRIPTION`; line 3 `PROMPT` | Inference: tool implementation, tool UI, or tool registry support for tools/TaskUpdateTool. |
| `restored-src/src/tools/TaskUpdateTool/constants.ts` | 1 | 1 | line 1 `TASK_UPDATE_TOOL_NAME` | Inference: tool implementation, tool UI, or tool registry support for tools/TaskUpdateTool. |

### `tools/TeamCreateTool`

- Files: 4
- Lines: 359
- Important anchors: 15
- Public surface entries: 6
- Role: Inference: model-callable tool implementations, prompts, permissions, and tool UI.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tools/TeamCreateTool/TeamCreateTool.ts` | 240 | 3 | line 37 `inputSchema`; line 50 `InputSchema`; line 52 `Output` | Inference: tool implementation, tool UI, or tool registry support for tools/TeamCreateTool. |
| `restored-src/src/tools/TeamCreateTool/prompt.ts` | 113 | 1 | line 1 `getPrompt` | Inference: tool implementation, tool UI, or tool registry support for tools/TeamCreateTool. |
| `restored-src/src/tools/TeamCreateTool/UI.tsx` | 5 | 1 | line 3 `renderToolUseMessage` | Inference: React component or UI helper for tools/TeamCreateTool. |
| `restored-src/src/tools/TeamCreateTool/constants.ts` | 1 | 1 | line 1 `TEAM_CREATE_TOOL_NAME` | Inference: tool implementation, tool UI, or tool registry support for tools/TeamCreateTool. |

### `tools/TeamDeleteTool`

- Files: 4
- Lines: 175
- Important anchors: 16
- Public surface entries: 7
- Role: Inference: model-callable tool implementations, prompts, permissions, and tool UI.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tools/TeamDeleteTool/TeamDeleteTool.ts` | 139 | 3 | line 21 `inputSchema`; line 22 `InputSchema`; line 24 `Output` | Inference: tool implementation, tool UI, or tool registry support for tools/TeamDeleteTool. |
| `restored-src/src/tools/TeamDeleteTool/UI.tsx` | 19 | 2 | line 4 `renderToolUseMessage`; line 7 `renderToolResultMessage` | Inference: React component or UI helper for tools/TeamDeleteTool. |
| `restored-src/src/tools/TeamDeleteTool/prompt.ts` | 16 | 1 | line 1 `getPrompt` | Inference: tool implementation, tool UI, or tool registry support for tools/TeamDeleteTool. |
| `restored-src/src/tools/TeamDeleteTool/constants.ts` | 1 | 1 | line 1 `TEAM_DELETE_TOOL_NAME` | Inference: tool implementation, tool UI, or tool registry support for tools/TeamDeleteTool. |

### `tools/testing`

- Files: 1
- Lines: 73
- Important anchors: 12
- Public surface entries: 1
- Role: Inference: model-callable tool implementations, prompts, permissions, and tool UI.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tools/testing/TestingPermissionTool.tsx` | 73 | 1 | line 9 `NAME`; line 10 `inputSchema`; line 11 `InputSchema` | Inference: tool implementation, tool UI, or tool registry support for tools/testing. |

### `tools/TodoWriteTool`

- Files: 3
- Lines: 300
- Important anchors: 15
- Public surface entries: 5
- Role: Inference: model-callable tool implementations, prompts, permissions, and tool UI.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tools/TodoWriteTool/prompt.ts` | 184 | 2 | line 3 `PROMPT`; line 183 `DESCRIPTION` | Inference: tool implementation, tool UI, or tool registry support for tools/TodoWriteTool. |
| `restored-src/src/tools/TodoWriteTool/TodoWriteTool.ts` | 115 | 2 | line 13 `inputSchema`; line 18 `InputSchema`; line 20 `outputSchema` | Inference: tool implementation, tool UI, or tool registry support for tools/TodoWriteTool. |
| `restored-src/src/tools/TodoWriteTool/constants.ts` | 1 | 1 | line 1 `TODO_WRITE_TOOL_NAME` | Inference: tool implementation, tool UI, or tool registry support for tools/TodoWriteTool. |

### `tools/ToolSearchTool`

- Files: 3
- Lines: 593
- Important anchors: 23
- Public surface entries: 10
- Role: Inference: model-callable tool implementations, prompts, permissions, and tool UI.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tools/ToolSearchTool/ToolSearchTool.ts` | 471 | 5 | line 21 `inputSchema`; line 35 `InputSchema`; line 37 `outputSchema` | Inference: tool implementation, tool UI, or tool registry support for tools/ToolSearchTool. |
| `restored-src/src/tools/ToolSearchTool/prompt.ts` | 121 | 4 | line 9 `BRIEF_TOOL_NAME`; line 15 `SEND_USER_FILE_TOOL_NAME`; line 23 `TOOL_SEARCH_TOOL_NAME` | Inference: tool implementation, tool UI, or tool registry support for tools/ToolSearchTool. |
| `restored-src/src/tools/ToolSearchTool/constants.ts` | 1 | 1 | line 1 `TOOL_SEARCH_TOOL_NAME` | Inference: tool implementation, tool UI, or tool registry support for tools/ToolSearchTool. |

### `tools/WebFetchTool`

- Files: 5
- Lines: 1131
- Important anchors: 33
- Public surface entries: 18
- Role: Inference: model-callable tool implementations, prompts, permissions, and tool UI.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tools/WebFetchTool/utils.ts` | 530 | 7 | line 21 `DomainBlockedError`; line 28 `DomainCheckFailedError`; line 37 `EgressBlockedError` | Inference: tool implementation, tool UI, or tool registry support for tools/WebFetchTool. |
| `restored-src/src/tools/WebFetchTool/WebFetchTool.ts` | 318 | 2 | line 18 `FetchedContent`; line 24 `inputSchema`; line 30 `InputSchema` | Inference: tool implementation, tool UI, or tool registry support for tools/WebFetchTool. |
| `restored-src/src/tools/WebFetchTool/preapproved.ts` | 166 | 2 | line 14 `PREAPPROVED_HOSTS`; line 154 `isPreapprovedHost` | Inference: tool implementation, tool UI, or tool registry support for tools/WebFetchTool. |
| `restored-src/src/tools/WebFetchTool/UI.tsx` | 71 | 4 | line 9 `renderToolUseMessage`; line 29 `renderToolUseProgressMessage`; line 34 `renderToolResultMessage` | Inference: Ink/React UI surface for tools/WebFetchTool. |
| `restored-src/src/tools/WebFetchTool/prompt.ts` | 46 | 3 | line 1 `WEB_FETCH_TOOL_NAME`; line 3 `DESCRIPTION`; line 23 `makeSecondaryModelPrompt` | Inference: tool implementation, tool UI, or tool registry support for tools/WebFetchTool. |

### `tools/WebSearchTool`

- Files: 3
- Lines: 569
- Important anchors: 19
- Public surface entries: 10
- Role: Inference: model-callable tool implementations, prompts, permissions, and tool UI.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/tools/WebSearchTool/WebSearchTool.ts` | 435 | 4 | line 25 `inputSchema`; line 38 `InputSchema`; line 40 `Input` | Inference: tool implementation, tool UI, or tool registry support for tools/WebSearchTool. |
| `restored-src/src/tools/WebSearchTool/UI.tsx` | 100 | 4 | line 8 `getSearchSummary`; line 25 `renderToolUseMessage`; line 55 `renderToolUseProgressMessage` | Inference: Ink/React UI surface for tools/WebSearchTool. |
| `restored-src/src/tools/WebSearchTool/prompt.ts` | 34 | 2 | line 3 `WEB_SEARCH_TOOL_NAME`; line 5 `getWebSearchPrompt` | Inference: tool implementation, tool UI, or tool registry support for tools/WebSearchTool. |

### `types`

- Files: 7
- Lines: 2071
- Important anchors: 75
- Public surface entries: 117
- Role: Inference: exports `LocalCommandResult`, `PromptCommand`, `LocalCommandCall`, `LocalCommandModule` for `types`.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/types/permissions.ts` | 441 | 31 | line 24 `ExternalPermissionMode`; line 28 `InternalPermissionMode`; line 29 `PermissionMode` | Inference: type, schema, or validation definitions for types. |
| `restored-src/src/types/textInputTypes.ts` | 387 | 14 | line 15 `InlineGhostText`; line 27 `BaseTextInputProps`; line 207 `VimTextInputProps` | Inference: Ink/React UI surface for types. |
| `restored-src/src/types/plugin.ts` | 363 | 11 | line 11 `PluginAuthor`; line 18 `BuiltinPluginDefinition`; line 37 `PluginRepository` | Inference: type, schema, or validation definitions for types. |
| `restored-src/src/types/logs.ts` | 330 | 25 | line 8 `SerializedMessage`; line 19 `LogOption`; line 55 `SummaryMessage` | Inference: type, schema, or validation definitions for types. |
| `restored-src/src/types/hooks.ts` | 290 | 16 | line 22 `isHookEvent`; line 28 `promptRequestSchema`; line 42 `PromptRequest` | Inference: type, schema, or validation definitions for types. |
| `restored-src/src/types/command.ts` | 216 | 15 | line 16 `LocalCommandResult`; line 25 `PromptCommand`; line 62 `LocalCommandCall` | Inference: tool implementation, tool UI, or tool registry support for types. |
| `restored-src/src/types/ids.ts` | 44 | 5 | line 10 `SessionId`; line 17 `AgentId`; line 23 `asSessionId` | Inference: type, schema, or validation definitions for types. |

### `types/generated/events_mono/claude_code/v1`

- Files: 1
- Lines: 865
- Important anchors: 12
- Public surface entries: 8
- Role: Inference: exports `GitHubActionsMetadata`, `EnvironmentMetadata`, `SlackContext`, `ClaudeCodeInternalEvent` for `types/generated/events_mono/claude_code/v1`.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/types/generated/events_mono/claude_code/v1/claude_code_internal_event.ts` | 865 | 8 | line 12 `GitHubActionsMetadata`; line 22 `EnvironmentMetadata`; line 68 `SlackContext` | Inference: type, schema, or validation definitions for types/generated/events_mono/claude_code/v1. |

### `types/generated/events_mono/common/v1`

- Files: 1
- Lines: 100
- Important anchors: 12
- Public surface entries: 2
- Role: Inference: exports `PublicApiAuth`, `PublicApiAuth` for `types/generated/events_mono/common/v1`.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/types/generated/events_mono/common/v1/auth.ts` | 100 | 2 | line 10 `PublicApiAuth`; line 16 `createBasePublicApiAuth`; line 20 `PublicApiAuth` | Inference: type, schema, or validation definitions for types/generated/events_mono/common/v1. |

### `types/generated/events_mono/growthbook/v1`

- Files: 1
- Lines: 223
- Important anchors: 12
- Public surface entries: 2
- Role: Inference: exports `GrowthbookExperimentEvent`, `GrowthbookExperimentEvent` for `types/generated/events_mono/growthbook/v1`.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/types/generated/events_mono/growthbook/v1/growthbook_experiment_event.ts` | 223 | 2 | line 16 `GrowthbookExperimentEvent`; line 43 `createBaseGrowthbookExperimentEvent`; line 60 `GrowthbookExperimentEvent` | Inference: type, schema, or validation definitions for types/generated/events_mono/growthbook/v1. |

### `types/generated/google/protobuf`

- Files: 1
- Lines: 187
- Important anchors: 12
- Public surface entries: 2
- Role: Inference: exports `Timestamp`, `Timestamp` for `types/generated/google/protobuf`.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/types/generated/google/protobuf/timestamp.ts` | 187 | 2 | line 100 `Timestamp`; line 116 `createBaseTimestamp`; line 120 `Timestamp` | Inference: type, schema, or validation definitions for types/generated/google/protobuf. |

### `upstreamproxy`

- Files: 2
- Lines: 740
- Important anchors: 23
- Public surface entries: 9
- Role: Inference: exports `encodeChunk`, `decodeChunk`, `UpstreamProxyRelay`, `startUpstreamProxyRelay` for `upstreamproxy`.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/upstreamproxy/relay.ts` | 455 | 5 | line 31 `WSCtor`; line 37 `WebSocketLike`; line 51 `MAX_CHUNK_BYTES` | Inference: exports `encodeChunk`, `decodeChunk`, `UpstreamProxyRelay`, `startUpstreamProxyRelay` for upstreamproxy. |
| `restored-src/src/upstreamproxy/upstreamproxy.ts` | 285 | 4 | line 31 `SESSION_TOKEN_PATH`; line 32 `SYSTEM_CA_BUNDLE`; line 37 `NO_PROXY_LIST` | Inference: exports `SESSION_TOKEN_PATH`, `initUpstreamProxy`, `getUpstreamProxyEnv`, `resetUpstreamProxyForTests` for upstreamproxy. |

### `utils`

- Files: 298
- Lines: 90759
- Important anchors: 2229
- Public surface entries: 2030
- Role: Inference: shared utilities and cross-cutting runtime helpers.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/utils/messages.ts` | 5512 | 114 | line 185 `withMemoryCorrectionHint`; line 200 `deriveShortMessageId`; line 207 `INTERRUPT_MESSAGE` | Inference: tool implementation, tool UI, or tool registry support for utils. |
| `restored-src/src/utils/sessionStorage.ts` | 5105 | 94 | line 139 `isTranscriptMessage`; line 154 `isChainParticipant`; line 194 `isEphemeralToolProgress` | Inference: tool implementation, tool UI, or tool registry support for utils. |
| `restored-src/src/utils/hooks.ts` | 5022 | 38 | line 176 `getSessionEndHookTimeoutMs`; line 286 `shouldSkipHookDueToTrust`; line 330 `HookBlockingError` | Inference: tool implementation, tool UI, or tool registry support for utils. |
| `restored-src/src/utils/attachments.ts` | 3997 | 51 | line 295 `FileAttachment`; line 307 `CompactFileReferenceAttachment`; line 314 `PDFReferenceAttachment` | Inference: tool implementation, tool UI, or tool registry support for utils. |
| `restored-src/src/utils/auth.ts` | 2002 | 57 | line 100 `isAnthropicAuthEnabled`; line 153 `getAuthTokenSource`; line 208 `ApiKeySource` | Inference: shared utility module for utils. |
| `restored-src/src/utils/config.ts` | 1817 | 47 | line 54 `PastedContent`; line 64 `SerializedStructuredHistoryEntry`; line 69 `HistoryEntry` | Inference: shared utility module for utils. |
| `restored-src/src/utils/Cursor.ts` | 1530 | 18 | line 26 `pushToKillRing`; line 51 `getLastKill`; line 55 `getKillRingItem` | Inference: shared utility module for utils. |
| `restored-src/src/utils/worktree.ts` | 1519 | 20 | line 66 `validateWorktreeSlug`; line 140 `WorktreeSession`; line 158 `getCurrentWorktreeSession` | Inference: shared utility module for utils. |
| `restored-src/src/utils/ide.ts` | 1494 | 31 | line 92 `DetectedIDEInfo`; line 102 `IdeType`; line 259 `isVSCodeIde` | Inference: shared utility module for utils. |
| `restored-src/src/utils/claudemd.ts` | 1479 | 21 | line 82 `teamMemPaths`; line 87 `hasLoggedInitialLoad`; line 89 `MEMORY_INSTRUCTION_PROMPT` | Inference: shared utility module for utils. |
| `restored-src/src/utils/analyzeContext.ts` | 1382 | 8 | line 75 `TOOL_TOKEN_COUNT_OVERHEAD`; line 111 `ContextCategory`; line 119 `GridSquare` | Inference: tool implementation, tool UI, or tool registry support for utils. |
| `restored-src/src/utils/teleport.tsx` | 1225 | 15 | line 43 `TeleportResult`; line 47 `TeleportProgressStep`; line 48 `TeleportProgressCallback` | Inference: Ink/React UI surface for utils. |
| `restored-src/src/utils/teammateMailbox.ts` | 1183 | 54 | line 43 `TeammateMessage`; line 394 `IdleNotificationMessage`; line 453 `PermissionRequestMessage` | Inference: tool implementation, tool UI, or tool registry support for utils. |
| `restored-src/src/utils/fileHistory.ts` | 1115 | 14 | line 33 `FileHistoryBackup`; line 39 `FileHistorySnapshot`; line 45 `FileHistoryState` | Inference: shared utility module for utils. |
| `restored-src/src/utils/collapseReadSearch.ts` | 1109 | 9 | line 34 `teamMemOps`; line 37 `SNIP_TOOL_NAME`; line 47 `SearchOrReadResult` | Inference: tool implementation, tool UI, or tool registry support for utils. |
| `restored-src/src/utils/stats.ts` | 1061 | 9 | line 26 `DailyActivity`; line 33 `DailyModelTokens`; line 38 `StreakInfo` | Inference: tool implementation, tool UI, or tool registry support for utils. |
| `restored-src/src/utils/toolResultStorage.ts` | 1040 | 29 | line 27 `TOOL_RESULTS_SUBDIR`; line 30 `PERSISTED_OUTPUT_TAG`; line 31 `PERSISTED_OUTPUT_CLOSING_TAG` | Inference: shared utility module for utils. |
| `restored-src/src/utils/commitAttribution.ts` | 961 | 30 | line 83 `getAttributionRepoRoot`; line 98 `getRepoClassCached`; line 106 `isInternalModelRepoCached` | Inference: shared utility module for utils. |
| `restored-src/src/utils/git.ts` | 926 | 28 | line 97 `findGitRoot`; line 195 `findCanonicalGitRoot`; line 212 `gitExe` | Inference: shared utility module for utils. |
| `restored-src/src/utils/imageResizer.ts` | 880 | 12 | line 37 `ImageResizeError`; line 138 `ImageDimensions`; line 145 `ResizeResult` | Inference: tool implementation, tool UI, or tool registry support for utils. |
| `restored-src/src/utils/tasks.ts` | 862 | 31 | line 31 `setLeaderTeamName`; line 43 `clearLeaderTeamName`; line 53 `onTasksUpdated` | Inference: shared utility module for utils. |
| `restored-src/src/utils/words.ts` | 800 | 2 | line 9 `ADJECTIVES`; line 235 `NOUNS`; line 652 `VERBS` | Inference: shared utility module for utils. |
| `restored-src/src/utils/sessionStoragePortable.ts` | 793 | 18 | line 17 `LITE_READ_BUF_SIZE`; line 26 `validateUuid`; line 39 `unescapeJsonString` | Inference: shared utility module for utils. |
| `restored-src/src/utils/fsOperations.ts` | 770 | 12 | line 23 `FsOperations`; line 138 `safeResolvePath`; line 187 `isDuplicatePath` | Inference: shared utility module for utils. |
| `restored-src/src/utils/toolSearch.ts` | 756 | 13 | line 115 `getAutoToolSearchCharThreshold`; line 161 `ToolSearchMode`; line 172 `getToolSearchMode` | Inference: tool implementation, tool UI, or tool registry support for utils. |
| `restored-src/src/utils/api.ts` | 718 | 10 | line 69 `BetaToolWithExtras`; line 80 `CacheScope`; line 81 `SystemPromptBlock` | Inference: tool implementation, tool UI, or tool registry support for utils. |
| `restored-src/src/utils/forkedAgent.ts` | 689 | 13 | line 57 `CacheSafeParams`; line 75 `saveCacheSafeParams`; line 79 `getLastCacheSafeParams` | Inference: tool implementation, tool UI, or tool registry support for utils. |
| `restored-src/src/utils/ripgrep.ts` | 679 | 6 | line 17 `__filename`; line 19 `__dirname`; line 24 `RipgrepConfig` | Inference: shared utility module for utils. |
| `restored-src/src/utils/theme.ts` | 639 | 7 | line 4 `Theme`; line 91 `THEME_NAMES`; line 101 `ThemeName` | Inference: shared utility module for utils. |
| `restored-src/src/utils/doctorDiagnostic.ts` | 625 | 6 | line 11 `InstallMethod`; line 46 `InstallationType`; line 54 `DiagnosticInfo` | Inference: shared utility module for utils. |
| `restored-src/src/utils/handlePromptSubmit.ts` | 610 | 3 | line 17 `PromptInputMode`; line 18 `QueuedCommand`; line 35 `exit` | Inference: tool implementation, tool UI, or tool registry support for utils. |
| `restored-src/src/utils/cleanup.ts` | 602 | 12 | line 33 `CleanupResult`; line 38 `addCleanupResults`; line 48 `convertFileNameToDate` | Inference: shared utility module for utils. |
| `restored-src/src/utils/markdownConfigLoader.ts` | 600 | 8 | line 29 `CLAUDE_CONFIG_DIRECTORIES`; line 38 `ClaudeConfigDirectory`; line 40 `MarkdownFile` | Inference: shared utility module for utils. |
| `restored-src/src/utils/conversationRecovery.ts` | 597 | 8 | line 55 `BRIEF_TOOL_NAME`; line 61 `LEGACY_BRIEF_TOOL_NAME`; line 67 `SEND_USER_FILE_TOOL_NAME` | Inference: tool implementation, tool UI, or tool registry support for utils. |
| `restored-src/src/utils/file.ts` | 584 | 25 | line 31 `File`; line 39 `pathExists`; line 48 `MAX_OUTPUT_SIZE` | Inference: shared utility module for utils. |
| `restored-src/src/utils/cronScheduler.ts` | 565 | 4 | line 17 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 22 `CronJitterConfig`; line 23 `CronTask` | Inference: shared utility module for utils. |
| `restored-src/src/utils/autoUpdater.ts` | 561 | 16 | line 35 `InstallStatus`; line 41 `AutoUpdaterResult`; line 47 `MaxVersionConfig` | Inference: shared utility module for utils. |
| `restored-src/src/utils/queryHelpers.ts` | 552 | 4 | line 28 `FileStateCache`; line 39 `PermissionPromptTool`; line 46 `ASK_READ_FILE_STATE_CACHE_SIZE` | Inference: tool implementation, tool UI, or tool registry support for utils. |
| `restored-src/src/utils/sessionRestore.ts` | 551 | 9 | line 64 `ResumeResult`; line 99 `restoreSessionStateFromLog`; line 157 `computeRestoredAttributionState` | Inference: tool implementation, tool UI, or tool registry support for utils. |
| `restored-src/src/utils/messageQueueManager.ts` | 547 | 32 | line 22 `SetAppState`; line 71 `subscribeToCommandQueue`; line 78 `getCommandQueueSnapshot` | Inference: shared utility module for utils. |
| `restored-src/src/utils/fastMode.ts` | 532 | 23 | line 38 `isFastModeEnabled`; line 42 `isFastModeAvailable`; line 72 `getFastModeUnavailableReason` | Inference: shared utility module for utils. |
| `restored-src/src/utils/gitDiff.ts` | 532 | 11 | line 16 `GitDiffStats`; line 22 `PerFileStats`; line 29 `GitDiffResult` | Inference: shared utility module for utils. |
| `restored-src/src/utils/gracefulShutdown.ts` | 529 | 6 | line 59 `cleanupTerminalModes`; line 138 `resumeHintPrinted`; line 144 `printResumeHint` | Inference: shared utility module for utils. |
| `restored-src/src/utils/Shell.ts` | 474 | 8 | line 29 `ExecResult`; line 44 `DEFAULT_TIMEOUT`; line 46 `ShellConfig` | Inference: shared utility module for utils. |
| `restored-src/src/utils/ShellCommand.ts` | 465 | 5 | line 13 `ExecResult`; line 32 `ShellCommand`; line 49 `SIGKILL` | Inference: shared utility module for utils. |
| `restored-src/src/utils/cronTasks.ts` | 458 | 15 | line 30 `CronTask`; line 81 `getCronFilePath`; line 91 `readCronTasks` | Inference: shared utility module for utils. |
| `restored-src/src/utils/listSessionsImpl.ts` | 454 | 5 | line 33 `SessionInfo`; line 47 `ListSessionsOptions`; line 79 `parseSessionInfoFromLite` | Inference: shared utility module for utils. |
| `restored-src/src/utils/betas.ts` | 434 | 13 | line 64 `filterAllowedSdkBetas`; line 92 `modelSupportsISP`; line 125 `modelSupportsContextManagement` | Inference: shared utility module for utils. |
| `restored-src/src/utils/statsCache.ts` | 434 | 11 | line 14 `STATS_CACHE_VERSION`; line 15 `MIN_MIGRATABLE_VERSION`; line 27 `withStatsCacheLock` | Inference: shared utility module for utils. |
| `restored-src/src/utils/tmuxSocket.ts` | 427 | 11 | line 35 `TMUX_COMMAND`; line 91 `getClaudeSocketName`; line 102 `getClaudeSocketPath` | Inference: shared utility module for utils. |
| `restored-src/src/utils/proxy.ts` | 426 | 14 | line 29 `disableKeepAlive`; line 33 `_resetKeepAliveForTesting`; line 41 `getAddressFamily` | Inference: shared utility module for utils. |
| `restored-src/src/utils/imagePaste.ts` | 416 | 9 | line 27 `SupportedPlatform`; line 30 `PASTE_THRESHOLD`; line 31 `getClipboardCommands` | Inference: tool implementation, tool UI, or tool registry support for utils. |
| `restored-src/src/utils/plans.ts` | 397 | 10 | line 25 `MAX_SLUG_RETRIES`; line 32 `getPlanSlug`; line 54 `setPlanSlug` | Inference: tool implementation, tool UI, or tool registry support for utils. |
| `restored-src/src/utils/attribution.ts` | 393 | 4 | line 18 `AttributionData`; line 39 `AttributionTexts`; line 52 `getAttributionTexts` | Inference: tool implementation, tool UI, or tool registry support for utils. |
| `restored-src/src/utils/readFileInRange.ts` | 383 | 3 | line 44 `FAST_PATH_MAX_SIZE`; line 46 `ReadFileRangeResult`; line 57 `FileTooLargeError` | Inference: shared utility module for utils. |
| `restored-src/src/utils/markdown.ts` | 381 | 4 | line 17 `EOL`; line 19 `markedConfigured`; line 21 `configureMarked` | Inference: shared utility module for utils. |
| `restored-src/src/utils/frontmatterParser.ts` | 370 | 10 | line 10 `FrontmatterData`; line 61 `ParsedMarkdown`; line 79 `YAML_SPECIAL_CHARS` | Inference: shared utility module for utils. |
| `restored-src/src/utils/log.ts` | 362 | 12 | line 30 `getLogDisplayTitle`; line 60 `dateToFilename`; line 82 `ErrorLogSink` | Inference: shared utility module for utils. |
| `restored-src/src/utils/status.tsx` | 361 | 12 | line 23 `Property`; line 27 `Diagnostic`; line 28 `buildSandboxProperties` | Inference: Ink/React UI surface for utils. |
| `restored-src/src/utils/releaseNotes.ts` | 360 | 11 | line 13 `MAX_RELEASE_NOTES_SHOWN`; line 28 `CHANGELOG_URL`; line 46 `_resetChangelogCacheForTesting` | Inference: shared utility module for utils. |
| `restored-src/src/utils/logoV2Utils.ts` | 350 | 13 | line 24 `LayoutMode`; line 26 `LayoutDimensions`; line 35 `getLayoutMode` | Inference: shared utility module for utils. |
| `restored-src/src/utils/env.ts` | 347 | 5 | line 11 `Platform`; line 14 `getGlobalClaudeFile`; line 28 `hasInternetAccess` | Inference: shared utility module for utils. |
| `restored-src/src/utils/ansiToPng.ts` | 334 | 2 | line 32 `GLYPH_W`; line 33 `GLYPH_H`; line 34 `GLYPH_BYTES` | Inference: shared utility module for utils. |
| `restored-src/src/utils/effort.ts` | 329 | 21 | line 13 `EFFORT_LEVELS`; line 20 `EffortValue`; line 23 `modelSupportsEffort` | Inference: shared utility module for utils. |
| `restored-src/src/utils/cron.ts` | 308 | 4 | line 10 `CronFields`; line 18 `FieldRange`; line 20 `FIELD_RANGES` | Inference: shared utility module for utils. |
| `restored-src/src/utils/format.ts` | 308 | 16 | line 9 `formatFileSize`; line 30 `formatSecondsShort`; line 34 `formatDuration` | Inference: shared utility module for utils. |
| `restored-src/src/utils/agenticSessionSearch.ts` | 307 | 1 | line 11 `MAX_TRANSCRIPT_CHARS`; line 12 `MAX_MESSAGES_TO_SCAN`; line 13 `MAX_SESSIONS_TO_SEARCH` | Inference: shared utility module for utils. |
| `restored-src/src/utils/heapDumpService.ts` | 303 | 4 | line 14 `HeapSpaceInfo`; line 25 `HeapDumpResult`; line 36 `MemoryDiagnostics` | Inference: shared utility module for utils. |
| `restored-src/src/utils/queryProfiler.ts` | 301 | 4 | line 36 `ENABLED`; line 39 `memorySnapshots`; line 42 `queryCount` | Inference: shared utility module for utils. |
| `restored-src/src/utils/pdf.ts` | 300 | 8 | line 14 `PDFError`; line 25 `PDFResult`; line 34 `readPDF` | Inference: shared utility module for utils. |
| `restored-src/src/utils/teammate.ts` | 292 | 19 | line 34 `getParentSessionId`; line 56 `setDynamicTeamContext`; line 72 `clearDynamicTeamContext` | Inference: shared utility module for utils. |
| `restored-src/src/utils/memoryFileDetection.ts` | 289 | 9 | line 17 `teamMemPaths`; line 22 `IS_WINDOWS`; line 25 `toPosix` | Inference: tool implementation, tool UI, or tool registry support for utils. |
| `restored-src/src/utils/slowOperations.ts` | 286 | 9 | line 16 `WriteFileOptionsWithFlush`; line 29 `SLOW_OPERATION_THRESHOLD_MS`; line 47 `SLOW_OPERATION_THRESHOLD_MS` | Inference: shared utility module for utils. |
| `restored-src/src/utils/json.ts` | 277 | 5 | line 12 `CachedParse`; line 29 `PARSE_CACHE_MAX_KEY_BYTES`; line 31 `parseJSONUncached` | Inference: shared utility module for utils. |
| `restored-src/src/utils/ansiToSvg.ts` | 272 | 8 | line 8 `AnsiColor`; line 15 `ANSI_COLORS`; line 35 `DEFAULT_FG` | Inference: shared utility module for utils. |
| `restored-src/src/utils/contextAnalysis.ts` | 272 | 2 | line 15 `TokenStats`; line 27 `analyzeContext`; line 99 `processBlock` | Inference: shared utility module for utils. |
| `restored-src/src/utils/memoize.ts` | 269 | 3 | line 5 `CacheEntry`; line 11 `MemoizedFunction`; line 14 `clear` | Inference: shared utility module for utils. |
| `restored-src/src/utils/debug.ts` | 268 | 13 | line 18 `DebugLogLevel`; line 34 `getMinDebugLogLevel`; line 44 `isDebugMode` | Inference: shared utility module for utils. |
| `restored-src/src/utils/doctorContextWarnings.ts` | 265 | 3 | line 21 `MCP_TOOLS_THRESHOLD`; line 23 `ContextWarning`; line 36 `ContextWarnings` | Inference: tool implementation, tool UI, or tool registry support for utils. |
| `restored-src/src/utils/tokens.ts` | 261 | 9 | line 7 `getTokenUsage`; line 28 `getAssistantMessageId`; line 46 `getTokenCountFromUsage` | Inference: shared utility module for utils. |
| `restored-src/src/utils/sessionFileAccessHooks.ts` | 250 | 2 | line 10 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 32 `teamMemPaths`; line 35 `teamMemWatcher` | Inference: tool implementation, tool UI, or tool registry support for utils. |
| `restored-src/src/utils/asciicast.ts` | 239 | 6 | line 13 `recordingState`; line 24 `getRecordFilePath`; line 46 `_resetRecordingStateForTesting` | Inference: shared utility module for utils. |
| `restored-src/src/utils/errors.ts` | 238 | 18 | line 3 `ClaudeError`; line 10 `MalformedCommandError`; line 12 `AbortError` | Inference: shared utility module for utils. |
| `restored-src/src/utils/desktopDeepLink.ts` | 236 | 3 | line 11 `MIN_DESKTOP_VERSION`; line 13 `isDevMode`; line 35 `buildDesktopDeepLink` | Inference: shared utility module for utils. |
| `restored-src/src/utils/contextSuggestions.ts` | 235 | 3 | line 11 `SuggestionSeverity`; line 13 `ContextSuggestion`; line 22 `LARGE_TOOL_RESULT_PERCENT` | Inference: tool implementation, tool UI, or tool registry support for utils. |
| `restored-src/src/utils/errorLogSink.ts` | 235 | 5 | line 24 `DATE`; line 29 `getErrorsPath`; line 36 `getMCPLogsPath` | Inference: shared utility module for utils. |
| `restored-src/src/utils/stringUtils.ts` | 235 | 10 | line 9 `escapeRegExp`; line 20 `capitalize`; line 32 `plural` | Inference: shared utility module for utils. |
| `restored-src/src/utils/sessionStart.ts` | 232 | 3 | line 13 `SessionStartHooksOptions`; line 28 `takeInitialUserMessage`; line 35 `processSessionStartHooks` | Inference: shared utility module for utils. |
| `restored-src/src/utils/modelCost.ts` | 231 | 14 | line 27 `ModelCosts`; line 36 `COST_TIER_3_15`; line 45 `COST_TIER_15_75` | Inference: shared utility module for utils. |
| `restored-src/src/utils/readEditContext.ts` | 227 | 7 | line 4 `CHUNK_SIZE`; line 5 `MAX_SCAN_BYTES`; line 6 `NL` | Inference: shared utility module for utils. |
| `restored-src/src/utils/notebook.ts` | 224 | 3 | line 20 `LARGE_OUTPUT_THRESHOLD`; line 22 `isLargeOutputs`; line 34 `processOutputText` | Inference: tool implementation, tool UI, or tool registry support for utils. |
| `restored-src/src/utils/sideQuery.ts` | 222 | 2 | line 21 `MessageParam`; line 22 `TextBlockParam`; line 23 `Tool` | Inference: shared utility module for utils. |
| `restored-src/src/utils/context.ts` | 221 | 12 | line 9 `MODEL_CONTEXT_WINDOW_DEFAULT`; line 12 `COMPACT_MAX_OUTPUT_TOKENS`; line 24 `CAPPED_DEFAULT_MAX_TOKENS` | Inference: shared utility module for utils. |
| `restored-src/src/utils/mcpValidation.ts` | 208 | 8 | line 14 `MCP_TOKEN_COUNT_THRESHOLD_FACTOR`; line 15 `IMAGE_TOKEN_ESTIMATE`; line 16 `DEFAULT_MAX_MCP_OUTPUT_TOKENS` | Inference: shared utility module for utils. |
| `restored-src/src/utils/codeIndexing.ts` | 206 | 4 | line 12 `CodeIndexingTool`; line 47 `CLI_COMMAND_MAPPING`; line 126 `detectCodeIndexingFromCommand` | Inference: shared utility module for utils. |
| `restored-src/src/utils/concurrentSessions.ts` | 204 | 8 | line 18 `SessionKind`; line 19 `SessionStatus`; line 21 `getSessionsDir` | Inference: shared utility module for utils. |
| `restored-src/src/utils/fullscreen.ts` | 202 | 8 | line 7 `loggedTmuxCcDisable`; line 8 `checkedTmuxMouseHint`; line 29 `isTmuxControlModeEnvHeuristic` | Inference: shared utility module for utils. |
| `restored-src/src/utils/transcriptSearch.ts` | 202 | 3 | line 7 `SYSTEM_REMINDER_CLOSE`; line 12 `RENDERED_AS_SENTINEL`; line 17 `searchTextCache` | Inference: shared utility module for utils. |
| `restored-src/src/utils/streamlinedTransform.ts` | 201 | 2 | line 27 `ToolCounts`; line 38 `SEARCH_TOOLS`; line 44 `READ_TOOLS` | Inference: tool implementation, tool UI, or tool registry support for utils. |
| `restored-src/src/utils/mcpWebSocketTransport.ts` | 200 | 1 | line 3 `JSONRPCMessage`; line 12 `WS_CONNECTING`; line 13 `WS_OPEN` | Inference: shared utility module for utils. |
| `restored-src/src/utils/managedEnv.ts` | 199 | 2 | line 23 `withoutSSHTunnelVars`; line 45 `withoutHostManagedProviderVars`; line 71 `withoutCcdSpawnEnvKeys` | Inference: shared utility module for utils. |
| `restored-src/src/utils/heatmap.ts` | 198 | 2 | line 5 `HeatmapOptions`; line 10 `Percentiles`; line 19 `calculatePercentiles` | Inference: shared utility module for utils. |
| `restored-src/src/utils/statusNoticeDefinitions.tsx` | 197 | 5 | line 17 `StatusNoticeType`; line 18 `StatusNoticeContext`; line 23 `StatusNoticeDefinition` | Inference: Ink/React UI surface for utils. |
| `restored-src/src/utils/authFileDescriptor.ts` | 196 | 7 | line 20 `CCR_TOKEN_DIR`; line 21 `CCR_OAUTH_TOKEN_PATH`; line 22 `CCR_API_KEY_PATH` | Inference: shared utility module for utils. |
| `restored-src/src/utils/cronTasksLock.ts` | 195 | 3 | line 23 `LOCK_FILE_REL`; line 25 `schedulerLockSchema`; line 32 `SchedulerLock` | Inference: shared utility module for utils. |
| `restored-src/src/utils/startupProfiler.ts` | 194 | 5 | line 26 `DETAILED_PROFILING`; line 30 `STATSIG_SAMPLE_RATE`; line 32 `STATSIG_LOGGING_SAMPLED` | Inference: shared utility module for utils. |
| `restored-src/src/utils/user.ts` | 194 | 7 | line 15 `cachedEmail`; line 16 `emailFetchPromise`; line 21 `GitHubActionsMetadata` | Inference: shared utility module for utils. |
| `restored-src/src/utils/claudeCodeHints.ts` | 193 | 11 | line 21 `ClaudeCodeHintType`; line 23 `ClaudeCodeHint`; line 42 `SUPPORTED_VERSIONS` | Inference: shared utility module for utils. |
| `restored-src/src/utils/earlyInput.ts` | 191 | 6 | line 17 `earlyInputBuffer`; line 19 `isCapturing`; line 21 `readableHandler` | Inference: shared utility module for utils. |
| `restored-src/src/utils/jetbrains.ts` | 191 | 3 | line 6 `PLUGIN_PREFIX`; line 9 `ideNameToDirMap`; line 29 `buildCommonPluginDirectoryPaths` | Inference: shared utility module for utils. |
| `restored-src/src/utils/managedEnvConstants.ts` | 191 | 3 | line 14 `PROVIDER_MANAGED_ENV_VARS`; line 58 `PROVIDER_MANAGED_ENV_PREFIXES`; line 64 `isProviderManagedEnvVar` | Inference: shared utility module for utils. |
| `restored-src/src/utils/terminalPanel.ts` | 191 | 2 | line 25 `TMUX_SESSION`; line 32 `getTerminalPanelSocket`; line 43 `getTerminalPanel` | Inference: shared utility module for utils. |
| `restored-src/src/utils/mcpOutputStorage.ts` | 189 | 7 | line 4 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 16 `getFormatDescription`; line 39 `getLargeOutputInstructions` | Inference: shared utility module for utils. |
| `restored-src/src/utils/promptEditor.ts` | 188 | 3 | line 16 `EDITOR_OVERRIDES`; line 21 `isGuiEditor`; line 25 `EditorResult` | Inference: shared utility module for utils. |
| `restored-src/src/utils/exampleCommands.ts` | 184 | 4 | line 14 `NON_CORE_PATTERNS`; line 31 `isCoreFile`; line 39 `countAndSortItems` | Inference: shared utility module for utils. |
| `restored-src/src/utils/genericProcessUtils.ts` | 184 | 5 | line 20 `isProcessRunning`; line 36 `getAncestorPidsAsync`; line 94 `getProcessCommand` | Inference: shared utility module for utils. |
| `restored-src/src/utils/editor.ts` | 183 | 3 | line 2 `SpawnOptions`; line 3 `SpawnSyncOptions`; line 13 `isCommandAvailable` | Inference: shared utility module for utils. |
| `restored-src/src/utils/envUtils.ts` | 183 | 13 | line 7 `getClaudeConfigHomeDir`; line 16 `getTeamsDir`; line 24 `hasNodeOption` | Inference: shared utility module for utils. |
| `restored-src/src/utils/promptShellExecution.ts` | 183 | 1 | line 19 `ShellOut`; line 20 `PromptShellTool`; line 35 `getPowerShellTool` | Inference: tool implementation, tool UI, or tool registry support for utils. |
| `restored-src/src/utils/groupToolUses.ts` | 182 | 3 | line 13 `MessageWithoutProgress`; line 15 `GroupingResult`; line 23 `GROUPING_CACHE` | Inference: tool implementation, tool UI, or tool registry support for utils. |
| `restored-src/src/utils/mtls.ts` | 179 | 8 | line 10 `MTLSConfig`; line 16 `TLSConfig`; line 23 `getMTLSConfig` | Inference: shared utility module for utils. |
| `restored-src/src/utils/queryContext.ts` | 179 | 2 | line 27 `ThinkingConfig`; line 44 `fetchSystemPromptParts`; line 88 `buildSideQuestionFallbackParams` | Inference: tool implementation, tool UI, or tool registry support for utils. |
| `restored-src/src/utils/truncate.ts` | 179 | 6 | line 16 `truncatePathMiddle`; line 63 `truncateToWidth`; line 82 `truncateStartToWidth` | Inference: shared utility module for utils. |
| `restored-src/src/utils/agentContext.ts` | 178 | 9 | line 32 `SubagentContext`; line 60 `TeammateAgentContext`; line 91 `AgentContext` | Inference: shared utility module for utils. |
| `restored-src/src/utils/detectRepository.ts` | 178 | 7 | line 5 `ParsedRepository`; line 11 `repositoryWithHostCache`; line 13 `clearRepositoryCaches` | Inference: shared utility module for utils. |
| `restored-src/src/utils/headlessProfiler.ts` | 178 | 3 | line 17 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 27 `DETAILED_PROFILING`; line 31 `STATSIG_SAMPLE_RATE` | Inference: shared utility module for utils. |
| `restored-src/src/utils/diff.ts` | 177 | 6 | line 9 `CONTEXT_LINES`; line 10 `DIFF_TIMEOUT_MS`; line 17 `adjustHunkLineNumbers` | Inference: tool implementation, tool UI, or tool registry support for utils. |
| `restored-src/src/utils/windowsPaths.ts` | 173 | 4 | line 15 `checkPathExists`; line 29 `findExecutable`; line 87 `setShellIfWindows` | Inference: shared utility module for utils. |
| `restored-src/src/utils/treeify.ts` | 170 | 3 | line 5 `TreeNode`; line 9 `TreeifyOptions`; line 21 `TreeCharacters` | Inference: shared utility module for utils. |
| `restored-src/src/utils/imageStore.ts` | 167 | 6 | line 9 `IMAGE_STORE_DIR`; line 10 `MAX_STORED_IMAGE_PATHS`; line 13 `storedImagePaths` | Inference: shared utility module for utils. |
| `restored-src/src/utils/shellConfig.ts` | 167 | 7 | line 12 `CLAUDE_ALIAS_REGEX`; line 14 `EnvLike`; line 16 `ShellConfigOptions` | Inference: shared utility module for utils. |
| `restored-src/src/utils/completionCache.ts` | 166 | 2 | line 14 `EOL`; line 16 `ShellInfo`; line 24 `detectShell` | Inference: shared utility module for utils. |
| `restored-src/src/utils/sessionEnvironment.ts` | 166 | 5 | line 13 `sessionEnvScript`; line 15 `getSessionEnvDirPath`; line 25 `getHookEnvFilePath` | Inference: shared utility module for utils. |
| `restored-src/src/utils/textHighlighting.ts` | 166 | 3 | line 2 `AnsiCode`; line 5 `Token`; line 11 `TextHighlight` | Inference: shared utility module for utils. |
| `restored-src/src/utils/activityManager.ts` | 164 | 2 | line 3 `ActivityManagerOptions`; line 13 `ActivityManager`; line 28 `constructor` | Inference: shared utility module for utils. |
| `restored-src/src/utils/githubRepoPathMapping.ts` | 162 | 5 | line 23 `updateGithubRepoPathMapping`; line 83 `getKnownPathsForRepo`; line 94 `filterExistingPaths` | Inference: shared utility module for utils. |
| `restored-src/src/utils/localInstaller.ts` | 162 | 6 | line 19 `getLocalInstallDir`; line 22 `getLocalClaudePath`; line 29 `isRunningFromLocalInstallation` | Inference: shared utility module for utils. |
| `restored-src/src/utils/thinking.ts` | 162 | 8 | line 10 `ThinkingConfig`; line 19 `isUltrathinkEnabled`; line 29 `hasUltrathinkKeyword` | Inference: shared utility module for utils. |
| `restored-src/src/utils/debugFilter.ts` | 157 | 5 | line 3 `DebugFilter`; line 16 `parseDebugFilter`; line 65 `extractDebugCategories` | Inference: shared utility module for utils. |
| `restored-src/src/utils/path.ts` | 155 | 6 | line 32 `expandPath`; line 95 `toRelativePath`; line 109 `getDirectoryForPath` | Inference: shared utility module for utils. |
| `restored-src/src/utils/sideQuestion.ts` | 155 | 3 | line 16 `BTW_PATTERN`; line 22 `findBtwTriggerPositions`; line 43 `SideQuestionResult` | Inference: shared utility module for utils. |
| `restored-src/src/utils/claudeDesktop.ts` | 152 | 2 | line 5 `McpServerConfig`; line 13 `getClaudeDesktopConfigPath`; line 98 `readClaudeDesktopMcpServers` | Inference: shared utility module for utils. |
| `restored-src/src/utils/envDynamic.ts` | 151 | 4 | line 11 `getIsDocker`; line 18 `getIsBubblewrapSandbox`; line 28 `muslRuntimeCache` | Inference: shared utility module for utils. |
| `restored-src/src/utils/execFileNoThrow.ts` | 150 | 3 | line 9 `execSyncWithDefaults_DEPRECATED`; line 11 `MS_IN_SECOND`; line 12 `SECONDS_IN_MINUTE` | Inference: shared utility module for utils. |
| `restored-src/src/utils/platform.ts` | 150 | 7 | line 7 `Platform`; line 9 `SUPPORTED_PLATFORMS`; line 11 `getPlatform` | Inference: shared utility module for utils. |
| `restored-src/src/utils/preflightChecks.tsx` | 150 | 2 | line 12 `PreflightCheckResult`; line 17 `checkEndpoints`; line 22 `checkEndpoint` | Inference: Ink/React UI surface for utils. |
| `restored-src/src/utils/sessionState.ts` | 150 | 10 | line 1 `SessionState`; line 15 `RequiresActionDetails`; line 32 `SessionExternalMetadata` | Inference: shared utility module for utils. |
| `restored-src/src/utils/advisor.ts` | 145 | 12 | line 9 `AdvisorServerToolUseBlock`; line 16 `AdvisorToolResultBlock`; line 34 `AdvisorBlock` | Inference: shared utility module for utils. |
| `restored-src/src/utils/argumentSubstitution.ts` | 145 | 4 | line 24 `parseArguments`; line 50 `parseArgumentNames`; line 58 `isValidName` | Inference: shared utility module for utils. |
| `restored-src/src/utils/fileStateCache.ts` | 142 | 8 | line 4 `FileState`; line 18 `READ_FILE_STATE_CACHE_SIZE`; line 22 `DEFAULT_MAX_CACHE_SIZE_BYTES` | Inference: shared utility module for utils. |
| `restored-src/src/utils/sessionIngressAuth.ts` | 140 | 3 | line 18 `getTokenFromFileDescriptor`; line 101 `getSessionIngressAuthToken`; line 117 `getSessionIngressAuthHeaders` | Inference: shared utility module for utils. |
| `restored-src/src/utils/horizontalScroll.ts` | 137 | 2 | line 1 `HorizontalScrollWindow`; line 21 `calculateHorizontalScrollWindow`; line 60 `rangeWidth` | Inference: shared utility module for utils. |
| `restored-src/src/utils/generatedFiles.ts` | 136 | 2 | line 9 `EXCLUDED_FILENAMES`; line 25 `EXCLUDED_EXTENSIONS`; line 38 `EXCLUDED_DIRECTORIES` | Inference: shared utility module for utils. |
| `restored-src/src/utils/http.ts` | 136 | 6 | line 18 `getUserAgent`; line 37 `getMCPUserAgent`; line 56 `getWebFetchUserAgent` | Inference: shared utility module for utils. |
| `restored-src/src/utils/sdkEventQueue.ts` | 134 | 4 | line 6 `TaskStartedEvent`; line 17 `TaskProgressEvent`; line 41 `TaskNotificationSdkEvent` | Inference: shared utility module for utils. |
| `restored-src/src/utils/sessionActivity.ts` | 133 | 7 | line 18 `SESSION_ACTIVITY_INTERVAL_MS`; line 20 `SessionActivityReason`; line 22 `activityCallback` | Inference: shared utility module for utils. |
| `restored-src/src/utils/toolErrors.ts` | 132 | 3 | line 5 `formatError`; line 24 `getErrorParts`; line 47 `formatValidationPath` | Inference: shared utility module for utils. |
| `restored-src/src/utils/terminal.ts` | 131 | 2 | line 7 `MAX_LINES_TO_SHOW`; line 10 `PADDING_TO_PREVENT_OVERFLOW`; line 19 `wrapText` | Inference: shared utility module for utils. |
| `restored-src/src/utils/glob.ts` | 130 | 2 | line 17 `extractGlobBaseDirectory`; line 66 `glob` | Inference: tool implementation, tool UI, or tool registry support for utils. |
| `restored-src/src/utils/mcpInstructionsDelta.ts` | 130 | 4 | line 10 `McpInstructionsDelta`; line 24 `ClientSideInstruction`; line 37 `isMcpInstructionsDeltaEnabled` | Inference: shared utility module for utils. |
| `restored-src/src/utils/sessionTitle.ts` | 129 | 2 | line 26 `MAX_CONVERSATION_TEXT`; line 33 `extractConversationText`; line 56 `SESSION_TITLE_PROMPT` | Inference: shared utility module for utils. |
| `restored-src/src/utils/appleTerminalBackup.ts` | 124 | 5 | line 7 `markTerminalSetupInProgress`; line 15 `markTerminalSetupComplete`; line 22 `getTerminalRecoveryInfo` | Inference: shared utility module for utils. |
| `restored-src/src/utils/streamJsonStdoutGuard.ts` | 123 | 3 | line 8 `STDOUT_GUARD_MARKER`; line 10 `installed`; line 11 `buffer` | Inference: shared utility module for utils. |
| `restored-src/src/utils/systemPrompt.ts` | 123 | 3 | line 3 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 12 `asSystemPrompt`; line 18 `proactiveModule` | Inference: tool implementation, tool UI, or tool registry support for utils. |
| `restored-src/src/utils/autoRunIssue.tsx` | 121 | 5 | line 7 `Props`; line 8 `onRun`; line 9 `onCancel` | Inference: Ink/React UI surface for utils. |
| `restored-src/src/utils/QueryGuard.ts` | 121 | 1 | line 29 `QueryGuard`; line 38 `reserve`; line 49 `cancelReservation` | Inference: shared utility module for utils. |
| `restored-src/src/utils/screenshotClipboard.ts` | 121 | 1 | line 16 `copyAnsiToClipboard`; line 46 `copyPngToClipboard` | Inference: shared utility module for utils. |
| `restored-src/src/utils/warningHandler.ts` | 121 | 3 | line 3 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 11 `MAX_WARNING_KEYS`; line 12 `warningCounts` | Inference: shared utility module for utils. |
| `restored-src/src/utils/systemTheme.ts` | 119 | 5 | line 16 `SystemTheme`; line 24 `getSystemThemeName`; line 35 `setCachedSystemTheme` | Inference: shared utility module for utils. |
| `restored-src/src/utils/caCerts.ts` | 115 | 2 | line 28 `getCACertificates`; line 55 `getCACerts`; line 112 `clearCACertsCache` | Inference: shared utility module for utils. |
| `restored-src/src/utils/staticRender.tsx` | 115 | 2 | line 18 `RenderOnceAndExit`; line 54 `SYNC_START`; line 55 `SYNC_END` | Inference: Ink/React UI surface for utils. |
| `restored-src/src/utils/ghPrStatus.ts` | 106 | 4 | line 5 `PrReviewState`; line 13 `PrStatus`; line 19 `GH_TIMEOUT_MS` | Inference: shared utility module for utils. |
| `restored-src/src/utils/imageValidation.ts` | 104 | 3 | line 8 `OversizedImage`; line 16 `ImageSizeError`; line 17 `constructor` | Inference: shared utility module for utils. |
| `restored-src/src/utils/pasteStore.ts` | 104 | 4 | line 8 `PASTE_STORE_DIR`; line 13 `getPasteStoreDir`; line 21 `hashPastedText` | Inference: shared utility module for utils. |
| `restored-src/src/utils/fileRead.ts` | 102 | 5 | line 18 `LineEndingType`; line 20 `detectEncodingForResolvedPath`; line 51 `detectLineEndingsForString` | Inference: shared utility module for utils. |
| `restored-src/src/utils/inProcessTeammateHelpers.ts` | 102 | 4 | line 14 `InProcessTeammateTaskState`; line 21 `PlanApprovalResponseMessage`; line 24 `SetAppState` | Inference: shared utility module for utils. |
| `restored-src/src/utils/bufferedWriter.ts` | 100 | 2 | line 1 `WriteFn`; line 3 `BufferedWriter`; line 4 `write` | Inference: shared utility module for utils. |
| `restored-src/src/utils/abortController.ts` | 99 | 2 | line 6 `DEFAULT_MAX_LISTENERS`; line 16 `createAbortController`; line 30 `propagateAbort` | Inference: shared utility module for utils. |
| `restored-src/src/utils/agentId.ts` | 99 | 4 | line 38 `formatAgentId`; line 46 `parseAgentId`; line 62 `generateRequestId` | Inference: shared utility module for utils. |
| `restored-src/src/utils/subprocessEnv.ts` | 99 | 2 | line 15 `GHA_SUBPROCESS_SCRUB`; line 67 `_getUpstreamProxyEnv`; line 73 `registerUpstreamProxyEnvFn` | Inference: shared utility module for utils. |
| `restored-src/src/utils/exportRenderer.tsx` | 97 | 2 | line 17 `StaticKeybindingProvider`; line 37 `normalizedUpperBound`; line 55 `streamRenderedMessages` | Inference: Ink/React UI surface for utils. |
| `restored-src/src/utils/fileReadCache.ts` | 96 | 1 | line 4 `CachedFileData`; line 14 `FileReadCache`; line 22 `readFile` | Inference: shared utility module for utils. |
| `restored-src/src/utils/teammateContext.ts` | 96 | 5 | line 22 `TeammateContext`; line 41 `teammateContextStorage`; line 47 `getTeammateContext` | Inference: shared utility module for utils. |
| `restored-src/src/utils/planModeV2.ts` | 95 | 5 | line 5 `getPlanModeV2AgentCount`; line 31 `getPlanModeV2ExploreAgentCount`; line 50 `isPlanModeInterviewPhaseEnabled` | Inference: shared utility module for utils. |
| `restored-src/src/utils/queueProcessor.ts` | 95 | 2 | line 9 `ProcessQueueParams`; line 10 `executeInput`; line 13 `ProcessQueueResult` | Inference: shared utility module for utils. |
| `restored-src/src/utils/backgroundHousekeeping.ts` | 94 | 1 | line 7 `extractMemoriesModule`; line 10 `registerProtocolModule`; line 26 `RECURRING_CLEANUP_INTERVAL_MS` | Inference: shared utility module for utils. |
| `restored-src/src/utils/diagLogs.ts` | 94 | 2 | line 5 `DiagnosticLogLevel`; line 7 `DiagnosticLogEntry`; line 27 `logForDiagnosticsNoPII` | Inference: shared utility module for utils. |
| `restored-src/src/utils/intl.ts` | 94 | 7 | line 10 `graphemeSegmenter`; line 11 `wordSegmenter`; line 13 `getGraphemeSegmenter` | Inference: shared utility module for utils. |
| `restored-src/src/utils/sanitization.ts` | 91 | 6 | line 25 `partiallySanitizeUnicode`; line 67 `recursivelySanitizeUnicode`; line 68 `recursivelySanitizeUnicode` | Inference: shared utility module for utils. |
| `restored-src/src/utils/sliceAnsi.ts` | 91 | 1 | line 2 `AnsiCode`; line 11 `isEndCode`; line 16 `filterStartCodes` | Inference: shared utility module for utils. |
| `restored-src/src/utils/idePathConversion.ts` | 90 | 3 | line 8 `IDEPathConverter`; line 13 `toLocalPath`; line 19 `toIDEPath` | Inference: shared utility module for utils. |
| `restored-src/src/utils/execFileNoThrowPortable.ts` | 89 | 4 | line 5 `MS_IN_SECOND`; line 6 `SECONDS_IN_MINUTE`; line 8 `ExecSyncOptions` | Inference: shared utility module for utils. |
| `restored-src/src/utils/undercover.ts` | 89 | 3 | line 28 `isUndercover`; line 39 `getUndercoverInstructions`; line 80 `shouldShowUndercoverAutoNotice` | Inference: shared utility module for utils. |
| `restored-src/src/utils/caCertsConfig.ts` | 88 | 1 | line 34 `applyExtraCACertsFromConfig`; line 59 `getExtraCertsPathFromConfig` | Inference: shared utility module for utils. |
| `restored-src/src/utils/classifierApprovals.ts` | 88 | 10 | line 9 `ClassifierApproval`; line 15 `CLASSIFIER_APPROVALS`; line 19 `setClassifierApproval` | Inference: shared utility module for utils. |
| `restored-src/src/utils/generators.ts` | 88 | 3 | line 1 `NO_VALUE`; line 3 `lastX`; line 14 `returnValue` | Inference: shared utility module for utils. |
| `restored-src/src/utils/teamMemoryOps.ts` | 88 | 4 | line 5 `isTeamMemFile`; line 10 `isTeamMemorySearch`; line 26 `isTeamMemoryWriteOrEdit` | Inference: tool implementation, tool UI, or tool registry support for utils. |
| `restored-src/src/utils/CircularBuffer.ts` | 84 | 1 | line 5 `CircularBuffer`; line 10 `constructor`; line 18 `add` | Inference: shared utility module for utils. |
| `restored-src/src/utils/collapseBackgroundBashNotifications.ts` | 84 | 1 | line 14 `isCompletedBackgroundBash`; line 41 `collapseBackgroundBashNotifications` | Inference: shared utility module for utils. |
| `restored-src/src/utils/sleep.ts` | 84 | 2 | line 14 `sleep`; line 41 `onAbort`; line 56 `rejectWithTimeout` | Inference: shared utility module for utils. |
| `restored-src/src/utils/which.ts` | 82 | 2 | line 4 `whichNodeAsync`; line 33 `whichNodeSync`; line 58 `bunWhich` | Inference: shared utility module for utils. |
| `restored-src/src/utils/awsAuthStatusManager.ts` | 81 | 2 | line 12 `AwsAuthStatus`; line 18 `AwsAuthStatusManager`; line 26 `getInstance` | Inference: shared utility module for utils. |
| `restored-src/src/utils/formatBriefTimestamp.ts` | 81 | 1 | line 16 `formatBriefTimestamp`; line 58 `getLocale`; line 79 `startOfDay` | Inference: shared utility module for utils. |
| `restored-src/src/utils/teamDiscovery.ts` | 81 | 3 | line 11 `TeamSummary`; line 18 `TeammateStatus`; line 39 `getTeammateStatuses` | Inference: shared utility module for utils. |
| `restored-src/src/utils/toolPool.ts` | 79 | 3 | line 11 `PR_ACTIVITY_TOOL_SUFFIXES`; line 16 `isPrActivitySubscriptionTool`; line 22 `coordinatorModeModule` | Inference: tool implementation, tool UI, or tool registry support for utils. |
| `restored-src/src/utils/billing.ts` | 78 | 3 | line 10 `hasConsoleBillingAccess`; line 47 `mockBillingAccessOverride`; line 49 `setMockBillingAccessOverride` | Inference: shared utility module for utils. |
| `restored-src/src/utils/renderOptions.ts` | 77 | 1 | line 8 `cachedStdinOverride`; line 15 `getStdinOverride`; line 68 `getBaseRenderOptions` | Inference: shared utility module for utils. |
| `restored-src/src/utils/fingerprint.ts` | 76 | 4 | line 8 `FINGERPRINT_SALT`; line 16 `extractFirstMessageText`; line 50 `computeFingerprint` | Inference: shared utility module for utils. |
| `restored-src/src/utils/stream.ts` | 76 | 1 | line 1 `Stream`; line 9 `constructor`; line 19 `next` | Inference: shared utility module for utils. |
| `restored-src/src/utils/cronJitterConfig.ts` | 75 | 1 | line 14 `CronJitterConfig`; line 24 `JITTER_CONFIG_REFRESH_MS`; line 35 `HALF_HOUR_MS` | Inference: shared utility module for utils. |
| `restored-src/src/utils/crossProjectResume.ts` | 75 | 2 | line 7 `CrossProjectResumeResult`; line 30 `checkCrossProjectResume` | Inference: shared utility module for utils. |
| `restored-src/src/utils/aws.ts` | 74 | 6 | line 4 `AwsCredentials`; line 12 `AwsStsOutput`; line 16 `AwsError` | Inference: shared utility module for utils. |
| `restored-src/src/utils/systemDirectories.ts` | 74 | 2 | line 6 `SystemDirectories`; line 14 `EnvLike`; line 16 `SystemDirectoriesOptions` | Inference: shared utility module for utils. |
| `restored-src/src/utils/iTermBackup.ts` | 73 | 2 | line 7 `markITerm2SetupComplete`; line 14 `getIterm2RecoveryInfo`; line 25 `getITerm2PlistPath` | Inference: shared utility module for utils. |
| `restored-src/src/utils/mailbox.ts` | 73 | 3 | line 3 `MessageSource`; line 5 `Message`; line 14 `Waiter` | Inference: shared utility module for utils. |
| `restored-src/src/utils/tokenBudget.ts` | 73 | 3 | line 3 `SHORTHAND_START_RE`; line 7 `SHORTHAND_END_RE`; line 8 `VERBOSE_RE` | Inference: shared utility module for utils. |
| `restored-src/src/utils/apiPreconnect.ts` | 71 | 1 | line 29 `fired`; line 31 `preconnectAnthropicApi` | Inference: shared utility module for utils. |
| `restored-src/src/utils/fileOperationAnalytics.ts` | 71 | 1 | line 9 `hashFilePath`; line 22 `hashFileContent`; line 32 `MAX_CONTENT_HASH_SIZE` | Inference: shared utility module for utils. |
| `restored-src/src/utils/telemetryAttributes.ts` | 71 | 1 | line 10 `METRICS_CARDINALITY_DEFAULTS`; line 16 `shouldIncludeAttribute`; line 29 `getTelemetryAttributes` | Inference: shared utility module for utils. |
| `restored-src/src/utils/getWorktreePaths.ts` | 70 | 1 | line 18 `getWorktreePaths` | Inference: shared utility module for utils. |
| `restored-src/src/utils/pdfUtils.ts` | 70 | 4 | line 4 `DOCUMENT_EXTENSIONS`; line 16 `parsePDFPageRange`; line 59 `isPDFSupported` | Inference: shared utility module for utils. |
| `restored-src/src/utils/directMemberMessage.ts` | 69 | 3 | line 6 `parseDirectMemberMessage`; line 22 `DirectMessageResult`; line 30 `WriteToMailboxFn` | Inference: shared utility module for utils. |
| `restored-src/src/utils/browser.ts` | 68 | 2 | line 3 `validateUrl`; line 24 `openPath`; line 39 `openBrowser` | Inference: shared utility module for utils. |
| `restored-src/src/utils/process.ts` | 68 | 5 | line 1 `handleEPIPE`; line 12 `registerProcessOutputErrorHandlers`; line 17 `writeOut` | Inference: shared utility module for utils. |
| `restored-src/src/utils/xdg.ts` | 65 | 4 | line 13 `EnvLike`; line 15 `XDGOptions`; line 20 `resolveOptions` | Inference: shared utility module for utils. |
| `restored-src/src/utils/sessionUrl.ts` | 64 | 2 | line 4 `ParsedSessionUrl`; line 20 `parseSessionIdentifier` | Inference: shared utility module for utils. |
| `restored-src/src/utils/cliArgs.ts` | 60 | 2 | line 13 `eagerParseCliFlag`; line 49 `extractArgsAfterDoubleDash` | Inference: shared utility module for utils. |
| `restored-src/src/utils/slashCommandParsing.ts` | 60 | 2 | line 5 `ParsedSlashCommand`; line 25 `parseSlashCommand` | Inference: shared utility module for utils. |
| `restored-src/src/utils/collapseHookSummaries.ts` | 59 | 1 | line 6 `isLabeledHookSummary`; line 21 `collapseHookSummaries` | Inference: shared utility module for utils. |
| `restored-src/src/utils/semver.ts` | 59 | 6 | line 11 `getNpmSemver`; line 19 `gt`; line 26 `gte` | Inference: shared utility module for utils. |
| `restored-src/src/utils/workloadContext.ts` | 57 | 4 | line 25 `Workload`; line 26 `WORKLOAD_CRON`; line 28 `workloadStorage` | Inference: shared utility module for utils. |
| `restored-src/src/utils/sequential.ts` | 56 | 1 | line 1 `QueueItem`; line 3 `resolve`; line 4 `reject` | Inference: shared utility module for utils. |
| `restored-src/src/utils/collapseTeammateShutdowns.ts` | 55 | 1 | line 3 `isTeammateShutdownAttachment`; line 18 `collapseTeammateShutdowns` | Inference: shared utility module for utils. |
| `restored-src/src/utils/privacyLevel.ts` | 55 | 4 | line 18 `PrivacyLevel`; line 20 `getPrivacyLevel`; line 34 `isEssentialTrafficOnly` | Inference: shared utility module for utils. |
| `restored-src/src/utils/cliHighlight.ts` | 54 | 3 | line 10 `CliHighlight`; line 23 `loadCliHighlight`; line 38 `getCliHighlightPromise` | Inference: shared utility module for utils. |
| `restored-src/src/utils/taggedId.ts` | 54 | 1 | line 10 `BASE_58_CHARS`; line 12 `VERSION`; line 14 `ENCODED_LENGTH` | Inference: shared utility module for utils. |
| `restored-src/src/utils/binaryCheck.ts` | 53 | 2 | line 5 `binaryCache`; line 14 `isBinaryInstalled`; line 51 `clearBinaryCache` | Inference: shared utility module for utils. |
| `restored-src/src/utils/idleTimeout.ts` | 53 | 1 | line 11 `createIdleTimeoutManager`; line 12 `start`; line 13 `stop` | Inference: shared utility module for utils. |
| `restored-src/src/utils/set.ts` | 53 | 4 | line 4 `difference`; line 17 `intersects`; line 32 `every` | Inference: shared utility module for utils. |
| `restored-src/src/utils/contentArray.ts` | 51 | 1 | line 21 `insertBlockAfterToolResults` | Inference: shared utility module for utils. |
| `restored-src/src/utils/displayTags.ts` | 51 | 3 | line 15 `XML_TAG_BLOCK_PATTERN`; line 26 `stripDisplayTags`; line 37 `stripDisplayTagsAllowEmpty` | Inference: shared utility module for utils. |
| `restored-src/src/utils/promptCategory.ts` | 49 | 2 | line 16 `getQuerySourceForAgent`; line 36 `getQuerySourceForREPL` | Inference: shared utility module for utils. |
| `restored-src/src/utils/combinedAbortSignal.ts` | 47 | 1 | line 15 `createCombinedAbortSignal`; line 28 `abortCombined`; line 40 `cleanup` | Inference: shared utility module for utils. |
| `restored-src/src/utils/fpsTracker.ts` | 47 | 2 | line 1 `FpsMetrics`; line 6 `FpsTracker`; line 11 `record` | Inference: shared utility module for utils. |
| `restored-src/src/utils/hash.ts` | 46 | 3 | line 7 `djb2Hash`; line 19 `hashContent`; line 34 `hashPair` | Inference: shared utility module for utils. |
| `restored-src/src/utils/profilerBase.ts` | 46 | 3 | line 12 `performance`; line 14 `getPerformance`; line 22 `formatMs` | Inference: shared utility module for utils. |
| `restored-src/src/utils/agentSwarmsEnabled.ts` | 44 | 1 | line 10 `isAgentTeamsFlagSet`; line 24 `isAgentSwarmsEnabled` | Inference: shared utility module for utils. |
| `restored-src/src/utils/lockfile.ts` | 43 | 4 | line 14 `Lockfile`; line 18 `getLockfile`; line 26 `lock` | Inference: shared utility module for utils. |
| `restored-src/src/utils/signal.ts` | 43 | 2 | line 18 `Signal`; line 20 `subscribe`; line 22 `emit` | Inference: shared utility module for utils. |
| `restored-src/src/utils/hyperlink.ts` | 39 | 3 | line 7 `OSC8_START`; line 8 `OSC8_END`; line 10 `HyperlinkOptions` | Inference: shared utility module for utils. |
| `restored-src/src/utils/timeouts.ts` | 39 | 2 | line 2 `DEFAULT_TIMEOUT_MS`; line 3 `MAX_TIMEOUT_MS`; line 5 `EnvLike` | Inference: shared utility module for utils. |
| `restored-src/src/utils/unaryLogging.ts` | 39 | 2 | line 2 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 6 `CompletionType`; line 12 `LogEvent` | Inference: shared utility module for utils. |
| `restored-src/src/utils/cachePaths.ts` | 38 | 1 | line 6 `paths`; line 12 `MAX_SANITIZED_LENGTH`; line 13 `sanitizePath` | Inference: shared utility module for utils. |
| `restored-src/src/utils/envValidation.ts` | 38 | 2 | line 3 `EnvVarValidationResult`; line 9 `validateBoundedIntEnvVar` | Inference: shared utility module for utils. |
| `restored-src/src/utils/execSyncWrapper.ts` | 38 | 5 | line 2 `ExecSyncOptions`; line 3 `ExecSyncOptionsWithBufferEncoding`; line 4 `ExecSyncOptionsWithStringEncoding` | Inference: shared utility module for utils. |
| `restored-src/src/utils/modifiers.ts` | 36 | 3 | line 1 `ModifierKey`; line 3 `prewarmed`; line 9 `prewarmModifiers` | Inference: shared utility module for utils. |
| `restored-src/src/utils/semanticNumber.ts` | 36 | 1 | line 26 `semanticNumber` | Inference: shared utility module for utils. |
| `restored-src/src/utils/controlMessageCompat.ts` | 32 | 1 | line 13 `normalizeControlMessageKeys` | Inference: shared utility module for utils. |
| `restored-src/src/utils/cwd.ts` | 32 | 3 | line 4 `cwdOverrideStorage`; line 12 `runWithCwdOverride`; line 19 `pwd` | Inference: shared utility module for utils. |
| `restored-src/src/utils/tempfile.ts` | 31 | 1 | line 19 `generateTempFilePath` | Inference: shared utility module for utils. |
| `restored-src/src/utils/embeddedTools.ts` | 29 | 2 | line 15 `hasEmbeddedSearchTools`; line 27 `embeddedSearchToolsBinaryPath` | Inference: shared utility module for utils. |
| `restored-src/src/utils/semanticBoolean.ts` | 29 | 1 | line 22 `semanticBoolean` | Inference: shared utility module for utils. |
| `restored-src/src/utils/getWorktreePathsPortable.ts` | 27 | 1 | line 4 `execFileAsync`; line 12 `getWorktreePathsPortable` | Inference: shared utility module for utils. |
| `restored-src/src/utils/highlightMatch.tsx` | 27 | 1 | line 9 `highlightMatch` | Inference: Ink/React UI surface for utils. |
| `restored-src/src/utils/userPromptKeywords.ts` | 27 | 2 | line 4 `matchesNegativeKeyword`; line 16 `matchesKeepGoingKeyword` | Inference: shared utility module for utils. |
| `restored-src/src/utils/uuid.ts` | 27 | 2 | line 4 `uuidRegex`; line 12 `validateUuid`; line 24 `createAgentId` | Inference: shared utility module for utils. |
| `restored-src/src/utils/autoModeDenials.ts` | 26 | 3 | line 8 `AutoModeDenial`; line 16 `DENIALS`; line 17 `MAX_DENIALS` | Inference: shared utility module for utils. |
| `restored-src/src/utils/ink.ts` | 26 | 1 | line 4 `AgentColorName`; line 7 `DEFAULT_AGENT_THEME_COLOR`; line 15 `toInkColor` | Inference: tool implementation, tool UI, or tool registry support for utils. |
| `restored-src/src/utils/toolSchemaCache.ts` | 26 | 2 | line 13 `CachedSchema`; line 18 `TOOL_SCHEMA_CACHE`; line 20 `getToolSchemaCache` | Inference: shared utility module for utils. |
| `restored-src/src/utils/cleanupRegistry.ts` | 25 | 2 | line 7 `cleanupFunctions`; line 14 `registerCleanup`; line 23 `runCleanupFunctions` | Inference: shared utility module for utils. |
| `restored-src/src/utils/extraUsage.ts` | 23 | 1 | line 4 `isBilledAsExtraUsage` | Inference: shared utility module for utils. |
| `restored-src/src/utils/standaloneAgent.ts` | 23 | 1 | line 17 `getStandaloneAgentName` | Inference: shared utility module for utils. |
| `restored-src/src/utils/zodToJsonSchema.ts` | 23 | 2 | line 7 `JsonSchema7Type`; line 12 `cache`; line 17 `zodToJsonSchema` | Inference: shared utility module for utils. |
| `restored-src/src/utils/bundledMode.ts` | 22 | 2 | line 7 `isRunningWithBun`; line 16 `isInBundledMode` | Inference: shared utility module for utils. |
| `restored-src/src/utils/sessionEnvVars.ts` | 22 | 4 | line 6 `sessionEnvVars`; line 8 `getSessionEnvVars`; line 12 `setSessionEnvVar` | Inference: shared utility module for utils. |
| `restored-src/src/utils/commandLifecycle.ts` | 21 | 2 | line 1 `CommandLifecycleState`; line 3 `CommandLifecycleListener`; line 8 `listener` | Inference: shared utility module for utils. |
| `restored-src/src/utils/configConstants.ts` | 21 | 3 | line 4 `NOTIFICATION_CHANNELS`; line 15 `EDITOR_MODES`; line 21 `TEAMMATE_MODES` | Inference: shared utility module for utils. |
| `restored-src/src/utils/peerAddress.ts` | 21 | 1 | line 8 `parseAddress` | Inference: shared utility module for utils. |
| `restored-src/src/utils/statusNoticeHelpers.ts` | 20 | 2 | line 4 `AGENT_DESCRIPTIONS_THRESHOLD`; line 9 `getAgentDescriptionsTotalTokens` | Inference: tool implementation, tool UI, or tool registry support for utils. |
| `restored-src/src/utils/authPortable.ts` | 19 | 2 | line 4 `maybeRemoveApiKeyFromMacOSKeychainThrows`; line 17 `normalizeApiKeyForConfig` | Inference: shared utility module for utils. |
| `restored-src/src/utils/gitSettings.ts` | 18 | 1 | line 13 `shouldIncludeGitInstructions` | Inference: shared utility module for utils. |
| `restored-src/src/utils/objectGroupBy.ts` | 18 | 1 | line 4 `objectGroupBy` | Inference: shared utility module for utils. |
| `restored-src/src/utils/classifierApprovalsHook.ts` | 17 | 1 | line 13 `useIsClassifierChecking` | Inference: React component or UI helper for utils. |
| `restored-src/src/utils/findExecutable.ts` | 17 | 1 | line 11 `findExecutable` | Inference: shared utility module for utils. |
| `restored-src/src/utils/jsonRead.ts` | 16 | 1 | line 12 `UTF8_BOM`; line 14 `stripBOM` | Inference: shared utility module for utils. |
| `restored-src/src/utils/sinks.ts` | 16 | 1 | line 13 `initSinks` | Inference: shared utility module for utils. |
| `restored-src/src/utils/xml.ts` | 16 | 2 | line 6 `escapeXml`; line 14 `escapeXmlAttr` | Inference: shared utility module for utils. |
| `restored-src/src/utils/immediateCommand.ts` | 15 | 1 | line 10 `shouldInferenceConfigCommandBeImmediate` | Inference: shared utility module for utils. |
| `restored-src/src/utils/yaml.ts` | 15 | 1 | line 9 `parseYaml` | Inference: shared utility module for utils. |
| `restored-src/src/utils/keyboardShortcuts.ts` | 14 | 2 | line 4 `MACOS_OPTION_SPECIAL_CHARS`; line 10 `isMacosOptionChar` | Inference: shared utility module for utils. |
| `restored-src/src/utils/systemPromptType.ts` | 14 | 2 | line 8 `SystemPrompt`; line 12 `asSystemPrompt` | Inference: shared utility module for utils. |
| `restored-src/src/utils/array.ts` | 13 | 3 | line 1 `intersperse`; line 5 `count`; line 11 `uniq` | Inference: shared utility module for utils. |
| `restored-src/src/utils/crypto.ts` | 13 | 1 | line 13 `randomUUID` | Inference: shared utility module for utils. |
| `restored-src/src/utils/withResolvers.ts` | 13 | 1 | line 5 `withResolvers` | Inference: shared utility module for utils. |
| `restored-src/src/utils/worktreeModeEnabled.ts` | 11 | 1 | line 9 `isWorktreeModeEnabled` | Inference: shared utility module for utils. |
| `restored-src/src/utils/userAgent.ts` | 10 | 1 | line 8 `getClaudeCodeUserAgent` | Inference: shared utility module for utils. |
| `restored-src/src/utils/lazySchema.ts` | 8 | 1 | line 5 `lazySchema` | Inference: shared utility module for utils. |
| `restored-src/src/utils/messagePredicates.ts` | 8 | 1 | line 6 `isHumanTurn` | Inference: shared utility module for utils. |

### `utils/background/remote`

- Files: 2
- Lines: 333
- Important anchors: 12
- Public surface entries: 11
- Role: Inference: shared utilities and cross-cutting runtime helpers.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/utils/background/remote/preconditions.ts` | 235 | 8 | line 23 `checkNeedsClaudeAiLogin`; line 36 `checkIsGitClean`; line 45 `checkHasRemoteEnvironment` | Inference: shared utility module for utils/background/remote. |
| `restored-src/src/utils/background/remote/remoteSession.ts` | 98 | 3 | line 17 `BackgroundRemoteSession`; line 31 `BackgroundRemoteSessionPrecondition`; line 45 `checkBackgroundRemoteSessionEligibility` | Inference: shared utility module for utils/background/remote. |

### `utils/bash`

- Files: 15
- Lines: 12093
- Important anchors: 153
- Public surface entries: 74
- Role: Inference: shared utilities and cross-cutting runtime helpers.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/utils/bash/bashParser.ts` | 4436 | 4 | line 12 `TsNode`; line 20 `ParserModule`; line 39 `ensureParserInitialized` | Inference: shared utility module for utils/bash. |
| `restored-src/src/utils/bash/ast.ts` | 2679 | 8 | line 25 `Redirect`; line 31 `SimpleCommand`; line 42 `ParseForSecurityResult` | Inference: shared utility module for utils/bash. |
| `restored-src/src/utils/bash/commands.ts` | 1339 | 10 | line 20 `generatePlaceholders`; line 40 `ALLOWED_FILE_DESCRIPTORS`; line 47 `isStaticRedirectTarget` | Inference: shared utility module for utils/bash. |
| `restored-src/src/utils/bash/heredoc.ts` | 733 | 5 | line 29 `HEREDOC_PLACEHOLDER_PREFIX`; line 30 `HEREDOC_PLACEHOLDER_SUFFIX`; line 36 `generatePlaceholderSalt` | Inference: shared utility module for utils/bash. |
| `restored-src/src/utils/bash/ShellSnapshot.ts` | 582 | 3 | line 23 `LITERAL_BACKSLASH`; line 24 `SNAPSHOT_CREATION_TIMEOUT`; line 35 `createArgv0ShellFunction` | Inference: tool implementation, tool UI, or tool registry support for utils/bash. |
| `restored-src/src/utils/bash/treeSitterAnalysis.ts` | 506 | 9 | line 12 `TreeSitterNode`; line 21 `QuoteContext`; line 30 `CompoundStructure` | Inference: shared utility module for utils/bash. |
| `restored-src/src/utils/bash/ParsedCommand.ts` | 318 | 5 | line 12 `OutputRedirection`; line 21 `IParsedCommand`; line 42 `RegexParsedCommand_DEPRECATED` | Inference: shared utility module for utils/bash. |
| `restored-src/src/utils/bash/shellQuote.ts` | 304 | 8 | line 7 `ParseEntry`; line 14 `ParseEntry`; line 16 `ShellParseResult` | Inference: shared utility module for utils/bash. |
| `restored-src/src/utils/bash/bashPipeCommand.ts` | 294 | 1 | line 4 `ParseEntry`; line 14 `rearrangePipeCommand`; line 105 `findFirstPipeOperator` | Inference: shared utility module for utils/bash. |
| `restored-src/src/utils/bash/shellCompletion.ts` | 259 | 2 | line 12 `MAX_SHELL_COMPLETIONS`; line 13 `SHELL_COMPLETION_TIMEOUT_MS`; line 14 `COMMAND_OPERATORS` | Inference: shared utility module for utils/bash. |
| `restored-src/src/utils/bash/parser.ts` | 230 | 7 | line 10 `Node`; line 12 `ParsedCommandData`; line 19 `MAX_COMMAND_LENGTH` | Inference: shared utility module for utils/bash. |
| `restored-src/src/utils/bash/prefix.ts` | 204 | 2 | line 6 `NUMERIC`; line 7 `ENV_VAR`; line 10 `WRAPPER_COMMANDS` | Inference: shared utility module for utils/bash. |
| `restored-src/src/utils/bash/shellQuoting.ts` | 128 | 4 | line 7 `containsHeredoc`; line 27 `containsMultilineString`; line 46 `quoteShellCommand` | Inference: shared utility module for utils/bash. |
| `restored-src/src/utils/bash/registry.ts` | 53 | 5 | line 4 `CommandSpec`; line 12 `Argument`; line 23 `Option` | Inference: shared utility module for utils/bash. |
| `restored-src/src/utils/bash/shellPrefix.ts` | 28 | 1 | line 15 `formatShellPrefixCommand` | Inference: shared utility module for utils/bash. |

### `utils/bash/specs`

- Files: 8
- Lines: 213
- Important anchors: 14
- Public surface entries: 8
- Role: Inference: shared utilities and cross-cutting runtime helpers.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/utils/bash/specs/pyright.ts` | 91 | 1 | line 3 `default` | Inference: shared utility module for utils/bash/specs. |
| `restored-src/src/utils/bash/specs/srun.ts` | 31 | 1 | line 3 `srun`; line 31 `default` | Inference: shared utility module for utils/bash/specs. |
| `restored-src/src/utils/bash/specs/timeout.ts` | 20 | 1 | line 3 `timeout`; line 20 `default` | Inference: shared utility module for utils/bash/specs. |
| `restored-src/src/utils/bash/specs/index.ts` | 18 | 1 | line 10 `default` | Inference: shared utility module for utils/bash/specs. |
| `restored-src/src/utils/bash/specs/alias.ts` | 14 | 1 | line 3 `alias`; line 14 `default` | Inference: shared utility module for utils/bash/specs. |
| `restored-src/src/utils/bash/specs/nohup.ts` | 13 | 1 | line 3 `nohup`; line 13 `default` | Inference: shared utility module for utils/bash/specs. |
| `restored-src/src/utils/bash/specs/sleep.ts` | 13 | 1 | line 3 `sleep`; line 13 `default` | Inference: shared utility module for utils/bash/specs. |
| `restored-src/src/utils/bash/specs/time.ts` | 13 | 1 | line 3 `time`; line 13 `default` | Inference: shared utility module for utils/bash/specs. |

### `utils/claudeInChrome`

- Files: 7
- Lines: 2337
- Important anchors: 77
- Public surface entries: 40
- Role: Inference: shared utilities and cross-cutting runtime helpers.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/utils/claudeInChrome/common.ts` | 540 | 15 | line 12 `CLAUDE_IN_CHROME_MCP_SERVER_NAME`; line 39 `CHROMIUM_BROWSERS`; line 219 `BROWSER_DETECTION_ORDER` | Inference: shared utility module for utils/claudeInChrome. |
| `restored-src/src/utils/claudeInChrome/chromeNativeHost.ts` | 527 | 2 | line 26 `VERSION`; line 27 `MAX_MESSAGE_SIZE`; line 29 `LOG_FILE` | Inference: shared utility module for utils/claudeInChrome. |
| `restored-src/src/utils/claudeInChrome/setup.ts` | 400 | 5 | line 34 `CHROME_EXTENSION_RECONNECT_URL`; line 36 `NATIVE_HOST_IDENTIFIER`; line 37 `NATIVE_HOST_MANIFEST_NAME` | Inference: shared utility module for utils/claudeInChrome. |
| `restored-src/src/utils/claudeInChrome/mcpServer.ts` | 293 | 2 | line 2 `ClaudeForChromeContext`; line 4 `Logger`; line 24 `EXTENSION_DOWNLOAD_URL` | Inference: shared utility module for utils/claudeInChrome. |
| `restored-src/src/utils/claudeInChrome/toolRendering.tsx` | 261 | 4 | line 9 `Tool`; line 15 `ChromeToolName`; line 16 `CHROME_EXTENSION_FOCUS_TAB_URL_BASE` | Inference: Ink/React UI surface for utils/claudeInChrome. |
| `restored-src/src/utils/claudeInChrome/setupPortable.ts` | 233 | 7 | line 6 `CHROME_EXTENSION_URL`; line 9 `PROD_EXTENSION_ID`; line 11 `DEV_EXTENSION_ID` | Inference: shared utility module for utils/claudeInChrome. |
| `restored-src/src/utils/claudeInChrome/prompt.ts` | 83 | 5 | line 1 `BASE_CHROME_PROMPT`; line 53 `CHROME_TOOL_SEARCH_INSTRUCTIONS`; line 68 `getChromeSystemPrompt` | Inference: shared utility module for utils/claudeInChrome. |

### `utils/computerUse`

- Files: 15
- Lines: 2161
- Important anchors: 104
- Public surface entries: 34
- Role: Inference: shared utilities and cross-cutting runtime helpers.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/utils/computerUse/executor.ts` | 658 | 2 | line 57 `SCREENSHOT_JPEG_QUALITY`; line 60 `computeTargetDims`; line 70 `readClipboardViaPbpaste` | Inference: shared utility module for utils/computerUse. |
| `restored-src/src/utils/computerUse/wrapper.tsx` | 335 | 2 | line 30 `CallOverride`; line 31 `Binding`; line 33 `dispatch` | Inference: Ink/React UI surface for utils/computerUse. |
| `restored-src/src/utils/computerUse/computerUseLock.ts` | 215 | 6 | line 10 `LOCK_FILENAME`; line 14 `unregisterCleanup`; line 16 `ComputerUseLock` | Inference: shared utility module for utils/computerUse. |
| `restored-src/src/utils/computerUse/appNames.ts` | 196 | 1 | line 16 `InstalledAppLike`; line 33 `PATH_ALLOWLIST`; line 44 `NAME_PATTERN_BLOCKLIST` | Inference: shared utility module for utils/computerUse. |
| `restored-src/src/utils/computerUse/toolRendering.tsx` | 124 | 1 | line 6 `CuToolInput`; line 18 `fmtCoord`; line 21 `RESULT_SUMMARY` | Inference: Ink/React UI surface for utils/computerUse. |
| `restored-src/src/utils/computerUse/mcpServer.ts` | 106 | 2 | line 18 `APP_ENUM_TIMEOUT_MS`; line 25 `tryGetInstalledAppNames`; line 60 `createComputerUseMcpServerForCli` | Inference: shared utility module for utils/computerUse. |
| `restored-src/src/utils/computerUse/cleanup.ts` | 86 | 1 | line 15 `UNHIDE_TIMEOUT_MS`; line 30 `cleanupComputerUseAfterTurn` | Inference: tool implementation, tool UI, or tool registry support for utils/computerUse. |
| `restored-src/src/utils/computerUse/drainRunLoop.ts` | 79 | 3 | line 18 `pending`; line 20 `drainTick`; line 24 `retain` | Inference: shared utility module for utils/computerUse. |
| `restored-src/src/utils/computerUse/gates.ts` | 72 | 3 | line 7 `ChicagoConfig`; line 12 `DEFAULTS`; line 26 `readConfig` | Inference: shared utility module for utils/computerUse. |
| `restored-src/src/utils/computerUse/hostAdapter.ts` | 69 | 1 | line 12 `DebugLogger`; line 13 `silly`; line 16 `debug` | Inference: shared utility module for utils/computerUse. |
| `restored-src/src/utils/computerUse/common.ts` | 61 | 5 | line 4 `COMPUTER_USE_MCP_SERVER_NAME`; line 13 `CLI_HOST_BUNDLE_ID`; line 21 `TERMINAL_BUNDLE_ID_FALLBACK` | Inference: shared utility module for utils/computerUse. |
| `restored-src/src/utils/computerUse/escHotkey.ts` | 54 | 3 | line 23 `registered`; line 25 `registerEscHotkey`; line 40 `unregisterEscHotkey` | Inference: shared utility module for utils/computerUse. |
| `restored-src/src/utils/computerUse/setup.ts` | 53 | 1 | line 23 `setupComputerUseMCP` | Inference: shared utility module for utils/computerUse. |
| `restored-src/src/utils/computerUse/inputLoader.ts` | 30 | 1 | line 22 `requireComputerUseInput` | Inference: shared utility module for utils/computerUse. |
| `restored-src/src/utils/computerUse/swiftLoader.ts` | 23 | 2 | line 15 `requireComputerUseSwift`; line 23 `ComputerUseAPI` | Inference: shared utility module for utils/computerUse. |

### `utils/deepLink`

- Files: 6
- Lines: 1388
- Important anchors: 44
- Public surface entries: 17
- Role: Inference: shared utilities and cross-cutting runtime helpers.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/utils/deepLink/terminalLauncher.ts` | 557 | 3 | line 21 `TerminalInfo`; line 46 `LINUX_TERMINALS`; line 64 `detectMacosTerminal` | Inference: shared utility module for utils/deepLink. |
| `restored-src/src/utils/deepLink/registerProtocol.ts` | 348 | 4 | line 33 `MACOS_BUNDLE_ID`; line 34 `APP_NAME`; line 35 `DESKTOP_FILE_NAME` | Inference: shared utility module for utils/deepLink. |
| `restored-src/src/utils/deepLink/parseDeepLink.ts` | 170 | 4 | line 23 `DEEP_LINK_PROTOCOL`; line 25 `DeepLinkAction`; line 36 `containsControlChars` | Inference: shared utility module for utils/deepLink. |
| `restored-src/src/utils/deepLink/protocolHandler.ts` | 136 | 2 | line 36 `handleDeepLinkUri`; line 84 `handleUrlSchemeLaunch`; line 117 `resolveCwd` | Inference: shared utility module for utils/deepLink. |
| `restored-src/src/utils/deepLink/banner.ts` | 123 | 3 | line 22 `STALE_FETCH_WARN_MS`; line 30 `LONG_PREFILL_THRESHOLD`; line 32 `DeepLinkBannerInfo` | Inference: shared utility module for utils/deepLink. |
| `restored-src/src/utils/deepLink/terminalPreference.ts` | 54 | 1 | line 18 `TERM_PROGRAM_TO_APP`; line 38 `updateDeepLinkTerminalPreference` | Inference: shared utility module for utils/deepLink. |

### `utils/dxt`

- Files: 2
- Lines: 314
- Important anchors: 16
- Public surface entries: 9
- Role: Inference: shared utilities and cross-cutting runtime helpers.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/utils/dxt/zip.ts` | 226 | 5 | line 7 `LIMITS`; line 18 `ZipValidationState`; line 28 `ZipFileMetadata` | Inference: shared utility module for utils/dxt. |
| `restored-src/src/utils/dxt/helpers.ts` | 88 | 4 | line 13 `validateManifest`; line 39 `parseAndValidateManifestFromText`; line 56 `parseAndValidateManifestFromBytes` | Inference: shared utility module for utils/dxt. |

### `utils/filePersistence`

- Files: 2
- Lines: 413
- Important anchors: 17
- Public surface entries: 6
- Role: Inference: shared utilities and cross-cutting runtime helpers.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/utils/filePersistence/filePersistence.ts` | 287 | 3 | line 13 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 17 `FilesApiConfig`; line 31 `FailedPersistence` | Inference: shared utility module for utils/filePersistence. |
| `restored-src/src/utils/filePersistence/outputsScanner.ts` | 126 | 3 | line 17 `logDebug`; line 25 `getEnvironmentKind`; line 33 `hasParentPath` | Inference: shared utility module for utils/filePersistence. |

### `utils/git`

- Files: 3
- Lines: 1075
- Important anchors: 22
- Public surface entries: 23
- Role: Inference: shared utilities and cross-cutting runtime helpers.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/utils/git/gitFilesystem.ts` | 699 | 18 | line 31 `clearResolveGitDirCache`; line 40 `resolveGitDir`; line 98 `isSafeRefName` | Inference: shared utility module for utils/git. |
| `restored-src/src/utils/git/gitConfigParser.ts` | 277 | 2 | line 18 `parseGitConfigValue`; line 36 `parseConfigString`; line 78 `parseKeyValue` | Inference: shared utility module for utils/git. |
| `restored-src/src/utils/git/gitignore.ts` | 99 | 3 | line 23 `isPathGitignored`; line 43 `getGlobalGitignorePath`; line 53 `addFileGlobRuleToGitignore` | Inference: shared utility module for utils/git. |

### `utils/github`

- Files: 1
- Lines: 29
- Important anchors: 2
- Public surface entries: 2
- Role: Inference: shared utilities and cross-cutting runtime helpers.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/utils/github/ghAuthStatus.ts` | 29 | 2 | line 4 `GhAuthStatus`; line 17 `getGhAuthStatus` | Inference: shared utility module for utils/github. |

### `utils/hooks`

- Files: 17
- Lines: 3721
- Important anchors: 127
- Public surface entries: 80
- Role: Inference: shared utilities and cross-cutting runtime helpers.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/utils/hooks/sessionHooks.ts` | 447 | 13 | line 15 `FunctionHookCallback`; line 24 `FunctionHook`; line 42 `SessionStore` | Inference: shared utility module for utils/hooks. |
| `restored-src/src/utils/hooks/hooksConfigManager.ts` | 400 | 7 | line 7 `IndividualHookConfig`; line 11 `MatcherMetadata`; line 16 `HookEventMetadata` | Inference: shared utility module for utils/hooks. |
| `restored-src/src/utils/hooks/execAgentHook.ts` | 339 | 1 | line 36 `execAgentHook`; line 81 `onParentTimeout`; line 136 `setInProgressToolUseIDs` | Inference: tool implementation, tool UI, or tool registry support for utils/hooks. |
| `restored-src/src/utils/hooks/AsyncHookRegistry.ts` | 309 | 7 | line 12 `PendingAsyncHook`; line 24 `stopProgressInterval`; line 28 `pendingHooks` | Inference: shared utility module for utils/hooks. |
| `restored-src/src/utils/hooks/ssrfGuard.ts` | 294 | 2 | line 42 `isBlockedAddress`; line 55 `isBlockedV4`; line 88 `isBlockedV6` | Inference: shared utility module for utils/hooks. |
| `restored-src/src/utils/hooks/hooksSettings.ts` | 271 | 7 | line 15 `HookSource`; line 22 `IndividualHookConfig`; line 33 `isHookEqual` | Inference: shared utility module for utils/hooks. |
| `restored-src/src/utils/hooks/skillImprovement.ts` | 267 | 3 | line 5 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 6 `AnalyticsMetadata_I_VERIFIED_THIS_IS_PII_TAGGED`; line 26 `ApiQueryHookConfig` | Inference: tool implementation, tool UI, or tool registry support for utils/hooks. |
| `restored-src/src/utils/hooks/execHttpHook.ts` | 242 | 1 | line 12 `DEFAULT_HTTP_HOOK_TIMEOUT_MS`; line 21 `getSandboxProxyConfig`; line 49 `getHttpHookPolicy` | Inference: shared utility module for utils/hooks. |
| `restored-src/src/utils/hooks/execPromptHook.ts` | 211 | 1 | line 21 `execPromptHook`; line 75 `getToolPermissionContext` | Inference: tool implementation, tool UI, or tool registry support for utils/hooks. |
| `restored-src/src/utils/hooks/hookEvents.ts` | 192 | 12 | line 22 `HookStartedEvent`; line 29 `HookProgressEvent`; line 39 `HookResponseEvent` | Inference: shared utility module for utils/hooks. |
| `restored-src/src/utils/hooks/fileChangedWatcher.ts` | 191 | 5 | line 14 `watcher`; line 16 `dynamicWatchPaths`; line 17 `dynamicWatchPathsSorted` | Inference: shared utility module for utils/hooks. |
| `restored-src/src/utils/hooks/apiQueryHookHelper.ts` | 141 | 4 | line 12 `ApiQueryHookContext`; line 16 `ApiQueryHookConfig`; line 18 `shouldRun` | Inference: shared utility module for utils/hooks. |
| `restored-src/src/utils/hooks/hooksConfigSnapshot.ts` | 133 | 6 | line 8 `initialHooksConfig`; line 18 `getHooksFromAllowedSources`; line 62 `shouldAllowManagedHooksOnly` | Inference: shared utility module for utils/hooks. |
| `restored-src/src/utils/hooks/hookHelpers.ts` | 83 | 4 | line 16 `hookResponseSchema`; line 30 `addArgumentsToPrompt`; line 41 `createStructuredOutputTool` | Inference: tool implementation, tool UI, or tool registry support for utils/hooks. |
| `restored-src/src/utils/hooks/postSamplingHooks.ts` | 70 | 5 | line 11 `REPLHookContext`; line 20 `PostSamplingHook`; line 25 `postSamplingHooks` | Inference: tool implementation, tool UI, or tool registry support for utils/hooks. |
| `restored-src/src/utils/hooks/registerFrontmatterHooks.ts` | 67 | 1 | line 18 `registerFrontmatterHooks` | Inference: shared utility module for utils/hooks. |
| `restored-src/src/utils/hooks/registerSkillHooks.ts` | 64 | 1 | line 20 `registerSkillHooks` | Inference: shared utility module for utils/hooks. |

### `utils/mcp`

- Files: 2
- Lines: 457
- Important anchors: 15
- Public surface entries: 16
- Role: Inference: shared utilities and cross-cutting runtime helpers.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/utils/mcp/elicitationValidation.ts` | 336 | 13 | line 15 `ValidationResult`; line 43 `isEnumSchema`; line 52 `isMultiSelectEnumSchema` | Inference: shared utility module for utils/mcp. |
| `restored-src/src/utils/mcp/dateTimeParser.ts` | 121 | 3 | line 6 `DateTimeParseResult`; line 23 `parseNaturalLanguageDateTime`; line 117 `looksLikeISO8601` | Inference: shared utility module for utils/mcp. |

### `utils/memory`

- Files: 2
- Lines: 20
- Important anchors: 3
- Public surface entries: 3
- Role: Inference: shared utilities and cross-cutting runtime helpers.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/utils/memory/types.ts` | 12 | 2 | line 3 `MEMORY_TYPE_VALUES`; line 12 `MemoryType` | Inference: shared utility module for utils/memory. |
| `restored-src/src/utils/memory/versions.ts` | 8 | 1 | line 6 `projectIsInGitRepo` | Inference: shared utility module for utils/memory. |

### `utils/messages`

- Files: 2
- Lines: 386
- Important anchors: 12
- Public surface entries: 9
- Role: Inference: shared utilities and cross-cutting runtime helpers.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/utils/messages/mappers.ts` | 290 | 6 | line 26 `toInternalMessages`; line 76 `SDKCompactMetadata`; line 78 `toSDKCompactMetadata` | Inference: tool implementation, tool UI, or tool registry support for utils/messages. |
| `restored-src/src/utils/messages/systemInit.ts` | 96 | 3 | line 23 `sdkCompatToolName`; line 27 `CommandLike`; line 29 `SystemInitInputs` | Inference: tool implementation, tool UI, or tool registry support for utils/messages. |

### `utils/model`

- Files: 16
- Lines: 2710
- Important anchors: 118
- Public surface entries: 100
- Role: Inference: shared utilities and cross-cutting runtime helpers.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/utils/model/model.ts` | 618 | 30 | line 32 `ModelShortName`; line 33 `ModelName`; line 34 `ModelSetting` | Inference: shared utility module for utils/model. |
| `restored-src/src/utils/model/modelOptions.ts` | 540 | 7 | line 38 `ModelOption`; line 45 `getDefaultOptionForUser`; line 76 `getCustomSonnetOption` | Inference: shared utility module for utils/model. |
| `restored-src/src/utils/model/bedrock.ts` | 265 | 9 | line 7 `getBedrockInferenceProfiles`; line 43 `findFirstMatch`; line 50 `createBedrockClient` | Inference: shared utility module for utils/model. |
| `restored-src/src/utils/model/modelAllowlist.ts` | 170 | 1 | line 10 `modelBelongsToFamily`; line 27 `prefixMatchesModel`; line 39 `modelMatchesVersionPrefix` | Inference: shared utility module for utils/model. |
| `restored-src/src/utils/model/modelStrings.ts` | 166 | 4 | line 12 `CanonicalModelId`; line 13 `ModelKey`; line 21 `ModelStrings` | Inference: shared utility module for utils/model. |
| `restored-src/src/utils/model/validateModel.ts` | 159 | 1 | line 15 `validModelCache`; line 20 `validateModel`; line 84 `handleValidationError` | Inference: shared utility module for utils/model. |
| `restored-src/src/utils/model/agent.ts` | 157 | 7 | line 12 `AGENT_MODEL_OPTIONS`; line 13 `AgentModelAlias`; line 15 `AgentModelOption` | Inference: shared utility module for utils/model. |
| `restored-src/src/utils/model/configs.ts` | 118 | 17 | line 4 `ModelConfig`; line 9 `CLAUDE_3_7_SONNET_CONFIG`; line 16 `CLAUDE_3_5_V2_SONNET_CONFIG` | Inference: shared utility module for utils/model. |
| `restored-src/src/utils/model/modelCapabilities.ts` | 118 | 3 | line 19 `ModelCapabilitySchema`; line 29 `CacheFileSchema`; line 36 `ModelCapability` | Inference: shared utility module for utils/model. |
| `restored-src/src/utils/model/deprecation.ts` | 101 | 1 | line 9 `DeprecatedModelInfo`; line 15 `NotDeprecatedInfo`; line 19 `DeprecationInfo` | Inference: shared utility module for utils/model. |
| `restored-src/src/utils/model/check1mAccess.ts` | 72 | 2 | line 11 `isExtraUsageEnabled`; line 46 `checkOpus1mAccess`; line 60 `checkSonnet1mAccess` | Inference: shared utility module for utils/model. |
| `restored-src/src/utils/model/antModels.ts` | 64 | 6 | line 4 `AntModel`; line 18 `AntModelSwitchCalloutConfig`; line 24 `AntModelOverrideConfig` | Inference: shared utility module for utils/model. |
| `restored-src/src/utils/model/modelSupportOverrides.ts` | 50 | 2 | line 4 `ModelCapabilityOverride`; line 11 `TIERS`; line 30 `get3PModelCapabilityOverride` | Inference: shared utility module for utils/model. |
| `restored-src/src/utils/model/contextWindowUpgradeCheck.ts` | 47 | 1 | line 9 `getAvailableUpgrade`; line 35 `getUpgradeMessage` | Inference: shared utility module for utils/model. |
| `restored-src/src/utils/model/providers.ts` | 40 | 4 | line 4 `APIProvider`; line 6 `getAPIProvider`; line 16 `getAPIProviderForStatsig` | Inference: shared utility module for utils/model. |
| `restored-src/src/utils/model/aliases.ts` | 25 | 5 | line 1 `MODEL_ALIASES`; line 10 `ModelAlias`; line 12 `isModelAlias` | Inference: shared utility module for utils/model. |

### `utils/nativeInstaller`

- Files: 5
- Lines: 3018
- Important anchors: 49
- Public surface entries: 53
- Role: Inference: shared utilities and cross-cutting runtime helpers.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/utils/nativeInstaller/installer.ts` | 1708 | 12 | line 74 `VERSION_RETENTION_COUNT`; line 81 `SetupMessage`; line 87 `getPlatform` | Inference: shared utility module for utils/nativeInstaller. |
| `restored-src/src/utils/nativeInstaller/download.ts` | 523 | 11 | line 25 `GCS_BUCKET_URL`; line 27 `ARTIFACTORY_REGISTRY_URL`; line 30 `getLatestVersionFromArtifactory` | Inference: shared utility module for utils/nativeInstaller. |
| `restored-src/src/utils/nativeInstaller/pidLock.ts` | 433 | 11 | line 35 `isPidBasedLockingEnabled`; line 54 `VersionLockContent`; line 64 `LockInfo` | Inference: shared utility module for utils/nativeInstaller. |
| `restored-src/src/utils/nativeInstaller/packageManagers.ts` | 336 | 11 | line 11 `PackageManager`; line 29 `getOsRelease`; line 45 `isDistroFamily` | Inference: shared utility module for utils/nativeInstaller. |
| `restored-src/src/utils/nativeInstaller/index.ts` | 18 | 8 | line 17 `SetupMessage` | Inference: shared utility module for utils/nativeInstaller. |

### `utils/permissions`

- Files: 24
- Lines: 9409
- Important anchors: 202
- Public surface entries: 216
- Role: Inference: shared utilities and cross-cutting runtime helpers.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/utils/permissions/filesystem.ts` | 1777 | 28 | line 57 `DANGEROUS_FILES`; line 74 `DANGEROUS_DIRECTORIES`; line 90 `normalizeCaseForComparison` | Inference: tool implementation, tool UI, or tool registry support for utils/permissions. |
| `restored-src/src/utils/permissions/permissionSetup.ts` | 1532 | 35 | line 94 `isDangerousBashPermission`; line 157 `isDangerousPowerShellPermission`; line 240 `isDangerousTaskPermission` | Inference: tool implementation, tool UI, or tool registry support for utils/permissions. |
| `restored-src/src/utils/permissions/yoloClassifier.ts` | 1495 | 12 | line 85 `AutoModeRules`; line 100 `getDefaultExternalAutoModeRules`; line 125 `buildDefaultExternalSystemPrompt` | Inference: tool implementation, tool UI, or tool registry support for utils/permissions. |
| `restored-src/src/utils/permissions/permissions.ts` | 1486 | 17 | line 116 `permissionRuleSourceDisplayString`; line 122 `getAllowRules`; line 137 `createPermissionRequestMessage` | Inference: tool implementation, tool UI, or tool registry support for utils/permissions. |
| `restored-src/src/utils/permissions/pathValidation.ts` | 485 | 11 | line 24 `MAX_DIRS_TO_LIST`; line 25 `GLOB_PATTERN_REGEX`; line 27 `FileOperationType` | Inference: tool implementation, tool UI, or tool registry support for utils/permissions. |
| `restored-src/src/utils/permissions/PermissionUpdate.ts` | 389 | 10 | line 28 `AdditionalWorkingDirectory`; line 30 `extractRules`; line 45 `hasRules` | Inference: tool implementation, tool UI, or tool registry support for utils/permissions. |
| `restored-src/src/utils/permissions/permissionsLoader.ts` | 296 | 7 | line 31 `shouldAllowManagedPermissionRulesOnly`; line 42 `shouldShowAlwaysAllowOptions`; line 46 `SUPPORTED_RULE_BEHAVIORS` | Inference: shared utility module for utils/permissions. |
| `restored-src/src/utils/permissions/permissionExplainer.ts` | 250 | 4 | line 14 `RiskLevel`; line 17 `RISK_LEVEL_NUMERIC`; line 24 `ERROR_TYPE_PARSE` | Inference: shared utility module for utils/permissions. |
| `restored-src/src/utils/permissions/shadowedRuleDetection.ts` | 234 | 5 | line 14 `ShadowType`; line 19 `UnreachableRule`; line 30 `DetectUnreachableRulesOptions` | Inference: tool implementation, tool UI, or tool registry support for utils/permissions. |
| `restored-src/src/utils/permissions/shellRuleMatching.ts` | 228 | 7 | line 14 `ESCAPED_STAR_PLACEHOLDER`; line 15 `ESCAPED_BACKSLASH_PLACEHOLDER`; line 16 `ESCAPED_STAR_PLACEHOLDER_RE` | Inference: shared utility module for utils/permissions. |
| `restored-src/src/utils/permissions/permissionRuleParser.ts` | 198 | 6 | line 10 `BRIEF_TOOL_NAME`; line 21 `LEGACY_TOOL_NAME_ALIASES`; line 31 `normalizeLegacyToolName` | Inference: tool implementation, tool UI, or tool registry support for utils/permissions. |
| `restored-src/src/utils/permissions/bypassPermissionsKillswitch.ts` | 155 | 6 | line 4 `AppState`; line 17 `bypassPermissionsCheckRan`; line 19 `checkAndDisableBypassPermissionsIfNeeded` | Inference: React component or UI helper for utils/permissions. |
| `restored-src/src/utils/permissions/PermissionMode.ts` | 141 | 14 | line 21 `permissionModeSchema`; line 22 `externalPermissionModeSchema`; line 26 `ModeColorKey` | Inference: shared utility module for utils/permissions. |
| `restored-src/src/utils/permissions/PermissionPromptToolResultSchema.ts` | 127 | 5 | line 15 `inputSchema`; line 28 `Input`; line 37 `decisionClassificationField` | Inference: tool implementation, tool UI, or tool registry support for utils/permissions. |
| `restored-src/src/utils/permissions/getNextPermissionMode.ts` | 101 | 2 | line 17 `canCycleToAuto`; line 34 `getNextPermissionMode`; line 88 `cyclePermissionMode` | Inference: tool implementation, tool UI, or tool registry support for utils/permissions. |
| `restored-src/src/utils/permissions/classifierDecision.ts` | 98 | 1 | line 27 `TERMINAL_CAPTURE_TOOL_NAME`; line 32 `OVERFLOW_TEST_TOOL_NAME`; line 37 `VERIFY_PLAN_EXECUTION_TOOL_NAME` | Inference: tool implementation, tool UI, or tool registry support for utils/permissions. |
| `restored-src/src/utils/permissions/dangerousPatterns.ts` | 80 | 2 | line 18 `CROSS_PLATFORM_CODE_EXEC`; line 44 `DANGEROUS_BASH_PATTERNS` | Inference: shared utility module for utils/permissions. |
| `restored-src/src/utils/permissions/PermissionUpdateSchema.ts` | 78 | 4 | line 22 `PermissionUpdate`; line 27 `permissionUpdateDestinationSchema`; line 42 `permissionUpdateSchema` | Inference: shared utility module for utils/permissions. |
| `restored-src/src/utils/permissions/bashClassifier.ts` | 61 | 11 | line 3 `PROMPT_PREFIX`; line 5 `ClassifierResult`; line 12 `ClassifierBehavior` | Inference: shared utility module for utils/permissions. |
| `restored-src/src/utils/permissions/denialTracking.ts` | 45 | 6 | line 7 `DenialTrackingState`; line 12 `DENIAL_LIMITS`; line 17 `createDenialTrackingState` | Inference: shared utility module for utils/permissions. |
| `restored-src/src/utils/permissions/PermissionRule.ts` | 40 | 6 | line 25 `permissionBehaviorSchema`; line 35 `permissionRuleValueSchema` | Inference: shared utility module for utils/permissions. |
| `restored-src/src/utils/permissions/autoModeState.ts` | 39 | 7 | line 4 `autoModeActive`; line 5 `autoModeFlagCli`; line 9 `autoModeCircuitBroken` | Inference: shared utility module for utils/permissions. |
| `restored-src/src/utils/permissions/classifierShared.ts` | 39 | 2 | line 15 `extractToolUseBlock`; line 30 `parseClassifierResponse` | Inference: shared utility module for utils/permissions. |
| `restored-src/src/utils/permissions/PermissionResult.ts` | 35 | 8 | line 24 `getRuleBehaviorDescription` | Inference: shared utility module for utils/permissions. |

### `utils/plugins`

- Files: 44
- Lines: 20521
- Important anchors: 364
- Public surface entries: 319
- Role: Inference: shared utilities and cross-cutting runtime helpers.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/utils/plugins/pluginLoader.ts` | 3302 | 21 | line 126 `getPluginCachePath`; line 139 `getVersionedCachePathIn`; line 172 `getVersionedCachePath` | Inference: shared utility module for utils/plugins. |
| `restored-src/src/utils/plugins/marketplaceManager.ts` | 2643 | 25 | line 110 `getMarketplacesCacheDir`; line 122 `clearMarketplacesCache`; line 129 `KnownMarketplacesConfig` | Inference: shared utility module for utils/plugins. |
| `restored-src/src/utils/plugins/schemas.ts` | 1681 | 44 | line 19 `ALLOWED_OFFICIAL_MARKETPLACE_NAMES`; line 48 `isMarketplaceAutoUpdate`; line 71 `BLOCKED_OFFICIAL_NAME_PATTERN` | Inference: shared utility module for utils/plugins. |
| `restored-src/src/utils/plugins/installedPluginsManager.ts` | 1268 | 26 | line 41 `PersistableScope`; line 78 `getInstalledPluginsFilePath`; line 86 `getInstalledPluginsV2FilePath` | Inference: shared utility module for utils/plugins. |
| `restored-src/src/utils/plugins/mcpbHandler.ts` | 968 | 12 | line 27 `UserConfigValues`; line 35 `UserConfigSchema`; line 40 `McpbLoadResult` | Inference: shared utility module for utils/plugins. |
| `restored-src/src/utils/plugins/loadPluginCommands.ts` | 946 | 4 | line 38 `PluginMarkdownFile`; line 46 `LoadConfig`; line 53 `isSkillFile` | Inference: shared utility module for utils/plugins. |
| `restored-src/src/utils/plugins/validatePlugin.ts` | 903 | 7 | line 24 `MARKETPLACE_ONLY_MANIFEST_FIELDS`; line 32 `ValidationResult`; line 40 `ValidationError` | Inference: shared utility module for utils/plugins. |
| `restored-src/src/utils/plugins/mcpPluginIntegration.ts` | 634 | 7 | line 4 `McpServerConfig`; line 34 `loadMcpServersFromMcpb`; line 131 `loadPluginMcpServers` | Inference: shared utility module for utils/plugins. |
| `restored-src/src/utils/plugins/pluginInstallationHelpers.ts` | 595 | 12 | line 64 `PluginInstallationInfo`; line 73 `getCurrentTimestamp`; line 87 `validatePathWithinBase` | Inference: shared utility module for utils/plugins. |
| `restored-src/src/utils/plugins/marketplaceHelpers.ts` | 592 | 15 | line 16 `formatFailureDetails`; line 38 `getMarketplaceSourceDisplay`; line 60 `createPluginId` | Inference: shared utility module for utils/plugins. |
| `restored-src/src/utils/plugins/officialMarketplaceStartupCheck.ts` | 439 | 5 | line 36 `OfficialMarketplaceSkipReason`; line 47 `isOfficialMarketplaceAutoInstallDisabled`; line 56 `RETRY_CONFIG` | Inference: shared utility module for utils/plugins. |
| `restored-src/src/utils/plugins/zipCache.ts` | 406 | 15 | line 55 `isPluginZipCacheEnabled`; line 64 `getPluginZipCachePath`; line 75 `getZipCacheKnownMarketplacesPath` | Inference: shared utility module for utils/plugins. |
| `restored-src/src/utils/plugins/pluginOptionsStorage.ts` | 400 | 11 | line 25 `UserConfigSchema`; line 31 `PluginOptionValues`; line 32 `PluginOptionSchema` | Inference: shared utility module for utils/plugins. |
| `restored-src/src/utils/plugins/lspPluginIntegration.ts` | 387 | 5 | line 18 `PluginOptionValues`; line 28 `validatePathWithinPlugin`; line 57 `loadPluginLspServers` | Inference: shared utility module for utils/plugins. |
| `restored-src/src/utils/plugins/lspRecommendation.ts` | 374 | 6 | line 30 `LspPluginRecommendation`; line 41 `MAX_IGNORED_COUNT`; line 46 `isOfficialMarketplace` | Inference: shared utility module for utils/plugins. |
| `restored-src/src/utils/plugins/loadPluginAgents.ts` | 348 | 2 | line 6 `AgentMemoryScope`; line 35 `VALID_MEMORY_SCOPES`; line 37 `loadAgentsFromDirectory` | Inference: tool implementation, tool UI, or tool registry support for utils/plugins. |
| `restored-src/src/utils/plugins/pluginStartupCheck.ts` | 341 | 8 | line 18 `ExtendedPluginScope`; line 19 `PersistablePluginScope`; line 39 `checkEnabledPlugins` | Inference: shared utility module for utils/plugins. |
| `restored-src/src/utils/plugins/dependencyResolver.ts` | 305 | 9 | line 25 `INLINE_MARKETPLACE`; line 38 `qualifyDependency`; line 53 `DependencyLookupResult` | Inference: shared utility module for utils/plugins. |
| `restored-src/src/utils/plugins/installCounts.ts` | 292 | 2 | line 23 `INSTALL_COUNTS_CACHE_VERSION`; line 24 `INSTALL_COUNTS_CACHE_FILENAME`; line 25 `INSTALL_COUNTS_URL` | Inference: shared utility module for utils/plugins. |
| `restored-src/src/utils/plugins/loadPluginHooks.ts` | 287 | 6 | line 20 `hotReloadSubscribed`; line 28 `convertPluginHooksToMatchers`; line 91 `loadPluginHooks` | Inference: shared utility module for utils/plugins. |
| `restored-src/src/utils/plugins/pluginAutoupdate.ts` | 284 | 5 | line 35 `PluginAutoUpdateCallback`; line 38 `pluginUpdateCallback`; line 42 `pendingNotification` | Inference: shared utility module for utils/plugins. |
| `restored-src/src/utils/plugins/reconciler.ts` | 265 | 6 | line 20 `DeclaredMarketplace`; line 26 `KnownMarketplacesFile`; line 27 `MarketplaceSource` | Inference: shared utility module for utils/plugins. |
| `restored-src/src/utils/plugins/officialMarketplaceGcs.ts` | 216 | 2 | line 21 `SafeString`; line 28 `GCS_BASE`; line 34 `ARC_PREFIX` | Inference: shared utility module for utils/plugins. |
| `restored-src/src/utils/plugins/refresh.ts` | 215 | 2 | line 38 `SetAppState`; line 40 `RefreshActivePluginsResult`; line 72 `refreshActivePlugins` | Inference: tool implementation, tool UI, or tool registry support for utils/plugins. |
| `restored-src/src/utils/plugins/pluginFlagging.ts` | 208 | 6 | line 24 `FLAGGED_PLUGINS_FILENAME`; line 26 `FlaggedPlugin`; line 31 `SEEN_EXPIRY_MS` | Inference: shared utility module for utils/plugins. |
| `restored-src/src/utils/plugins/cacheUtils.ts` | 196 | 4 | line 23 `ORPHANED_AT_FILENAME`; line 24 `CLEANUP_AGE_MS`; line 26 `clearAllPluginCaches` | Inference: tool implementation, tool UI, or tool registry support for utils/plugins. |
| `restored-src/src/utils/plugins/loadPluginOutputStyles.ts` | 178 | 2 | line 15 `loadOutputStylesFromDirectory`; line 36 `loadOutputStyleFromFile`; line 53 `baseStyleName` | Inference: shared utility module for utils/plugins. |
| `restored-src/src/utils/plugins/pluginDirectories.ts` | 178 | 6 | line 22 `PLUGINS_DIR`; line 23 `COWORK_PLUGINS_DIR`; line 34 `getPluginsDirectoryName` | Inference: shared utility module for utils/plugins. |
| `restored-src/src/utils/plugins/headlessPluginInstall.ts` | 174 | 1 | line 43 `installPluginsForHeadless`; line 102 `onProgress` | Inference: shared utility module for utils/plugins. |
| `restored-src/src/utils/plugins/hintRecommendation.ts` | 164 | 6 | line 15 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 16 `AnalyticsMetadata_I_VERIFIED_THIS_IS_PII_TAGGED`; line 20 `ClaudeCodeHint` | Inference: shared utility module for utils/plugins. |
| `restored-src/src/utils/plugins/zipCacheAdapters.ts` | 164 | 5 | line 19 `KnownMarketplacesFile`; line 21 `PluginMarketplace`; line 38 `readZipCacheKnownMarketplaces` | Inference: shared utility module for utils/plugins. |
| `restored-src/src/utils/plugins/parseMarketplaceInput.ts` | 162 | 1 | line 23 `parseMarketplaceInput`; line 93 `isWindows`; line 94 `isWindowsPath` | Inference: shared utility module for utils/plugins. |
| `restored-src/src/utils/plugins/pluginVersioning.ts` | 157 | 4 | line 36 `calculatePluginVersion`; line 114 `getGitCommitSha`; line 127 `getVersionFromPath` | Inference: shared utility module for utils/plugins. |
| `restored-src/src/utils/plugins/fetchTelemetry.ts` | 135 | 4 | line 17 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 21 `PluginFetchSource`; line 29 `PluginFetchOutcome` | Inference: shared utility module for utils/plugins. |
| `restored-src/src/utils/plugins/pluginBlocklist.ts` | 127 | 2 | line 34 `detectDelistedPlugins`; line 64 `detectAndUninstallDelistedPlugins` | Inference: shared utility module for utils/plugins. |
| `restored-src/src/utils/plugins/pluginIdentifier.ts` | 123 | 9 | line 7 `PluginScope`; line 14 `ExtendedPluginScope`; line 20 `PersistablePluginScope` | Inference: shared utility module for utils/plugins. |
| `restored-src/src/utils/plugins/orphanedPluginFilter.ts` | 114 | 1 | line 23 `ORPHANED_AT_FILENAME`; line 26 `cachedExclusions`; line 38 `getGlobExclusionsForPluginCache` | Inference: shared utility module for utils/plugins. |
| `restored-src/src/utils/plugins/addDirPluginSettings.ts` | 71 | 2 | line 18 `ExtraKnownMarketplace`; line 22 `SETTINGS_FILES`; line 34 `getAddDirEnabledPlugins` | Inference: shared utility module for utils/plugins. |
| `restored-src/src/utils/plugins/gitAvailability.ts` | 69 | 3 | line 21 `isCommandAvailable`; line 42 `checkGitAvailable`; line 59 `markGitUnavailable` | Inference: shared utility module for utils/plugins. |
| `restored-src/src/utils/plugins/performStartupChecks.tsx` | 69 | 1 | line 7 `SetAppState`; line 24 `performStartupChecks` | Inference: shared utility module for utils/plugins. |
| `restored-src/src/utils/plugins/walkPluginMarkdown.ts` | 69 | 1 | line 5 `SKILL_MD_RE`; line 21 `walkPluginMarkdown`; line 29 `scan` | Inference: shared utility module for utils/plugins. |
| `restored-src/src/utils/plugins/managedPlugins.ts` | 27 | 1 | line 9 `getManagedPluginNames` | Inference: shared utility module for utils/plugins. |
| `restored-src/src/utils/plugins/officialMarketplace.ts` | 25 | 2 | line 15 `OFFICIAL_MARKETPLACE_SOURCE`; line 25 `OFFICIAL_MARKETPLACE_NAME` | Inference: shared utility module for utils/plugins. |
| `restored-src/src/utils/plugins/pluginPolicy.ts` | 20 | 1 | line 17 `isPluginBlockedByPolicy` | Inference: shared utility module for utils/plugins. |

### `utils/powershell`

- Files: 3
- Lines: 2305
- Important anchors: 27
- Public surface entries: 45
- Role: Inference: shared utilities and cross-cutting runtime helpers.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/utils/powershell/parser.ts` | 1804 | 35 | line 43 `CommandElementChild`; line 72 `ParsedCommandElement`; line 164 `ParsedPowerShellCommand` | Inference: shared utility module for utils/powershell. |
| `restored-src/src/utils/powershell/staticPrefix.ts` | 316 | 2 | line 21 `ParsedCommandElement`; line 30 `extractPrefixFromElement`; line 166 `getCommandPrefixStatic` | Inference: shared utility module for utils/powershell. |
| `restored-src/src/utils/powershell/dangerousCmdlets.ts` | 185 | 8 | line 17 `FILEPATH_EXECUTION_CMDLETS`; line 28 `DANGEROUS_SCRIPT_BLOCK_CMDLETS`; line 45 `MODULE_LOADING_CMDLETS` | Inference: shared utility module for utils/powershell. |

### `utils/processUserInput`

- Files: 4
- Lines: 1765
- Important anchors: 27
- Public surface entries: 9
- Role: Inference: shared utilities and cross-cutting runtime helpers.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/utils/processUserInput/processSlashCommand.tsx` | 921 | 4 | line 49 `SlashCommandResult`; line 56 `MCP_SETTLE_POLL_MS`; line 57 `MCP_SETTLE_TIMEOUT_MS` | Inference: tool implementation, tool UI, or tool registry support for utils/processUserInput. |
| `restored-src/src/utils/processUserInput/processUserInput.ts` | 605 | 3 | line 15 `LocalJSXCommandContext`; line 31 `PromptInputMode`; line 34 `AgentMentionAttachment` | Inference: tool implementation, tool UI, or tool registry support for utils/processUserInput. |
| `restored-src/src/utils/processUserInput/processBashCommand.tsx` | 139 | 1 | line 17 `processBashCommand`; line 49 `setToolJSX`; line 55 `onProgress` | Inference: Ink/React UI surface for utils/processUserInput. |
| `restored-src/src/utils/processUserInput/processTextPrompt.ts` | 100 | 1 | line 19 `processTextPrompt` | Inference: shared utility module for utils/processUserInput. |

### `utils/sandbox`

- Files: 2
- Lines: 997
- Important anchors: 13
- Public surface entries: 19
- Role: Inference: shared utilities and cross-cutting runtime helpers.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/utils/sandbox/sandbox-adapter.ts` | 985 | 18 | line 63 `permissionRuleValueFromString`; line 78 `permissionRuleExtractPrefix`; line 99 `resolvePathPatternForSandbox` | Inference: tool implementation, tool UI, or tool registry support for utils/sandbox. |
| `restored-src/src/utils/sandbox/sandbox-ui-utils.ts` | 12 | 1 | line 10 `removeSandboxViolationTags` | Inference: shared utility module for utils/sandbox. |

### `utils/secureStorage`

- Files: 6
- Lines: 629
- Important anchors: 35
- Public surface entries: 15
- Role: Inference: shared utilities and cross-cutting runtime helpers.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/utils/secureStorage/macOsKeychainStorage.ts` | 231 | 2 | line 24 `SECURITY_STDIN_LINE_LIMIT`; line 26 `macOsKeychainStorage`; line 28 `read` | Inference: shared utility module for utils/secureStorage. |
| `restored-src/src/utils/secureStorage/keychainPrefetch.ts` | 116 | 4 | line 33 `KEYCHAIN_PREFETCH_TIMEOUT_MS`; line 39 `legacyApiKeyPrefetch`; line 41 `prefetchPromise` | Inference: shared utility module for utils/secureStorage. |
| `restored-src/src/utils/secureStorage/macOsKeychainHelpers.ts` | 111 | 6 | line 27 `CREDENTIALS_SERVICE_SUFFIX`; line 29 `getMacOsKeychainStorageServiceName`; line 43 `getUsername` | Inference: shared utility module for utils/secureStorage. |
| `restored-src/src/utils/secureStorage/plainTextStorage.ts` | 84 | 1 | line 13 `getStoragePath`; line 19 `plainTextStorage`; line 21 `read` | Inference: shared utility module for utils/secureStorage. |
| `restored-src/src/utils/secureStorage/fallbackStorage.ts` | 70 | 1 | line 7 `createFallbackStorage`; line 13 `read`; line 20 `readAsync` | Inference: shared utility module for utils/secureStorage. |
| `restored-src/src/utils/secureStorage/index.ts` | 17 | 1 | line 9 `getSecureStorage` | Inference: shared utility module for utils/secureStorage. |

### `utils/settings`

- Files: 16
- Lines: 4035
- Important anchors: 105
- Public surface entries: 103
- Role: Inference: shared utilities and cross-cutting runtime helpers.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/utils/settings/types.ts` | 1148 | 27 | line 35 `EnvironmentVariablesSchema`; line 42 `PermissionsSchema`; line 91 `ExtraKnownMarketplaceSchema` | Inference: shared utility module for utils/settings. |
| `restored-src/src/utils/settings/settings.ts` | 1015 | 21 | line 74 `loadManagedFileSettings`; line 127 `getManagedFileSettingsPresence`; line 178 `parseSettingsFile` | Inference: shared utility module for utils/settings. |
| `restored-src/src/utils/settings/changeDetector.ts` | 488 | 6 | line 31 `FILE_STABILITY_THRESHOLD_MS`; line 38 `FILE_STABILITY_POLL_INTERVAL_MS`; line 45 `INTERNAL_WRITE_WINDOW_MS` | Inference: shared utility module for utils/settings. |
| `restored-src/src/utils/settings/validation.ts` | 265 | 6 | line 15 `isInvalidTypeIssue`; line 23 `isInvalidValueIssue`; line 31 `isUnrecognizedKeysIssue` | Inference: shared utility module for utils/settings. |
| `restored-src/src/utils/settings/permissionValidation.ts` | 262 | 2 | line 15 `isEscaped`; line 29 `countUnescapedChar`; line 43 `hasUnescapedEmptyParens` | Inference: shared utility module for utils/settings. |
| `restored-src/src/utils/settings/constants.ts` | 202 | 12 | line 7 `SETTING_SOURCES`; line 24 `SettingSource`; line 26 `getSettingSourceName` | Inference: shared utility module for utils/settings. |
| `restored-src/src/utils/settings/validationTips.ts` | 164 | 2 | line 4 `ZodIssueCodeType`; line 6 `ValidationTip`; line 11 `TipContext` | Inference: shared utility module for utils/settings. |
| `restored-src/src/utils/settings/toolValidationConfig.ts` | 103 | 5 | line 8 `ToolValidationConfig`; line 26 `TOOL_VALIDATION_CONFIG`; line 43 `WebSearch` | Inference: shared utility module for utils/settings. |
| `restored-src/src/utils/settings/applySettingsChange.ts` | 92 | 1 | line 33 `applySettingsChange` | Inference: shared utility module for utils/settings. |
| `restored-src/src/utils/settings/settingsCache.ts` | 80 | 10 | line 5 `sessionSettingsCache`; line 7 `getSessionSettingsCache`; line 11 `setSessionSettingsCache` | Inference: shared utility module for utils/settings. |
| `restored-src/src/utils/settings/pluginOnlyPolicy.ts` | 60 | 3 | line 4 `CustomizationSurface`; line 19 `isRestrictedToPluginOnly`; line 40 `ADMIN_TRUSTED_SOURCES` | Inference: shared utility module for utils/settings. |
| `restored-src/src/utils/settings/validateEditTool.ts` | 45 | 1 | line 14 `validateInputForSettingsFileEdit` | Inference: tool implementation, tool UI, or tool registry support for utils/settings. |
| `restored-src/src/utils/settings/internalWrites.ts` | 37 | 3 | line 15 `timestamps`; line 17 `markInternalWrite`; line 26 `consumeInternalWrite` | Inference: shared utility module for utils/settings. |
| `restored-src/src/utils/settings/managedPath.ts` | 34 | 2 | line 8 `getManagedFilePath`; line 32 `getManagedSettingsDropInDir` | Inference: shared utility module for utils/settings. |
| `restored-src/src/utils/settings/allErrors.ts` | 32 | 1 | line 23 `getSettingsWithAllErrors` | Inference: shared utility module for utils/settings. |
| `restored-src/src/utils/settings/schemaOutput.ts` | 8 | 1 | line 5 `generateSettingsJSONSchema` | Inference: shared utility module for utils/settings. |

### `utils/settings/mdm`

- Files: 3
- Lines: 527
- Important anchors: 26
- Public surface entries: 21
- Role: Inference: shared utilities and cross-cutting runtime helpers.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/utils/settings/mdm/settings.ts` | 316 | 9 | line 53 `MdmResult`; line 54 `EMPTY_RESULT`; line 55 `mdmCache` | Inference: shared utility module for utils/settings/mdm. |
| `restored-src/src/utils/settings/mdm/rawRead.ts` | 130 | 4 | line 24 `RawReadResult`; line 30 `rawReadPromise`; line 32 `execFilePromise` | Inference: shared utility module for utils/settings/mdm. |
| `restored-src/src/utils/settings/mdm/constants.ts` | 81 | 8 | line 12 `MACOS_PREFERENCE_DOMAIN`; line 23 `WINDOWS_REGISTRY_KEY_PATH_HKLM`; line 25 `WINDOWS_REGISTRY_KEY_PATH_HKCU` | Inference: shared utility module for utils/settings/mdm. |

### `utils/shell`

- Files: 10
- Lines: 3069
- Important anchors: 57
- Public surface entries: 37
- Role: Inference: shared utilities and cross-cutting runtime helpers.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/utils/shell/readOnlyCommandValidation.ts` | 1893 | 12 | line 18 `FlagArgType`; line 26 `ExternalCommandConfig`; line 107 `GIT_READ_ONLY_COMMANDS` | Inference: shared utility module for utils/shell. |
| `restored-src/src/utils/shell/prefix.ts` | 367 | 5 | line 14 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 28 `DANGEROUS_SHELL_PREFIXES`; line 49 `CommandPrefixResult` | Inference: shared utility module for utils/shell. |
| `restored-src/src/utils/shell/bashProvider.ts` | 255 | 1 | line 39 `getDisableExtglobCommand`; line 58 `createBashShellProvider`; line 200 `getSpawnArgs` | Inference: shared utility module for utils/shell. |
| `restored-src/src/utils/shell/specPrefix.ts` | 241 | 2 | line 16 `URL_PROTOCOLS`; line 21 `DEPTH_RULES`; line 36 `toArray` | Inference: shared utility module for utils/shell. |
| `restored-src/src/utils/shell/powershellProvider.ts` | 123 | 2 | line 11 `buildPowerShellArgs`; line 23 `encodePowerShellCommand`; line 27 `createPowerShellProvider` | Inference: shared utility module for utils/shell. |
| `restored-src/src/utils/shell/powershellDetection.ts` | 107 | 5 | line 5 `probePath`; line 24 `findPowerShell`; line 59 `cachedPowerShellPath` | Inference: shared utility module for utils/shell. |
| `restored-src/src/utils/shell/shellProvider.ts` | 33 | 4 | line 1 `SHELL_TYPES`; line 2 `ShellType`; line 3 `DEFAULT_HOOK_SHELL` | Inference: shared utility module for utils/shell. |
| `restored-src/src/utils/shell/shellToolUtils.ts` | 22 | 2 | line 6 `SHELL_TOOL_NAMES`; line 17 `isPowerShellToolEnabled` | Inference: tool implementation, tool UI, or tool registry support for utils/shell. |
| `restored-src/src/utils/shell/outputLimits.ts` | 14 | 3 | line 3 `BASH_MAX_OUTPUT_UPPER_LIMIT`; line 4 `BASH_MAX_OUTPUT_DEFAULT`; line 6 `getMaxOutputLength` | Inference: shared utility module for utils/shell. |
| `restored-src/src/utils/shell/resolveDefaultShell.ts` | 14 | 1 | line 12 `resolveDefaultShell` | Inference: shared utility module for utils/shell. |

### `utils/skills`

- Files: 1
- Lines: 311
- Important anchors: 12
- Public surface entries: 5
- Role: Inference: shared utilities and cross-cutting runtime helpers.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/utils/skills/skillChangeDetector.ts` | 311 | 5 | line 27 `FILE_STABILITY_THRESHOLD_MS`; line 32 `FILE_STABILITY_POLL_INTERVAL_MS`; line 42 `RELOAD_DEBOUNCE_MS` | Inference: shared utility module for utils/skills. |

### `utils/suggestions`

- Files: 5
- Lines: 1213
- Important anchors: 49
- Public surface entries: 33
- Role: Inference: shared utilities and cross-cutting runtime helpers.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/utils/suggestions/commandSuggestions.ts` | 567 | 9 | line 12 `SEPARATORS`; line 14 `CommandSearchItem`; line 30 `getCommandFuse` | Inference: shared utility module for utils/suggestions. |
| `restored-src/src/utils/suggestions/directoryCompletion.ts` | 263 | 12 | line 9 `DirectoryEntry`; line 15 `PathEntry`; line 21 `CompletionOptions` | Inference: shared utility module for utils/suggestions. |
| `restored-src/src/utils/suggestions/slackChannelSuggestions.ts` | 209 | 6 | line 9 `SLACK_SEARCH_TOOL`; line 13 `cache`; line 16 `knownChannels` | Inference: shared utility module for utils/suggestions. |
| `restored-src/src/utils/suggestions/shellHistoryCompletion.ts` | 119 | 4 | line 7 `ShellHistoryMatch`; line 16 `shellHistoryCache`; line 17 `shellHistoryCacheTimestamp` | Inference: shared utility module for utils/suggestions. |
| `restored-src/src/utils/suggestions/skillUsageTracking.ts` | 55 | 2 | line 3 `SKILL_USAGE_DEBOUNCE_MS`; line 7 `lastWriteBySkill`; line 13 `recordSkillUsage` | Inference: shared utility module for utils/suggestions. |

### `utils/swarm`

- Files: 13
- Lines: 4486
- Important anchors: 93
- Public surface entries: 93
- Role: Inference: shared utilities and cross-cutting runtime helpers.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/utils/swarm/inProcessRunner.ts` | 1552 | 4 | line 112 `SetAppStateFn`; line 114 `PERMISSION_POLL_INTERVAL_MS`; line 128 `createInProcessCanUseTool` | Inference: tool implementation, tool UI, or tool registry support for utils/swarm. |
| `restored-src/src/utils/swarm/permissionSync.ts` | 928 | 24 | line 49 `SwarmPermissionRequestSchema`; line 88 `SwarmPermissionRequest`; line 95 `PermissionResolution` | Inference: shared utility module for utils/swarm. |
| `restored-src/src/utils/swarm/teamHelpers.ts` | 683 | 27 | line 19 `inputSchema`; line 45 `SpawnTeamOutput`; line 51 `CleanupOutput` | Inference: shared utility module for utils/swarm. |
| `restored-src/src/utils/swarm/It2SetupPrompt.tsx` | 379 | 1 | line 11 `SetupStep`; line 12 `Props`; line 13 `onDone` | Inference: Ink/React UI surface for utils/swarm. |
| `restored-src/src/utils/swarm/spawnInProcess.ts` | 328 | 5 | line 45 `SetAppStateFn`; line 51 `SpawnContext`; line 59 `InProcessSpawnConfig` | Inference: shared utility module for utils/swarm. |
| `restored-src/src/utils/swarm/spawnUtils.ts` | 146 | 3 | line 23 `getTeammateCommand`; line 38 `buildInheritedCliFlags`; line 96 `TEAMMATE_ENV_VARS` | Inference: shared utility module for utils/swarm. |
| `restored-src/src/utils/swarm/teammateInit.ts` | 129 | 1 | line 28 `initializeTeammateHooks` | Inference: shared utility module for utils/swarm. |
| `restored-src/src/utils/swarm/reconnection.ts` | 119 | 2 | line 23 `computeInitialTeamContext`; line 75 `initializeTeammateContextFromSession` | Inference: shared utility module for utils/swarm. |
| `restored-src/src/utils/swarm/teammateLayoutManager.ts` | 107 | 7 | line 7 `teammateColorAssignments`; line 8 `colorIndex`; line 14 `getBackend` | Inference: tool implementation, tool UI, or tool registry support for utils/swarm. |
| `restored-src/src/utils/swarm/leaderPermissionBridge.ts` | 54 | 8 | line 16 `SetToolUseConfirmQueueFn`; line 20 `SetToolPermissionContextFn`; line 25 `registeredSetter` | Inference: tool implementation, tool UI, or tool registry support for utils/swarm. |
| `restored-src/src/utils/swarm/constants.ts` | 33 | 9 | line 1 `TEAM_LEAD_NAME`; line 2 `SWARM_SESSION_NAME`; line 3 `SWARM_VIEW_WINDOW_NAME` | Inference: shared utility module for utils/swarm. |
| `restored-src/src/utils/swarm/teammatePromptAddendum.ts` | 18 | 1 | line 8 `TEAMMATE_SYSTEM_PROMPT_ADDENDUM` | Inference: shared utility module for utils/swarm. |
| `restored-src/src/utils/swarm/teammateModel.ts` | 10 | 1 | line 8 `getHardcodedTeammateModelFallback` | Inference: shared utility module for utils/swarm. |

### `utils/swarm/backends`

- Files: 9
- Lines: 3062
- Important anchors: 97
- Public surface entries: 56
- Role: Inference: shared utilities and cross-cutting runtime helpers.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/utils/swarm/backends/TmuxBackend.ts` | 764 | 1 | line 23 `firstPaneUsedForExternal`; line 26 `cachedLeaderWindowTarget`; line 29 `paneCreationLock` | Inference: tool implementation, tool UI, or tool registry support for utils/swarm/backends. |
| `restored-src/src/utils/swarm/backends/registry.ts` | 464 | 13 | line 74 `ensureBackendsRegistered`; line 85 `registerTmuxBackend`; line 93 `registerITermBackend` | Inference: shared utility module for utils/swarm/backends. |
| `restored-src/src/utils/swarm/backends/ITermBackend.ts` | 370 | 1 | line 9 `teammateSessionIds`; line 12 `firstPaneUsed`; line 15 `paneCreationLock` | Inference: tool implementation, tool UI, or tool registry support for utils/swarm/backends. |
| `restored-src/src/utils/swarm/backends/PaneBackendExecutor.ts` | 354 | 2 | line 39 `PaneBackendExecutor`; line 52 `constructor`; line 62 `setContext` | Inference: tool implementation, tool UI, or tool registry support for utils/swarm/backends. |
| `restored-src/src/utils/swarm/backends/InProcessBackend.ts` | 339 | 2 | line 38 `InProcessBackend`; line 51 `setContext`; line 58 `isAvailable` | Inference: tool implementation, tool UI, or tool registry support for utils/swarm/backends. |
| `restored-src/src/utils/swarm/backends/types.ts` | 311 | 12 | line 9 `BackendType`; line 15 `PaneBackendType`; line 22 `PaneId` | Inference: tool implementation, tool UI, or tool registry support for utils/swarm/backends. |
| `restored-src/src/utils/swarm/backends/it2Setup.ts` | 245 | 11 | line 14 `PythonPackageManager`; line 19 `It2InstallResult`; line 28 `It2VerifyResult` | Inference: shared utility module for utils/swarm/backends. |
| `restored-src/src/utils/swarm/backends/detection.ts` | 128 | 8 | line 10 `ORIGINAL_USER_TMUX`; line 19 `ORIGINAL_TMUX_PANE`; line 22 `isInsideTmuxCached` | Inference: shared utility module for utils/swarm/backends. |
| `restored-src/src/utils/swarm/backends/teammateModeSnapshot.ts` | 87 | 6 | line 13 `TeammateMode`; line 16 `initialTeammateMode`; line 19 `cliTeammateModeOverride` | Inference: shared utility module for utils/swarm/backends. |

### `utils/task`

- Files: 5
- Lines: 1223
- Important anchors: 41
- Public surface entries: 33
- Role: Inference: shared utilities and cross-cutting runtime helpers.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/utils/task/diskOutput.ts` | 451 | 16 | line 30 `MAX_TASK_OUTPUT_BYTES`; line 31 `MAX_TASK_OUTPUT_BYTES_DISPLAY`; line 50 `getTaskOutputDir` | Inference: shared utility module for utils/task. |
| `restored-src/src/utils/task/TaskOutput.ts` | 390 | 1 | line 9 `DEFAULT_MAX_MEMORY`; line 10 `POLL_INTERVAL_MS`; line 11 `PROGRESS_TAIL_BYTES` | Inference: shared utility module for utils/task. |
| `restored-src/src/utils/task/framework.ts` | 308 | 11 | line 22 `POLL_INTERVAL_MS`; line 25 `STOPPED_DISPLAY_MS`; line 28 `PANEL_GRACE_MS` | Inference: shared utility module for utils/task. |
| `restored-src/src/utils/task/outputFormatting.ts` | 38 | 4 | line 4 `TASK_MAX_OUTPUT_UPPER_LIMIT`; line 5 `TASK_MAX_OUTPUT_DEFAULT`; line 7 `getMaxTaskOutputLength` | Inference: shared utility module for utils/task. |
| `restored-src/src/utils/task/sdkProgress.ts` | 36 | 1 | line 10 `emitTaskProgress` | Inference: shared utility module for utils/task. |

### `utils/telemetry`

- Files: 9
- Lines: 4044
- Important anchors: 86
- Public surface entries: 74
- Role: Inference: shared utilities and cross-cutting runtime helpers.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/utils/telemetry/perfettoTracing.ts` | 1120 | 22 | line 47 `TraceEventPhase`; line 58 `TraceEvent`; line 253 `initializePerfettoTracing` | Inference: shared utility module for utils/telemetry. |
| `restored-src/src/utils/telemetry/sessionTracing.ts` | 927 | 19 | line 126 `isEnhancedTelemetryEnabled`; line 176 `startInteractionSpan`; line 237 `endInteractionSpan` | Inference: shared utility module for utils/telemetry. |
| `restored-src/src/utils/telemetry/instrumentation.ts` | 825 | 5 | line 69 `DEFAULT_METRICS_EXPORT_INTERVAL_MS`; line 70 `DEFAULT_LOGS_EXPORT_INTERVAL_MS`; line 71 `DEFAULT_TRACES_EXPORT_INTERVAL_MS` | Inference: shared utility module for utils/telemetry. |
| `restored-src/src/utils/telemetry/betaSessionTracing.ts` | 491 | 9 | line 39 `APIMessage`; line 48 `seenHashes`; line 65 `clearBetaTracingState` | Inference: shared utility module for utils/telemetry. |
| `restored-src/src/utils/telemetry/pluginTelemetry.ts` | 289 | 14 | line 48 `hashPluginId`; line 66 `TelemetryPluginScope`; line 72 `getTelemetryPluginScope` | Inference: shared utility module for utils/telemetry. |
| `restored-src/src/utils/telemetry/bigqueryExporter.ts` | 252 | 1 | line 5 `MetricData`; line 6 `DataPoint`; line 7 `PushMetricExporter` | Inference: shared utility module for utils/telemetry. |
| `restored-src/src/utils/telemetry/events.ts` | 75 | 2 | line 8 `eventSequence`; line 11 `hasWarnedNoEventLogger`; line 13 `isUserPromptLoggingEnabled` | Inference: shared utility module for utils/telemetry. |
| `restored-src/src/utils/telemetry/skillLoadedEvent.ts` | 39 | 1 | line 3 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 4 `AnalyticsMetadata_I_VERIFIED_THIS_IS_PII_TAGGED`; line 13 `logSkillsLoaded` | Inference: tool implementation, tool UI, or tool registry support for utils/telemetry. |
| `restored-src/src/utils/telemetry/logger.ts` | 26 | 1 | line 4 `ClaudeCodeDiagLogger`; line 5 `error`; line 11 `warn` | Inference: shared utility module for utils/telemetry. |

### `utils/teleport`

- Files: 4
- Lines: 955
- Important anchors: 29
- Public surface entries: 33
- Role: Inference: shared utilities and cross-cutting runtime helpers.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/utils/teleport/api.ts` | 466 | 23 | line 84 `SessionStatus`; line 86 `GitSource`; line 93 `KnowledgeBaseSource` | Inference: shared utility module for utils/teleport. |
| `restored-src/src/utils/teleport/gitBundle.ts` | 292 | 2 | line 14 `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`; line 26 `DEFAULT_BUNDLE_MAX_BYTES`; line 28 `BundleScope` | Inference: shared utility module for utils/teleport. |
| `restored-src/src/utils/teleport/environments.ts` | 120 | 6 | line 9 `EnvironmentKind`; line 10 `EnvironmentState`; line 12 `EnvironmentResource` | Inference: shared utility module for utils/teleport. |
| `restored-src/src/utils/teleport/environmentSelection.ts` | 77 | 2 | line 8 `EnvironmentSelectionInfo`; line 24 `getEnvironmentSelectionInfo` | Inference: shared utility module for utils/teleport. |

### `utils/todo`

- Files: 1
- Lines: 18
- Important anchors: 5
- Public surface entries: 4
- Role: Inference: shared utilities and cross-cutting runtime helpers.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/utils/todo/types.ts` | 18 | 4 | line 4 `TodoStatusSchema`; line 8 `TodoItemSchema`; line 15 `TodoItem` | Inference: shared utility module for utils/todo. |

### `utils/ultraplan`

- Files: 2
- Lines: 476
- Important anchors: 21
- Public surface entries: 13
- Role: Inference: shared utilities and cross-cutting runtime helpers.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/utils/ultraplan/ccrSession.ts` | 349 | 8 | line 21 `POLL_INTERVAL_MS`; line 24 `MAX_CONSECUTIVE_FAILURES`; line 26 `PollFailReason` | Inference: tool implementation, tool UI, or tool registry support for utils/ultraplan. |
| `restored-src/src/utils/ultraplan/keyword.ts` | 127 | 5 | line 1 `TriggerPosition`; line 3 `OPEN_TO_CLOSE`; line 46 `findKeywordTriggerPositions` | Inference: shared utility module for utils/ultraplan. |

### `vim`

- Files: 5
- Lines: 1513
- Important anchors: 51
- Public surface entries: 39
- Role: Inference: exports `resolveMotion`, `isInclusiveMotion`, `isLinewiseMotion`, `OperatorContext` for `vim`.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/vim/operators.ts` | 556 | 14 | line 26 `OperatorContext`; line 42 `executeOperatorMotion`; line 59 `executeOperatorFind` | Inference: exports `OperatorContext`, `executeOperatorMotion`, `executeOperatorFind`, `executeOperatorTextObj` for vim. |
| `restored-src/src/vim/transitions.ts` | 490 | 3 | line 43 `TransitionContext`; line 51 `TransitionResult`; line 59 `transition` | Inference: exports `TransitionContext`, `TransitionResult`, `transition` for vim. |
| `restored-src/src/vim/types.ts` | 199 | 17 | line 33 `Operator`; line 35 `FindType`; line 37 `TextObjScope` | Inference: exports `Operator`, `FindType`, `TextObjScope`, `VimState` for vim. |
| `restored-src/src/vim/textObjects.ts` | 186 | 2 | line 14 `TextObjectRange`; line 19 `PAIRS`; line 38 `findTextObject` | Inference: exports `TextObjectRange`, `findTextObject` for vim. |
| `restored-src/src/vim/motions.ts` | 82 | 3 | line 13 `resolveMotion`; line 30 `applySingleMotion`; line 72 `isInclusiveMotion` | Inference: exports `resolveMotion`, `isInclusiveMotion`, `isLinewiseMotion` for vim. |

### `voice`

- Files: 1
- Lines: 54
- Important anchors: 3
- Public surface entries: 3
- Role: Inference: exports `isVoiceGrowthBookEnabled`, `hasVoiceAuth`, `isVoiceModeEnabled` for `voice`.

| File | Lines | Public Surface | First Important Anchors | Role |
| --- | ---: | ---: | --- | --- |
| `restored-src/src/voice/voiceModeEnabled.ts` | 54 | 3 | line 16 `isVoiceGrowthBookEnabled`; line 32 `hasVoiceAuth`; line 52 `isVoiceModeEnabled` | Inference: exports `isVoiceGrowthBookEnabled`, `hasVoiceAuth`, `isVoiceModeEnabled` for voice. |

