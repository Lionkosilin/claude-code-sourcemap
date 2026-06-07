# Source File Inventory: components

## Purpose
List file roles, important anchors, and dependency groups for files in the `components` group.

## Source Facts
- Files in this group: 389.
- Files with detected feature anchors: 389.
- Files with detected public surface: 389.
- Source lines in this group: 81546.

## Files

### `components/AgentProgressLine.tsx`

- Source: `restored-src/src/components/AgentProgressLine.tsx`
- Lines: 135
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 23 `AgentProgressLine`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | type | `Props` |
| 23 | 0 | export function | `AgentProgressLine` |

### `components/agents/AgentDetail.tsx`

- Source: `restored-src/src/components/agents/AgentDetail.tsx`
- Lines: 219
- Role: Inference: Ink/React UI surface for components/agents.
- Public surface: line 21 `AgentDetail`
- Internal dependencies: `relative` (11)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | type | `Props` |
| 19 | 1 | object function property | `onBack` |
| 21 | 0 | export function | `AgentDetail` |
| 71 | 1 | function constant | `renderToolsList` |

### `components/agents/AgentEditor.tsx`

- Source: `restored-src/src/components/agents/AgentEditor.tsx`
- Lines: 177
- Role: Inference: Ink/React UI surface for components/agents.
- Public surface: line 30 `AgentEditor`
- Internal dependencies: `relative` (12), `state` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | type | `Props` |
| 21 | 1 | object function property | `onSaved` |
| 22 | 1 | object function property | `onBack` |
| 24 | 0 | type | `EditMode` |
| 25 | 0 | type | `SaveChanges` |
| 30 | 0 | export function | `AgentEditor` |
| 101 | 2 | object function property | `action` |
| 104 | 2 | object function property | `action` |
| 107 | 2 | object function property | `action` |
| 135 | 1 | function constant | `renderMenu` |

### `components/agents/agentFileUtils.ts`

- Source: `restored-src/src/components/agents/agentFileUtils.ts`
- Lines: 272
- Role: Inference: React component or UI helper for components/agents.
- Public surface: line 20 `formatAgentAsMarkdown`; line 92 `getNewAgentFilePath`; line 104 `getActualAgentFilePath`; line 121 `getNewRelativeAgentFilePath`; line 135 `getActualRelativeAgentFilePath`; line 166 `saveAgentToFile`; line 208 `updateAgentFile`; line 241 `deleteAgentFromFile`
- Internal dependencies: `relative` (7), `utils` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 20 | 0 | export function | `formatAgentAsMarkdown` |
| 60 | 0 | function | `getAgentDirectoryPath` |
| 79 | 0 | function | `getRelativeAgentDirectoryPath` |
| 92 | 0 | export function | `getNewAgentFilePath` |
| 104 | 0 | export function | `getActualAgentFilePath` |
| 121 | 0 | export function | `getNewRelativeAgentFilePath` |
| 135 | 0 | export function | `getActualRelativeAgentFilePath` |
| 154 | 0 | async function | `ensureAgentDirectoryExists` |
| 166 | 0 | export async function | `saveAgentToFile` |
| 208 | 0 | export async function | `updateAgentFile` |
| 241 | 0 | export async function | `deleteAgentFromFile` |
| 260 | 0 | async function | `writeFileAndFlush` |

### `components/agents/AgentNavigationFooter.tsx`

- Source: `restored-src/src/components/agents/AgentNavigationFooter.tsx`
- Lines: 25
- Role: Inference: Ink/React UI surface for components/agents.
- Public surface: line 8 `AgentNavigationFooter`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | type | `Props` |
| 8 | 0 | export function | `AgentNavigationFooter` |

### `components/agents/AgentsList.tsx`

- Source: `restored-src/src/components/agents/AgentsList.tsx`
- Lines: 439
- Role: Inference: Ink/React UI surface for components/agents.
- Public surface: line 22 `AgentsList`
- Internal dependencies: `relative` (8), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | type | `Props` |
| 22 | 0 | export function | `AgentsList` |
| 404 | 0 | function | `_temp1` |
| 407 | 0 | function | `_temp0` |
| 410 | 0 | function | `_temp9` |
| 413 | 0 | function | `_temp8` |
| 416 | 0 | function | `_temp7` |
| 419 | 0 | function | `_temp6` |
| 422 | 0 | function | `_temp5` |
| 425 | 0 | function | `_temp4` |
| 428 | 0 | function | `_temp3` |
| 431 | 0 | function | `_temp2` |

### `components/agents/AgentsMenu.tsx`

- Source: `restored-src/src/components/agents/AgentsMenu.tsx`
- Lines: 799
- Role: Inference: Ink/React UI surface for components/agents.
- Public surface: line 31 `AgentsMenu`
- Internal dependencies: `relative` (19), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 25 | 0 | type | `Props` |
| 31 | 0 | export function | `AgentsMenu` |
| 770 | 0 | function | `_temp0` |
| 773 | 0 | function | `_temp9` |
| 776 | 0 | function | `_temp8` |
| 779 | 0 | function | `_temp7` |
| 782 | 0 | function | `_temp6` |
| 785 | 0 | function | `_temp5` |
| 788 | 0 | function | `_temp4` |
| 791 | 0 | function | `_temp3` |
| 794 | 0 | function | `_temp2` |
| 797 | 0 | function | `_temp` |

### `components/agents/ColorPicker.tsx`

- Source: `restored-src/src/components/agents/ColorPicker.tsx`
- Lines: 111
- Role: Inference: Ink/React UI surface for components/agents.
- Public surface: line 15 `ColorPicker`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | type | `ColorOption` |
| 9 | 0 | constant | `COLOR_OPTIONS` |
| 10 | 0 | type | `Props` |
| 13 | 1 | object function property | `onConfirm` |
| 15 | 0 | export function | `ColorPicker` |
| 106 | 0 | function | `_temp2` |
| 109 | 0 | function | `_temp` |

### `components/agents/generateAgent.ts`

- Source: `restored-src/src/components/agents/generateAgent.ts`
- Lines: 197
- Role: Inference: React component or UI helper for components/agents.
- Public surface: line 122 `generateAgent`
- Internal dependencies: `relative` (4), `utils` (3), `context.js` (1), `services` (1), `Tool.js` (1), `tools` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 20 | 0 | type | `GeneratedAgent` |
| 26 | 0 | constant | `AGENT_CREATION_SYSTEM_PROMPT` |
| 100 | 0 | constant | `AGENT_MEMORY_INSTRUCTIONS` |
| 122 | 0 | export async function | `generateAgent` |
| 156 | 3 | object function property | `getToolPermissionContext` |

### `components/agents/ModelSelector.tsx`

- Source: `restored-src/src/components/agents/ModelSelector.tsx`
- Lines: 67
- Role: Inference: Ink/React UI surface for components/agents.
- Public surface: line 11 `ModelSelector`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | interface | `ModelSelectorProps` |
| 8 | 1 | object function property | `onComplete` |
| 11 | 0 | export function | `ModelSelector` |

### `components/agents/new-agent-creation/CreateAgentWizard.tsx`

- Source: `restored-src/src/components/agents/new-agent-creation/CreateAgentWizard.tsx`
- Lines: 96
- Role: Inference: React component or UI helper for components/agents/new-agent-creation.
- Public surface: line 26 `CreateAgentWizard`
- Internal dependencies: `relative` (17)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 20 | 0 | type | `Props` |
| 23 | 1 | object function property | `onComplete` |
| 24 | 1 | object function property | `onCancel` |
| 26 | 0 | export function | `CreateAgentWizard` |
| 96 | 0 | function | `_temp` |

### `components/agents/new-agent-creation/wizard-steps/ColorStep.tsx`

- Source: `restored-src/src/components/agents/new-agent-creation/wizard-steps/ColorStep.tsx`
- Lines: 83
- Role: Inference: Ink/React UI surface for components/agents/new-agent-creation/wizard-steps.
- Public surface: line 13 `ColorStep`
- Internal dependencies: `relative` (10)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | export function | `ColorStep` |
| 39 | 5 | object function property | `getSystemPrompt` |

### `components/agents/new-agent-creation/wizard-steps/ConfirmStep.tsx`

- Source: `restored-src/src/components/agents/new-agent-creation/wizard-steps/ConfirmStep.tsx`
- Lines: 377
- Role: Inference: Ink/React UI surface for components/agents/new-agent-creation/wizard-steps.
- Public surface: line 27 `ConfirmStep`
- Internal dependencies: `relative` (17)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 20 | 0 | type | `Props` |
| 23 | 1 | object function property | `onSave` |
| 24 | 1 | object function property | `onSaveAndEdit` |
| 27 | 0 | export function | `ConfirmStep` |
| 357 | 0 | function | `_temp3` |
| 360 | 0 | function | `_temp2` |
| 363 | 0 | function | `_temp` |

### `components/agents/new-agent-creation/wizard-steps/ConfirmStepWrapper.tsx`

- Source: `restored-src/src/components/agents/new-agent-creation/wizard-steps/ConfirmStepWrapper.tsx`
- Lines: 73
- Role: Inference: React component or UI helper for components/agents/new-agent-creation/wizard-steps.
- Public surface: line 18 `ConfirmStepWrapper`
- Internal dependencies: `relative` (7), `services` (1), `state` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | type | `Props` |
| 16 | 1 | object function property | `onComplete` |
| 18 | 0 | export function | `ConfirmStepWrapper` |

### `components/agents/new-agent-creation/wizard-steps/DescriptionStep.tsx`

- Source: `restored-src/src/components/agents/new-agent-creation/wizard-steps/DescriptionStep.tsx`
- Lines: 122
- Role: Inference: Ink/React UI surface for components/agents/new-agent-creation/wizard-steps.
- Public surface: line 13 `DescriptionStep`
- Internal dependencies: `relative` (10)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | export function | `DescriptionStep` |

### `components/agents/new-agent-creation/wizard-steps/GenerateStep.tsx`

- Source: `restored-src/src/components/agents/new-agent-creation/wizard-steps/GenerateStep.tsx`
- Lines: 142
- Role: Inference: Ink/React UI surface for components/agents/new-agent-creation/wizard-steps.
- Public surface: line 16 `GenerateStep`
- Internal dependencies: `relative` (13)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | export function | `GenerateStep` |
| 77 | 1 | async function constant | `handleGenerate` |

### `components/agents/new-agent-creation/wizard-steps/LocationStep.tsx`

- Source: `restored-src/src/components/agents/new-agent-creation/wizard-steps/LocationStep.tsx`
- Lines: 79
- Role: Inference: Ink/React UI surface for components/agents/new-agent-creation/wizard-steps.
- Public surface: line 12 `LocationStep`
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | export function | `LocationStep` |

### `components/agents/new-agent-creation/wizard-steps/MemoryStep.tsx`

- Source: `restored-src/src/components/agents/new-agent-creation/wizard-steps/MemoryStep.tsx`
- Lines: 112
- Role: Inference: Ink/React UI surface for components/agents/new-agent-creation/wizard-steps.
- Public surface: line 18 `MemoryStep`
- Internal dependencies: `relative` (11)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | type | `MemoryOption` |
| 18 | 0 | export function | `MemoryStep` |

### `components/agents/new-agent-creation/wizard-steps/MethodStep.tsx`

- Source: `restored-src/src/components/agents/new-agent-creation/wizard-steps/MethodStep.tsx`
- Lines: 79
- Role: Inference: Ink/React UI surface for components/agents/new-agent-creation/wizard-steps.
- Public surface: line 11 `MethodStep`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | export function | `MethodStep` |

### `components/agents/new-agent-creation/wizard-steps/ModelStep.tsx`

- Source: `restored-src/src/components/agents/new-agent-creation/wizard-steps/ModelStep.tsx`
- Lines: 51
- Role: Inference: React component or UI helper for components/agents/new-agent-creation/wizard-steps.
- Public surface: line 10 `ModelStep`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | export function | `ModelStep` |

### `components/agents/new-agent-creation/wizard-steps/PromptStep.tsx`

- Source: `restored-src/src/components/agents/new-agent-creation/wizard-steps/PromptStep.tsx`
- Lines: 127
- Role: Inference: Ink/React UI surface for components/agents/new-agent-creation/wizard-steps.
- Public surface: line 13 `PromptStep`
- Internal dependencies: `relative` (10)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | export function | `PromptStep` |

### `components/agents/new-agent-creation/wizard-steps/ToolsStep.tsx`

- Source: `restored-src/src/components/agents/new-agent-creation/wizard-steps/ToolsStep.tsx`
- Lines: 60
- Role: Inference: React component or UI helper for components/agents/new-agent-creation/wizard-steps.
- Public surface: line 14 `ToolsStep`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | type | `Props` |
| 14 | 0 | export function | `ToolsStep` |

### `components/agents/new-agent-creation/wizard-steps/TypeStep.tsx`

- Source: `restored-src/src/components/agents/new-agent-creation/wizard-steps/TypeStep.tsx`
- Lines: 102
- Role: Inference: Ink/React UI surface for components/agents/new-agent-creation/wizard-steps.
- Public surface: line 17 `TypeStep`
- Internal dependencies: `relative` (11)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | type | `Props` |
| 17 | 0 | export function | `TypeStep` |

### `components/agents/ToolSelector.tsx`

- Source: `restored-src/src/components/agents/ToolSelector.tsx`
- Lines: 561
- Role: Inference: Ink/React UI surface for components/agents.
- Public surface: line 97 `ToolSelector`
- Internal dependencies: `tools` (18), `relative` (6), `services` (2), `Tool.js` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 31 | 0 | type | `Props` |
| 37 | 0 | type | `ToolBucket` |
| 42 | 0 | type | `ToolBuckets` |
| 49 | 0 | function | `getToolBuckets` |
| 77 | 0 | function | `getMcpServerBuckets` |
| 97 | 0 | export function | `ToolSelector` |
| 542 | 0 | function | `_temp8` |
| 543 | 0 | function | `_temp7` |
| 546 | 0 | function | `_temp6` |
| 547 | 0 | function | `_temp5` |
| 550 | 0 | function | `_temp4` |
| 553 | 0 | function | `_temp3` |

### `components/agents/types.ts`

- Source: `restored-src/src/components/agents/types.ts`
- Lines: 27
- Role: Inference: React component or UI helper for components/agents.
- Public surface: line 4 `AGENT_PATHS`; line 14 `ModeState`; line 23 `AgentValidationResult`
- Internal dependencies: `relative` (1), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export constant | `AGENT_PATHS` |
| 10 | 0 | type | `WithPreviousMode` |
| 11 | 0 | type | `WithAgent` |
| 14 | 0 | export type | `ModeState` |
| 23 | 0 | export type | `AgentValidationResult` |

### `components/agents/utils.ts`

- Source: `restored-src/src/components/agents/utils.ts`
- Lines: 18
- Role: Inference: React component or UI helper for components/agents.
- Public surface: line 5 `getAgentSourceDisplayName`
- Internal dependencies: `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | export function | `getAgentSourceDisplayName` |

### `components/agents/validateAgent.ts`

- Source: `restored-src/src/components/agents/validateAgent.ts`
- Lines: 109
- Role: Inference: React component or UI helper for components/agents.
- Public surface: line 9 `AgentValidationResult`; line 15 `validateAgentType`; line 35 `validateAgent`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | export type | `AgentValidationResult` |
| 15 | 0 | export function | `validateAgentType` |
| 35 | 0 | export function | `validateAgent` |

### `components/App.tsx`

- Source: `restored-src/src/components/App.tsx`
- Lines: 55
- Role: Inference: React component or UI helper for components.
- Public surface: line 19 `App`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | type | `Props` |
| 9 | 1 | object function property | `getFpsMetrics` |
| 19 | 0 | export function | `App` |

### `components/ApproveApiKey.tsx`

- Source: `restored-src/src/components/ApproveApiKey.tsx`
- Lines: 122
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 11 `ApproveApiKey`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | type | `Props` |
| 9 | 1 | interface/type method signature | `onDone` |
| 11 | 0 | export function | `ApproveApiKey` |

### `components/AutoModeOptInDialog.tsx`

- Source: `restored-src/src/components/AutoModeOptInDialog.tsx`
- Lines: 141
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 10 `AUTO_MODE_DESCRIPTION`; line 17 `AutoModeOptInDialog`
- Internal dependencies: `relative` (4), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | export constant | `AUTO_MODE_DESCRIPTION` |
| 11 | 0 | type | `Props` |
| 12 | 1 | interface/type method signature | `onAccept` |
| 13 | 1 | interface/type method signature | `onDecline` |
| 17 | 0 | export function | `AutoModeOptInDialog` |
| 139 | 0 | function | `_temp` |

### `components/AutoUpdater.tsx`

- Source: `restored-src/src/components/AutoUpdater.tsx`
- Lines: 197
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 23 `AutoUpdater`
- Internal dependencies: `relative` (10), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | type | `Props` |
| 17 | 1 | object function property | `onChangeIsUpdating` |
| 18 | 1 | object function property | `onAutoUpdaterResult` |
| 23 | 0 | export function | `AutoUpdater` |
| 37 | 1 | method/function body | `useEffect` |
| 164 | 1 | method/function body | `useEffect` |

### `components/AutoUpdaterWrapper.tsx`

- Source: `restored-src/src/components/AutoUpdaterWrapper.tsx`
- Lines: 90
- Role: Inference: React component or UI helper for components.
- Public surface: line 19 `AutoUpdaterWrapper`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | type | `Props` |
| 13 | 1 | object function property | `onChangeIsUpdating` |
| 14 | 1 | object function property | `onAutoUpdaterResult` |
| 19 | 0 | export function | `AutoUpdaterWrapper` |
| 35 | 3 | async function constant | `checkInstallation` |

### `components/AwsAuthStatusBox.tsx`

- Source: `restored-src/src/components/AwsAuthStatusBox.tsx`
- Lines: 81
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 6 `AwsAuthStatusBox`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | constant | `URL_RE` |
| 6 | 0 | export function | `AwsAuthStatusBox` |
| 71 | 0 | function | `_temp` |

### `components/BaseTextInput.tsx`

- Source: `restored-src/src/components/BaseTextInput.tsx`
- Lines: 135
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 22 `BaseTextInput`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | type | `BaseTextInputComponentProps` |
| 22 | 0 | export function | `BaseTextInput` |
| 59 | 2 | object function property | `onInput` |

### `components/BashModeProgress.tsx`

- Source: `restored-src/src/components/BashModeProgress.tsx`
- Lines: 55
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 13 `BashModeProgress`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | type | `Props` |
| 13 | 0 | export function | `BashModeProgress` |

### `components/BridgeDialog.tsx`

- Source: `restored-src/src/components/BridgeDialog.tsx`
- Lines: 400
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 20 `BridgeDialog`
- Internal dependencies: `relative` (10)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 17 | 0 | type | `Props` |
| 20 | 0 | export function | `BridgeDialog` |
| 343 | 0 | function | `_temp14` |
| 346 | 0 | function | `_temp13` |
| 349 | 0 | function | `_temp12` |
| 358 | 0 | function | `_temp11` |
| 367 | 0 | function | `_temp10` |
| 370 | 0 | function | `_temp1` |
| 371 | 0 | function | `_temp0` |
| 374 | 0 | function | `_temp9` |
| 377 | 0 | function | `_temp8` |
| 380 | 0 | function | `_temp7` |

### `components/BypassPermissionsModeDialog.tsx`

- Source: `restored-src/src/components/BypassPermissionsModeDialog.tsx`
- Lines: 86
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 12 `BypassPermissionsModeDialog`
- Internal dependencies: `relative` (5), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | type | `Props` |
| 10 | 1 | interface/type method signature | `onAccept` |
| 12 | 0 | export function | `BypassPermissionsModeDialog` |
| 81 | 0 | function | `_temp2` |
| 84 | 0 | function | `_temp` |

### `components/ChannelDowngradeDialog.tsx`

- Source: `restored-src/src/components/ChannelDowngradeDialog.tsx`
- Lines: 101
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 6 `ChannelDowngradeChoice`; line 16 `ChannelDowngradeDialog`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | export type | `ChannelDowngradeChoice` |
| 7 | 0 | type | `Props` |
| 9 | 1 | object function property | `onChoice` |
| 16 | 0 | export function | `ChannelDowngradeDialog` |

### `components/ClaudeCodeHint/PluginHintMenu.tsx`

- Source: `restored-src/src/components/ClaudeCodeHint/PluginHintMenu.tsx`
- Lines: 77
- Role: Inference: Ink/React UI surface for components/ClaudeCodeHint.
- Public surface: line 13 `PluginHintMenu`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | type | `Props` |
| 10 | 1 | object function property | `onResponse` |
| 12 | 0 | constant | `AUTO_DISMISS_MS` |
| 13 | 0 | export function | `PluginHintMenu` |
| 26 | 1 | function | `onSelect` |

### `components/ClaudeInChromeOnboarding.tsx`

- Source: `restored-src/src/components/ClaudeInChromeOnboarding.tsx`
- Lines: 120
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 14 `ClaudeInChromeOnboarding`
- Internal dependencies: `relative` (4), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | constant | `CHROME_EXTENSION_URL` |
| 10 | 0 | constant | `CHROME_PERMISSIONS_URL` |
| 11 | 0 | type | `Props` |
| 12 | 1 | interface/type method signature | `onDone` |
| 14 | 0 | export function | `ClaudeInChromeOnboarding` |
| 115 | 0 | function | `_temp` |

### `components/ClaudeMdExternalIncludesDialog.tsx`

- Source: `restored-src/src/components/ClaudeMdExternalIncludesDialog.tsx`
- Lines: 136
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 14 `ClaudeMdExternalIncludesDialog`
- Internal dependencies: `relative` (5), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | type | `Props` |
| 10 | 1 | interface/type method signature | `onDone` |
| 14 | 0 | export function | `ClaudeMdExternalIncludesDialog` |
| 117 | 0 | function | `_temp4` |
| 120 | 0 | function | `_temp3` |
| 127 | 0 | function | `_temp2` |
| 134 | 0 | function | `_temp` |

### `components/ClickableImageRef.tsx`

- Source: `restored-src/src/components/ClickableImageRef.tsx`
- Lines: 72
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 23 `ClickableImageRef`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | type | `Props` |
| 23 | 0 | export function | `ClickableImageRef` |

### `components/CompactSummary.tsx`

- Source: `restored-src/src/components/CompactSummary.tsx`
- Lines: 117
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 14 `CompactSummary`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | type | `Props` |
| 14 | 0 | export function | `CompactSummary` |

### `components/ConfigurableShortcutHint.tsx`

- Source: `restored-src/src/components/ConfigurableShortcutHint.tsx`
- Lines: 56
- Role: Inference: React component or UI helper for components.
- Public surface: line 33 `ConfigurableShortcutHint`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | type | `Props` |
| 33 | 0 | export function | `ConfigurableShortcutHint` |

### `components/ConsoleOAuthFlow.tsx`

- Source: `restored-src/src/components/ConsoleOAuthFlow.tsx`
- Lines: 630
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 54 `ConsoleOAuthFlow`
- Internal dependencies: `relative` (16), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 20 | 0 | type | `Props` |
| 21 | 1 | interface/type method signature | `onDone` |
| 26 | 0 | type | `OAuthStatus` |
| 53 | 0 | constant | `PASTE_HERE_MSG` |
| 54 | 0 | export function | `ConsoleOAuthFlow` |
| 95 | 1 | method/function body | `useEffect` |
| 104 | 1 | method/function body | `useEffect` |
| 112 | 1 | method/function body | `useKeybinding` |
| 123 | 1 | method/function body | `useKeybinding` |
| 133 | 1 | method/function body | `useKeybinding` |
| 332 | 0 | type | `OAuthStatusMessageProps` |
| 347 | 0 | function | `OAuthStatusMessage` |

### `components/ContextSuggestions.tsx`

- Source: `restored-src/src/components/ContextSuggestions.tsx`
- Lines: 46
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 11 `ContextSuggestions`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | type | `Props` |
| 11 | 0 | export function | `ContextSuggestions` |
| 44 | 0 | function | `_temp` |

### `components/ContextVisualization.tsx`

- Source: `restored-src/src/components/ContextVisualization.tsx`
- Lines: 488
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 105 `ContextVisualization`
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | constant | `RESERVED_CATEGORY_NAME` |
| 21 | 0 | function | `CollapseStatus` |
| 74 | 0 | constant | `SOURCE_DISPLAY_ORDER` |
| 77 | 0 | function | `groupBySource` |
| 102 | 0 | interface | `Props` |
| 105 | 0 | export function | `ContextVisualization` |
| 394 | 0 | function | `_temp27` |
| 397 | 0 | function | `_temp26` |
| 400 | 0 | function | `_temp25` |
| 404 | 0 | function | `_temp24` |
| 407 | 0 | function | `_temp23` |
| 410 | 0 | function | `_temp22` |

### `components/CoordinatorAgentStatus.tsx`

- Source: `restored-src/src/components/CoordinatorAgentStatus.tsx`
- Lines: 272
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 31 `getVisibleAgentTasks`; line 34 `CoordinatorTaskPanel`; line 83 `useCoordinatorTaskCount`
- Internal dependencies: `relative` (10)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 31 | 0 | export function | `getVisibleAgentTasks` |
| 34 | 0 | export function | `CoordinatorTaskPanel` |
| 83 | 0 | export function | `useCoordinatorTaskCount` |
| 89 | 0 | function | `_temp` |
| 92 | 0 | function | `MainLine` |
| 136 | 0 | type | `AgentLineProps` |
| 143 | 0 | function | `AgentLine` |

### `components/CostThresholdDialog.tsx`

- Source: `restored-src/src/components/CostThresholdDialog.tsx`
- Lines: 49
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 9 `CostThresholdDialog`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | type | `Props` |
| 7 | 1 | object function property | `onDone` |
| 9 | 0 | export function | `CostThresholdDialog` |

### `components/CtrlOToExpand.tsx`

- Source: `restored-src/src/components/CtrlOToExpand.tsx`
- Lines: 50
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 14 `SubAgentProvider`; line 29 `CtrlOToExpand`; line 47 `ctrlOToExpand`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | constant | `SubAgentContext` |
| 14 | 0 | export function | `SubAgentProvider` |
| 29 | 0 | export function | `CtrlOToExpand` |
| 47 | 0 | export function | `ctrlOToExpand` |

### `components/CustomSelect/index.ts`

- Source: `restored-src/src/components/CustomSelect/index.ts`
- Lines: 3
- Role: Inference: React component or UI helper for components/CustomSelect.
- Public surface: line 2 `OptionWithDescription`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 2 | 0 | type re-export | `OptionWithDescription` |

### `components/CustomSelect/option-map.ts`

- Source: `restored-src/src/components/CustomSelect/option-map.ts`
- Lines: 50
- Role: Inference: React component or UI helper for components/CustomSelect.
- Public surface: line 13 `default`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | type | `OptionMapItem` |
| 13 | 0 | export default | `default` |
| 17 | 1 | method/function body | `constructor` |

### `components/CustomSelect/select-input-option.tsx`

- Source: `restored-src/src/components/CustomSelect/select-input-option.tsx`
- Lines: 487
- Role: Inference: Ink/React UI surface for components/CustomSelect.
- Public surface: line 78 `SelectInputOption`
- Internal dependencies: `relative` (11)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | type | `Props` |
| 26 | 1 | object function property | `onInputChange` |
| 27 | 1 | object function property | `onSubmit` |
| 78 | 0 | export function | `SelectInputOption` |
| 485 | 0 | function | `_temp` |

### `components/CustomSelect/select-option.tsx`

- Source: `restored-src/src/components/CustomSelect/select-option.tsx`
- Lines: 67
- Role: Inference: React component or UI helper for components/CustomSelect.
- Public surface: line 4 `SelectOptionProps`; line 41 `SelectOption`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export type | `SelectOptionProps` |
| 41 | 0 | export function | `SelectOption` |

### `components/CustomSelect/select.tsx`

- Source: `restored-src/src/components/CustomSelect/select.tsx`
- Lines: 689
- Role: Inference: Ink/React UI surface for components/CustomSelect.
- Public surface: line 35 `OptionWithDescription`; line 70 `SelectProps`; line 192 `Select`
- Internal dependencies: `relative` (10)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | function | `getTextContent` |
| 28 | 0 | type | `BaseOption` |
| 35 | 0 | export type | `OptionWithDescription` |
| 70 | 0 | export type | `SelectProps` |
| 192 | 0 | export function | `Select` |
| 629 | 0 | function | `_temp9` |
| 632 | 0 | function | `_temp8` |
| 635 | 0 | function | `_temp7` |
| 638 | 0 | function | `_temp6` |
| 641 | 0 | function | `_temp5` |
| 644 | 0 | function | `_temp4` |
| 649 | 0 | function | `_temp3` |

### `components/CustomSelect/SelectMulti.tsx`

- Source: `restored-src/src/components/CustomSelect/SelectMulti.tsx`
- Lines: 212
- Role: Inference: Ink/React UI surface for components/CustomSelect.
- Public surface: line 11 `SelectMultiProps`; line 58 `SelectMulti`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | export type | `SelectMultiProps` |
| 58 | 0 | export function | `SelectMulti` |
| 212 | 0 | function | `_temp` |

### `components/CustomSelect/use-multi-select-state.ts`

- Source: `restored-src/src/components/CustomSelect/use-multi-select-state.ts`
- Lines: 414
- Role: Inference: Ink/React UI surface for components/CustomSelect.
- Public surface: line 14 `UseMultiSelectStateProps`; line 96 `MultiSelectState`; line 153 `useMultiSelectState`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | export type | `UseMultiSelectStateProps` |
| 47 | 1 | object function property | `onCancel` |
| 96 | 0 | export type | `MultiSelectState` |
| 145 | 1 | object function property | `updateInputValue` |
| 150 | 1 | object function property | `onCancel` |
| 153 | 0 | export function | `useMultiSelectState` |

### `components/CustomSelect/use-select-input.ts`

- Source: `restored-src/src/components/CustomSelect/use-select-input.ts`
- Lines: 287
- Role: Inference: Ink/React UI surface for components/CustomSelect.
- Public surface: line 13 `UseSelectProps`; line 86 `useSelectInput`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | export type | `UseSelectProps` |
| 86 | 0 | export constant | `useSelectInput` |

### `components/CustomSelect/use-select-navigation.ts`

- Source: `restored-src/src/components/CustomSelect/use-select-navigation.ts`
- Lines: 653
- Role: Inference: React component or UI helper for components/CustomSelect.
- Public surface: line 332 `UseSelectNavigationProps`; line 361 `SelectNavigation`; line 505 `useSelectNavigation`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | type | `State` |
| 40 | 0 | type | `Action` |
| 48 | 0 | type | `SetFocusAction` |
| 53 | 0 | type | `FocusNextOptionAction` |
| 57 | 0 | type | `FocusPreviousOptionAction` |
| 61 | 0 | type | `FocusNextPageAction` |
| 65 | 0 | type | `FocusPreviousPageAction` |
| 69 | 0 | type | `ResetAction` |
| 74 | 0 | constant | `reducer` |
| 332 | 0 | export type | `UseSelectNavigationProps` |
| 361 | 0 | export type | `SelectNavigation` |
| 505 | 0 | export function | `useSelectNavigation` |

### `components/CustomSelect/use-select-state.ts`

- Source: `restored-src/src/components/CustomSelect/use-select-state.ts`
- Lines: 157
- Role: Inference: React component or UI helper for components/CustomSelect.
- Public surface: line 5 `UseSelectStateProps`; line 44 `SelectState`; line 127 `useSelectState`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | export type | `UseSelectStateProps` |
| 44 | 0 | export type | `SelectState` |
| 89 | 1 | object function property | `focusNextOption` |
| 94 | 1 | object function property | `focusPreviousOption` |
| 99 | 1 | object function property | `focusNextPage` |
| 104 | 1 | object function property | `focusPreviousPage` |
| 109 | 1 | object function property | `focusOption` |
| 114 | 1 | object function property | `selectFocusedOption` |
| 127 | 0 | export function | `useSelectState` |

### `components/design-system/Byline.tsx`

- Source: `restored-src/src/components/design-system/Byline.tsx`
- Lines: 76
- Role: Inference: Ink/React UI surface for components/design-system.
- Public surface: line 37 `Byline`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | type | `Props` |
| 37 | 0 | export function | `Byline` |
| 74 | 0 | function | `_temp` |

### `components/design-system/color.ts`

- Source: `restored-src/src/components/design-system/color.ts`
- Lines: 30
- Role: Inference: React component or UI helper for components/design-system.
- Public surface: line 9 `color`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | export function | `color` |

### `components/design-system/Dialog.tsx`

- Source: `restored-src/src/components/design-system/Dialog.tsx`
- Lines: 137
- Role: Inference: Ink/React UI surface for components/design-system.
- Public surface: line 30 `Dialog`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | type | `DialogProps` |
| 15 | 1 | object function property | `onCancel` |
| 30 | 0 | export function | `Dialog` |

### `components/design-system/Divider.tsx`

- Source: `restored-src/src/components/design-system/Divider.tsx`
- Lines: 148
- Role: Inference: Ink/React UI surface for components/design-system.
- Public surface: line 66 `Divider`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | type | `DividerProps` |
| 66 | 0 | export function | `Divider` |

### `components/design-system/FuzzyPicker.tsx`

- Source: `restored-src/src/components/design-system/FuzzyPicker.tsx`
- Lines: 311
- Role: Inference: Ink/React UI surface for components/design-system.
- Public surface: line 68 `FuzzyPicker`
- Internal dependencies: `relative` (10)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | type | `PickerAction` |
| 17 | 1 | object function property | `handler` |
| 19 | 0 | type | `Props` |
| 24 | 1 | object function property | `getKey` |
| 26 | 1 | object function property | `renderItem` |
| 63 | 0 | constant | `DEFAULT_VISIBLE` |
| 66 | 0 | constant | `CHROME_ROWS` |
| 67 | 0 | constant | `MIN_VISIBLE` |
| 68 | 0 | export function | `FuzzyPicker` |
| 218 | 0 | type | `ListProps` |
| 225 | 0 | function | `List` |
| 308 | 0 | function | `firstWord` |

### `components/design-system/KeyboardShortcutHint.tsx`

- Source: `restored-src/src/components/design-system/KeyboardShortcutHint.tsx`
- Lines: 80
- Role: Inference: Ink/React UI surface for components/design-system.
- Public surface: line 38 `KeyboardShortcutHint`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | type | `Props` |
| 38 | 0 | export function | `KeyboardShortcutHint` |

### `components/design-system/ListItem.tsx`

- Source: `restored-src/src/components/design-system/ListItem.tsx`
- Lines: 243
- Role: Inference: Ink/React UI surface for components/design-system.
- Public surface: line 104 `ListItem`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | type | `ListItemProps` |
| 104 | 0 | export function | `ListItem` |
| 148 | 2 | function constant | `getTextColor` |

### `components/design-system/LoadingState.tsx`

- Source: `restored-src/src/components/design-system/LoadingState.tsx`
- Lines: 93
- Role: Inference: Ink/React UI surface for components/design-system.
- Public surface: line 48 `LoadingState`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | type | `LoadingStateProps` |
| 48 | 0 | export function | `LoadingState` |

### `components/design-system/Pane.tsx`

- Source: `restored-src/src/components/design-system/Pane.tsx`
- Lines: 76
- Role: Inference: Ink/React UI surface for components/design-system.
- Public surface: line 33 `Pane`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | type | `PaneProps` |
| 33 | 0 | export function | `Pane` |

### `components/design-system/ProgressBar.tsx`

- Source: `restored-src/src/components/design-system/ProgressBar.tsx`
- Lines: 85
- Role: Inference: Ink/React UI surface for components/design-system.
- Public surface: line 27 `ProgressBar`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | type | `Props` |
| 26 | 0 | constant | `BLOCKS` |
| 27 | 0 | export function | `ProgressBar` |

### `components/design-system/Ratchet.tsx`

- Source: `restored-src/src/components/design-system/Ratchet.tsx`
- Lines: 79
- Role: Inference: Ink/React UI surface for components/design-system.
- Public surface: line 10 `Ratchet`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | type | `Props` |
| 10 | 0 | export function | `Ratchet` |

### `components/design-system/StatusIcon.tsx`

- Source: `restored-src/src/components/design-system/StatusIcon.tsx`
- Lines: 94
- Role: Inference: Ink/React UI surface for components/design-system.
- Public surface: line 72 `StatusIcon`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | type | `Status` |
| 6 | 0 | type | `Props` |
| 72 | 0 | export function | `StatusIcon` |

### `components/design-system/Tabs.tsx`

- Source: `restored-src/src/components/design-system/Tabs.tsx`
- Lines: 339
- Role: Inference: Ink/React UI surface for components/design-system.
- Public surface: line 66 `Tabs`; line 261 `Tab`; line 289 `useTabsWidth`; line 307 `useTabHeaderFocus`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | type | `TabsProps` |
| 48 | 0 | type | `TabsContextValue` |
| 56 | 0 | constant | `TabsContext` |
| 66 | 0 | export function | `Tabs` |
| 243 | 0 | function | `_temp4` |
| 247 | 0 | function | `_temp3` |
| 250 | 0 | function | `_temp2` |
| 253 | 0 | function | `_temp` |
| 256 | 0 | type | `TabProps` |
| 261 | 0 | export function | `Tab` |
| 289 | 0 | export function | `useTabsWidth` |
| 307 | 0 | export function | `useTabHeaderFocus` |

### `components/design-system/ThemedBox.tsx`

- Source: `restored-src/src/components/design-system/ThemedBox.tsx`
- Lines: 155
- Role: Inference: Ink/React UI surface for components/design-system.
- Public surface: line 24 `Props`; line 155 `default`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | type | `ThemedColorProps` |
| 23 | 0 | type | `BaseStylesWithoutColors` |
| 24 | 0 | export type | `Props` |
| 42 | 0 | function | `resolveColor` |
| 56 | 0 | function | `ThemedBox` |
| 155 | 0 | export default | `default` |

### `components/design-system/ThemedText.tsx`

- Source: `restored-src/src/components/design-system/ThemedText.tsx`
- Lines: 123
- Role: Inference: Ink/React UI surface for components/design-system.
- Public surface: line 11 `TextHoverColorContext`; line 12 `Props`; line 80 `ThemedText`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | export constant | `TextHoverColorContext` |
| 12 | 0 | export type | `Props` |
| 66 | 0 | function | `resolveColor` |
| 80 | 0 | export default function | `ThemedText` |

### `components/design-system/ThemeProvider.tsx`

- Source: `restored-src/src/components/design-system/ThemeProvider.tsx`
- Lines: 169
- Role: Inference: Ink/React UI surface for components/design-system.
- Public surface: line 43 `ThemeProvider`; line 122 `useTheme`; line 144 `useThemeSetting`; line 147 `usePreviewTheme`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | type | `ThemeContextValue` |
| 11 | 1 | object function property | `setThemeSetting` |
| 12 | 1 | object function property | `setPreviewTheme` |
| 20 | 0 | constant | `DEFAULT_THEME` |
| 21 | 0 | constant | `ThemeContext` |
| 29 | 0 | type | `Props` |
| 34 | 0 | function | `defaultInitialTheme` |
| 37 | 0 | function | `defaultSaveTheme` |
| 43 | 0 | export function | `ThemeProvider` |
| 122 | 0 | export function | `useTheme` |
| 144 | 0 | export function | `useThemeSetting` |
| 147 | 0 | export function | `usePreviewTheme` |

### `components/DesktopHandoff.tsx`

- Source: `restored-src/src/components/DesktopHandoff.tsx`
- Lines: 192
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 13 `getDownloadUrl`; line 27 `DesktopHandoff`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | constant | `DESKTOP_DOCS_URL` |
| 13 | 0 | export function | `getDownloadUrl` |
| 21 | 0 | type | `DesktopHandoffState` |
| 22 | 0 | type | `Props` |
| 27 | 0 | export function | `DesktopHandoff` |
| 71 | 3 | async function constant | `performHandoff` |
| 186 | 0 | async function | `_temp2` |
| 192 | 0 | function | `_temp` |

### `components/DesktopUpsell/DesktopUpsellStartup.tsx`

- Source: `restored-src/src/components/DesktopUpsell/DesktopUpsellStartup.tsx`
- Lines: 170
- Role: Inference: Ink/React UI surface for components/DesktopUpsell.
- Public surface: line 19 `getDesktopUpsellConfig`; line 25 `shouldShowDesktopUpsellStartup`; line 37 `DesktopUpsellStartup`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | type | `DesktopUpsellConfig` |
| 15 | 0 | constant | `DESKTOP_UPSELL_DEFAULT` |
| 19 | 0 | export function | `getDesktopUpsellConfig` |
| 22 | 0 | function | `isSupportedPlatform` |
| 25 | 0 | export function | `shouldShowDesktopUpsellStartup` |
| 33 | 0 | type | `DesktopUpsellSelection` |
| 34 | 0 | type | `Props` |
| 35 | 1 | object function property | `onDone` |
| 37 | 0 | export function | `DesktopUpsellStartup` |
| 147 | 0 | function | `_temp2` |
| 156 | 0 | function | `_temp` |
| 157 | 1 | function constant | `newCount` |

### `components/DevBar.tsx`

- Source: `restored-src/src/components/DevBar.tsx`
- Lines: 48
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 11 `DevBar`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | function | `shouldShowDevBar` |
| 11 | 0 | export function | `DevBar` |
| 46 | 0 | function | `_temp` |

### `components/DevChannelsDialog.tsx`

- Source: `restored-src/src/components/DevChannelsDialog.tsx`
- Lines: 104
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 12 `DevChannelsDialog`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | type | `Props` |
| 10 | 1 | interface/type method signature | `onAccept` |
| 12 | 0 | export function | `DevChannelsDialog` |
| 99 | 0 | function | `_temp2` |
| 102 | 0 | function | `_temp` |

### `components/DiagnosticsDisplay.tsx`

- Source: `restored-src/src/components/DiagnosticsDisplay.tsx`
- Lines: 94
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 17 `DiagnosticsDisplay`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | type | `DiagnosticsAttachment` |
| 13 | 0 | type | `DiagnosticsDisplayProps` |
| 17 | 0 | export function | `DiagnosticsDisplay` |
| 86 | 0 | function | `_temp3` |
| 89 | 1 | function | `_temp2` |
| 92 | 1 | function | `_temp` |

### `components/diff/DiffDetailView.tsx`

- Source: `restored-src/src/components/diff/DiffDetailView.tsx`
- Lines: 280
- Role: Inference: Ink/React UI surface for components/diff.
- Public surface: line 25 `DiffDetailView`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | type | `Props` |
| 25 | 0 | export function | `DiffDetailView` |

### `components/diff/DiffDialog.tsx`

- Source: `restored-src/src/components/diff/DiffDialog.tsx`
- Lines: 382
- Role: Inference: Ink/React UI surface for components/diff.
- Public surface: line 55 `DiffDialog`
- Internal dependencies: `relative` (13)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 17 | 0 | type | `Props` |
| 23 | 0 | type | `ViewMode` |
| 24 | 0 | type | `DiffSource` |
| 30 | 0 | function | `turnDiffToDiffData` |
| 55 | 0 | export function | `DiffDialog` |
| 371 | 0 | function | `_temp3` |
| 374 | 0 | function | `_temp2` |
| 377 | 0 | function | `_temp` |

### `components/diff/DiffFileList.tsx`

- Source: `restored-src/src/components/diff/DiffFileList.tsx`
- Lines: 291
- Role: Inference: Ink/React UI surface for components/diff.
- Public surface: line 14 `DiffFileList`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | constant | `MAX_VISIBLE_FILES` |
| 10 | 0 | type | `Props` |
| 14 | 0 | export function | `DiffFileList` |
| 152 | 0 | function | `FileItem` |
| 209 | 0 | function | `FileStats` |

### `components/EffortCallout.tsx`

- Source: `restored-src/src/components/EffortCallout.tsx`
- Lines: 264
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 20 `EffortCallout`; line 219 `shouldShowEffortCallout`
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | type | `EffortCalloutSelection` |
| 15 | 0 | type | `Props` |
| 17 | 1 | object function property | `onDone` |
| 19 | 0 | constant | `AUTO_DISMISS_MS` |
| 20 | 0 | export function | `EffortCallout` |
| 159 | 0 | function | `_temp` |
| 162 | 0 | function | `EffortIndicatorSymbol` |
| 185 | 0 | function | `EffortOptionLabel` |
| 219 | 0 | export function | `shouldShowEffortCallout` |
| 256 | 0 | function | `markV2Dismissed` |

### `components/EffortIndicator.ts`

- Source: `restored-src/src/components/EffortIndicator.ts`
- Lines: 42
- Role: Inference: React component or UI helper for components.
- Public surface: line 18 `getEffortNotificationText`; line 27 `effortLevelToSymbol`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 1 | type | `EffortLevel` |
| 9 | 1 | type | `EffortValue` |
| 18 | 0 | export function | `getEffortNotificationText` |
| 27 | 0 | export function | `effortLevelToSymbol` |

### `components/ExitFlow.tsx`

- Source: `restored-src/src/components/ExitFlow.tsx`
- Lines: 47
- Role: Inference: React component or UI helper for components.
- Public surface: line 15 `ExitFlow`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | constant | `GOODBYE_MESSAGES` |
| 7 | 0 | function | `getRandomGoodbyeMessage` |
| 10 | 0 | type | `Props` |
| 11 | 1 | object function property | `onDone` |
| 15 | 0 | export function | `ExitFlow` |

### `components/ExportDialog.tsx`

- Source: `restored-src/src/components/ExportDialog.tsx`
- Lines: 127
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 25 `ExportDialog`
- Internal dependencies: `relative` (13)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | type | `ExportDialogProps` |
| 24 | 0 | type | `ExportOption` |
| 25 | 0 | export function | `ExportDialog` |
| 43 | 1 | async function constant | `handleSelectOption` |
| 57 | 1 | function constant | `handleFilenameSubmit` |
| 100 | 1 | function | `renderInputGuide` |

### `components/FallbackToolUseErrorMessage.tsx`

- Source: `restored-src/src/components/FallbackToolUseErrorMessage.tsx`
- Lines: 115
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 16 `FallbackToolUseErrorMessage`
- Internal dependencies: `relative` (4), `utils` (2), `components` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | constant | `MAX_RENDERED_LINES` |
| 12 | 0 | type | `Props` |
| 16 | 0 | export function | `FallbackToolUseErrorMessage` |

### `components/FallbackToolUseRejectedMessage.tsx`

- Source: `restored-src/src/components/FallbackToolUseRejectedMessage.tsx`
- Lines: 15
- Role: Inference: React component or UI helper for components.
- Public surface: line 5 `FallbackToolUseRejectedMessage`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | export function | `FallbackToolUseRejectedMessage` |

### `components/FastIcon.tsx`

- Source: `restored-src/src/components/FastIcon.tsx`
- Lines: 45
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 12 `FastIcon`; line 36 `getFastIconString`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | type | `Props` |
| 12 | 0 | export function | `FastIcon` |
| 36 | 0 | export function | `getFastIconString` |

### `components/Feedback.tsx`

- Source: `restored-src/src/components/Feedback.tsx`
- Lines: 591
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 71 `redactSensitiveInfo`; line 154 `Feedback`; line 393 `createGitHubIssueUrl`
- Internal dependencies: `relative` (23), `services` (2), `bootstrap` (1), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 34 | 0 | constant | `GITHUB_URL_LIMIT` |
| 35 | 0 | constant | `GITHUB_ISSUES_REPO_URL` |
| 36 | 0 | type | `Props` |
| 53 | 0 | type | `Step` |
| 54 | 0 | type | `FeedbackData` |
| 71 | 0 | export function | `redactSensitiveInfo` |
| 116 | 0 | function | `getSanitizedErrorLogs` |
| 137 | 0 | async function | `loadRawTranscriptJsonl` |
| 154 | 0 | export function | `Feedback` |
| 393 | 0 | export function | `createGitHubIssueUrl` |
| 447 | 0 | async function | `generateTitle` |
| 475 | 0 | function | `createFallbackTitle` |

### `components/FeedbackSurvey/FeedbackSurvey.tsx`

- Source: `restored-src/src/components/FeedbackSurvey/FeedbackSurvey.tsx`
- Lines: 173
- Role: Inference: Ink/React UI surface for components/FeedbackSurvey.
- Public surface: line 20 `FeedbackSurvey`
- Internal dependencies: `relative` (5), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | type | `Props` |
| 13 | 1 | object function property | `handleSelect` |
| 16 | 1 | object function property | `setInputValue` |
| 20 | 0 | export function | `FeedbackSurvey` |
| 104 | 0 | type | `ThanksProps` |
| 107 | 1 | object function property | `setInputValue` |
| 110 | 0 | function constant | `isFollowUpDigit` |
| 111 | 0 | function | `FeedbackSurveyThanks` |

### `components/FeedbackSurvey/FeedbackSurveyView.tsx`

- Source: `restored-src/src/components/FeedbackSurvey/FeedbackSurveyView.tsx`
- Lines: 107
- Role: Inference: Ink/React UI surface for components/FeedbackSurvey.
- Public surface: line 20 `isValidResponseInput`; line 22 `FeedbackSurveyView`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | type | `Props` |
| 7 | 1 | object function property | `onSelect` |
| 9 | 1 | object function property | `setInputValue` |
| 12 | 0 | constant | `RESPONSE_INPUTS` |
| 13 | 0 | type | `ResponseInput` |
| 14 | 0 | constant | `inputToResponse` |
| 20 | 0 | export function constant | `isValidResponseInput` |
| 21 | 0 | constant | `DEFAULT_MESSAGE` |
| 22 | 0 | export function | `FeedbackSurveyView` |

### `components/FeedbackSurvey/submitTranscriptShare.ts`

- Source: `restored-src/src/components/FeedbackSurvey/submitTranscriptShare.ts`
- Lines: 112
- Role: Inference: React component or UI helper for components/FeedbackSurvey.
- Public surface: line 23 `TranscriptShareTrigger`; line 29 `submitTranscriptShare`
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | type | `TranscriptShareResult` |
| 23 | 0 | export type | `TranscriptShareTrigger` |
| 29 | 0 | export async function | `submitTranscriptShare` |

### `components/FeedbackSurvey/TranscriptSharePrompt.tsx`

- Source: `restored-src/src/components/FeedbackSurvey/TranscriptSharePrompt.tsx`
- Lines: 87
- Role: Inference: Ink/React UI surface for components/FeedbackSurvey.
- Public surface: line 6 `TranscriptShareResponse`; line 20 `TranscriptSharePrompt`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | export type | `TranscriptShareResponse` |
| 7 | 0 | type | `Props` |
| 8 | 1 | object function property | `onSelect` |
| 10 | 1 | object function property | `setInputValue` |
| 12 | 0 | constant | `RESPONSE_INPUTS` |
| 13 | 0 | type | `ResponseInput` |
| 14 | 0 | constant | `inputToResponse` |
| 19 | 0 | function constant | `isValidResponseInput` |
| 20 | 0 | export function | `TranscriptSharePrompt` |

### `components/FeedbackSurvey/useDebouncedDigitInput.ts`

- Source: `restored-src/src/components/FeedbackSurvey/useDebouncedDigitInput.ts`
- Lines: 82
- Role: Inference: React component or UI helper for components/FeedbackSurvey.
- Public surface: line 18 `useDebouncedDigitInput`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | constant | `DEFAULT_DEBOUNCE_MS` |
| 18 | 0 | export function | `useDebouncedDigitInput` |
| 28 | 1 | object function property | `setInputValue` |
| 29 | 1 | object function property | `isValidDigit` |
| 30 | 1 | object function property | `onDigit` |
| 44 | 1 | method/function body | `useEffect` |

### `components/FeedbackSurvey/useFeedbackSurvey.tsx`

- Source: `restored-src/src/components/FeedbackSurvey/useFeedbackSurvey.tsx`
- Lines: 295
- Role: Inference: React component or UI helper for components/FeedbackSurvey.
- Public surface: line 43 `useFeedbackSurvey`
- Internal dependencies: `relative` (12), `services` (2), `hooks` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 17 | 0 | type | `FeedbackSurveyConfig` |
| 27 | 0 | type | `TranscriptAskConfig` |
| 30 | 0 | constant | `DEFAULT_FEEDBACK_SURVEY_CONFIG` |
| 40 | 0 | constant | `DEFAULT_TRANSCRIPT_ASK_CONFIG` |
| 43 | 0 | export function | `useFeedbackSurvey` |
| 46 | 1 | object function property | `handleSelect` |
| 47 | 1 | object function property | `handleTranscriptSelect` |
| 284 | 1 | method/function body | `useEffect` |

### `components/FeedbackSurvey/useMemorySurvey.tsx`

- Source: `restored-src/src/components/FeedbackSurvey/useMemorySurvey.tsx`
- Lines: 212
- Role: Inference: React component or UI helper for components/FeedbackSurvey.
- Public surface: line 47 `useMemorySurvey`
- Internal dependencies: `relative` (13), `services` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | constant | `HIDE_THANKS_AFTER_MS` |
| 19 | 0 | constant | `MEMORY_SURVEY_GATE` |
| 20 | 0 | constant | `MEMORY_SURVEY_EVENT` |
| 21 | 0 | constant | `SURVEY_PROBABILITY` |
| 22 | 0 | constant | `TRANSCRIPT_SHARE_TRIGGER` |
| 23 | 0 | constant | `MEMORY_WORD_RE` |
| 24 | 0 | function | `hasMemoryFileRead` |
| 47 | 0 | export function | `useMemorySurvey` |
| 54 | 1 | object function property | `handleSelect` |
| 55 | 1 | object function property | `handleTranscriptSelect` |
| 154 | 1 | method/function body | `useEffect` |

### `components/FeedbackSurvey/usePostCompactSurvey.tsx`

- Source: `restored-src/src/components/FeedbackSurvey/usePostCompactSurvey.tsx`
- Lines: 205
- Role: Inference: React component or UI helper for components/FeedbackSurvey.
- Public surface: line 32 `usePostCompactSurvey`
- Internal dependencies: `relative` (7), `services` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | constant | `HIDE_THANKS_AFTER_MS` |
| 14 | 0 | constant | `POST_COMPACT_SURVEY_GATE` |
| 15 | 0 | constant | `SURVEY_PROBABILITY` |
| 17 | 0 | function | `hasMessageAfterBoundary` |
| 32 | 0 | export function | `usePostCompactSurvey` |
| 172 | 0 | function | `_temp4` |
| 175 | 0 | function | `_temp3` |
| 178 | 0 | function | `_temp2` |
| 193 | 0 | function | `_temp` |

### `components/FeedbackSurvey/useSurveyState.tsx`

- Source: `restored-src/src/components/FeedbackSurvey/useSurveyState.tsx`
- Lines: 99
- Role: Inference: React component or UI helper for components/FeedbackSurvey.
- Public surface: line 14 `useSurveyState`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | type | `SurveyState` |
| 6 | 0 | type | `UseSurveyStateOptions` |
| 8 | 1 | object function property | `onOpen` |
| 9 | 1 | object function property | `onSelect` |
| 14 | 0 | export function | `useSurveyState` |
| 24 | 1 | object function property | `open` |
| 25 | 1 | object function property | `handleSelect` |
| 26 | 1 | object function property | `handleTranscriptSelect` |
| 34 | 2 | method/function body | `setTimeout` |
| 72 | 3 | method/function body | `void` |

### `components/FileEditToolDiff.tsx`

- Source: `restored-src/src/components/FileEditToolDiff.tsx`
- Lines: 180
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 23 `FileEditToolDiff`
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | type | `Props` |
| 18 | 0 | type | `DiffData` |
| 23 | 0 | export function | `FileEditToolDiff` |
| 53 | 0 | function | `DiffBody` |
| 81 | 0 | function | `DiffFrame` |
| 106 | 0 | async function | `loadDiffData` |
| 161 | 0 | function | `diffToolInputsOnly` |
| 172 | 0 | function | `normalizeEdit` |

### `components/FileEditToolUpdatedMessage.tsx`

- Source: `restored-src/src/components/FileEditToolUpdatedMessage.tsx`
- Lines: 123
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 18 `FileEditToolUpdatedMessage`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | type | `Props` |
| 18 | 0 | export function | `FileEditToolUpdatedMessage` |
| 112 | 0 | function | `_temp4` |
| 115 | 0 | function | `_temp3` |
| 118 | 0 | function | `_temp2` |
| 121 | 0 | function | `_temp` |

### `components/FileEditToolUseRejectedMessage.tsx`

- Source: `restored-src/src/components/FileEditToolUseRejectedMessage.tsx`
- Lines: 169
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 24 `FileEditToolUseRejectedMessage`
- Internal dependencies: `relative` (4), `hooks` (1), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | constant | `MAX_LINES_TO_RENDER` |
| 12 | 0 | type | `Props` |
| 24 | 0 | export function | `FileEditToolUseRejectedMessage` |

### `components/FilePathLink.tsx`

- Source: `restored-src/src/components/FilePathLink.tsx`
- Lines: 42
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 17 `FilePathLink`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | type | `Props` |
| 17 | 0 | export function | `FilePathLink` |

### `components/FullscreenLayout.tsx`

- Source: `restored-src/src/components/FullscreenLayout.tsx`
- Lines: 636
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 26 `ScrollChromeContext`; line 86 `useUnseenDivider`; line 200 `countUnseenAssistantTurns`; line 224 `UnseenDivider`; line 239 `computeUnseenDivider`; line 270 `FullscreenLayout`
- Internal dependencies: `relative` (13)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 20 | 0 | constant | `MODAL_TRANSCRIPT_PEEK` |
| 26 | 0 | export constant | `ScrollChromeContext` |
| 31 | 0 | type | `Props` |
| 86 | 0 | export function | `useUnseenDivider` |
| 200 | 0 | export function | `countUnseenAssistantTurns` |
| 217 | 0 | function | `assistantHasVisibleText` |
| 224 | 0 | export type | `UnseenDivider` |
| 239 | 0 | export function | `computeUnseenDivider` |
| 270 | 0 | export function | `FullscreenLayout` |
| 468 | 0 | function | `_temp3` |
| 481 | 0 | function | `_temp2` |
| 490 | 0 | function | `_temp` |

### `components/GlobalSearchDialog.tsx`

- Source: `restored-src/src/components/GlobalSearchDialog.tsx`
- Lines: 342
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 38 `GlobalSearchDialog`; line 331 `parseRipgrepLine`
- Internal dependencies: `relative` (13)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | type | `Props` |
| 22 | 0 | type | `Match` |
| 27 | 0 | constant | `VISIBLE_RESULTS` |
| 28 | 0 | constant | `DEBOUNCE_MS` |
| 29 | 0 | constant | `PREVIEW_CONTEXT_LINES` |
| 31 | 0 | constant | `MAX_MATCHES_PER_FILE` |
| 32 | 0 | constant | `MAX_TOTAL_MATCHES` |
| 38 | 0 | export function | `GlobalSearchDialog` |
| 265 | 0 | function | `_temp4` |
| 313 | 0 | function | `_temp3` |
| 316 | 0 | function | `_temp2` |
| 331 | 0 | export function | `parseRipgrepLine` |

### `components/grove/Grove.tsx`

- Source: `restored-src/src/components/grove/Grove.tsx`
- Lines: 462
- Role: Inference: Ink/React UI surface for components/grove.
- Public surface: line 10 `GroveDecision`; line 144 `GroveDialog`; line 357 `PrivacySettingsDialog`
- Internal dependencies: `relative` (6), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | export type | `GroveDecision` |
| 11 | 0 | type | `Props` |
| 14 | 1 | interface/type method signature | `onDone` |
| 16 | 0 | constant | `NEW_TERMS_ASCII` |
| 27 | 0 | function | `GracePeriodContentBody` |
| 91 | 0 | function | `PostGracePeriodContentBody` |
| 144 | 0 | export function | `GroveDialog` |
| 349 | 0 | function | `_temp` |
| 352 | 0 | type | `PrivacySettingsDialogProps` |
| 355 | 1 | interface/type method signature | `onDone` |
| 357 | 0 | export function | `PrivacySettingsDialog` |
| 460 | 0 | function | `_temp2` |

### `components/HelpV2/Commands.tsx`

- Source: `restored-src/src/components/HelpV2/Commands.tsx`
- Lines: 81
- Role: Inference: Ink/React UI surface for components/HelpV2.
- Public surface: line 17 `Commands`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | type | `Props` |
| 14 | 1 | object function property | `onCancel` |
| 17 | 0 | export function | `Commands` |
| 79 | 0 | function | `_temp` |

### `components/HelpV2/General.tsx`

- Source: `restored-src/src/components/HelpV2/General.tsx`
- Lines: 22
- Role: Inference: Ink/React UI surface for components/HelpV2.
- Public surface: line 5 `General`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | export function | `General` |

### `components/HelpV2/HelpV2.tsx`

- Source: `restored-src/src/components/HelpV2/HelpV2.tsx`
- Lines: 183
- Role: Inference: Ink/React UI surface for components/HelpV2.
- Public surface: line 20 `HelpV2`
- Internal dependencies: `relative` (9), `hooks` (1), `keybindings` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | type | `Props` |
| 20 | 0 | export function | `HelpV2` |

### `components/HighlightedCode.tsx`

- Source: `restored-src/src/components/HighlightedCode.tsx`
- Lines: 189
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 18 `HighlightedCode`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | type | `Props` |
| 17 | 0 | constant | `DEFAULT_WIDTH` |
| 18 | 0 | export constant | `HighlightedCode` |
| 137 | 0 | function | `CodeLine` |

### `components/HighlightedCode/Fallback.tsx`

- Source: `restored-src/src/components/HighlightedCode/Fallback.tsx`
- Lines: 192
- Role: Inference: Ink/React UI surface for components/HighlightedCode.
- Public surface: line 39 `HighlightedCodeFallback`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | type | `Props` |
| 19 | 0 | constant | `HL_CACHE_MAX` |
| 20 | 0 | constant | `hlCache` |
| 21 | 0 | function | `cachedHighlight` |
| 39 | 0 | export function | `HighlightedCodeFallback` |
| 124 | 0 | function | `Highlighted` |

### `components/HistorySearchDialog.tsx`

- Source: `restored-src/src/components/HistorySearchDialog.tsx`
- Lines: 117
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 27 `HistorySearchDialog`
- Internal dependencies: `relative` (10)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | type | `Props` |
| 15 | 1 | object function property | `onSelect` |
| 16 | 1 | object function property | `onCancel` |
| 18 | 0 | constant | `PREVIEW_ROWS` |
| 19 | 0 | constant | `AGE_WIDTH` |
| 20 | 0 | type | `Item` |
| 27 | 0 | export function | `HistorySearchDialog` |
| 38 | 1 | method/function body | `useEffect` |
| 40 | 2 | method/function body | `void` |
| 111 | 0 | function | `isSubsequence` |

### `components/hooks/HooksConfigMenu.tsx`

- Source: `restored-src/src/components/hooks/HooksConfigMenu.tsx`
- Lines: 577
- Role: Inference: Ink/React UI surface for components/hooks.
- Public surface: line 51 `HooksConfigMenu`
- Internal dependencies: `relative` (13), `entrypoints` (1), `state` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 31 | 0 | type | `Props` |
| 37 | 0 | type | `ModeState` |
| 51 | 0 | export function | `HooksConfigMenu` |
| 558 | 0 | function | `_temp6` |
| 561 | 0 | function | `_temp5` |
| 564 | 0 | function | `_temp4` |
| 567 | 0 | function | `_temp3` |
| 570 | 0 | function | `_temp2` |
| 573 | 0 | function | `_temp` |

### `components/hooks/PromptDialog.tsx`

- Source: `restored-src/src/components/hooks/PromptDialog.tsx`
- Lines: 89
- Role: Inference: Ink/React UI surface for components/hooks.
- Public surface: line 15 `PromptDialog`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | type | `Props` |
| 12 | 1 | object function property | `onRespond` |
| 13 | 1 | object function property | `onAbort` |
| 15 | 0 | export function | `PromptDialog` |
| 83 | 0 | function | `_temp` |

### `components/hooks/SelectEventMode.tsx`

- Source: `restored-src/src/components/hooks/SelectEventMode.tsx`
- Lines: 126
- Role: Inference: Ink/React UI surface for components/hooks.
- Public surface: line 27 `SelectEventMode`
- Internal dependencies: `relative` (4), `entrypoints` (1), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 19 | 0 | type | `Props` |
| 24 | 1 | object function property | `onSelectEvent` |
| 25 | 1 | object function property | `onCancel` |
| 27 | 0 | export function | `SelectEventMode` |

### `components/hooks/SelectHookMode.tsx`

- Source: `restored-src/src/components/hooks/SelectHookMode.tsx`
- Lines: 111
- Role: Inference: Ink/React UI surface for components/hooks.
- Public surface: line 24 `SelectHookMode`
- Internal dependencies: `relative` (4), `entrypoints` (1), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | type | `Props` |
| 21 | 1 | object function property | `onSelect` |
| 22 | 1 | object function property | `onCancel` |
| 24 | 0 | export function | `SelectHookMode` |
| 102 | 0 | function | `_temp2` |
| 109 | 0 | function | `_temp` |

### `components/hooks/SelectMatcherMode.tsx`

- Source: `restored-src/src/components/hooks/SelectMatcherMode.tsx`
- Lines: 143
- Role: Inference: Ink/React UI surface for components/hooks.
- Public surface: line 28 `SelectMatcherMode`
- Internal dependencies: `relative` (5), `entrypoints` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | type | `MatcherWithSource` |
| 20 | 0 | type | `Props` |
| 25 | 1 | object function property | `onSelect` |
| 26 | 1 | object function property | `onCancel` |
| 28 | 0 | export function | `SelectMatcherMode` |
| 129 | 0 | function | `_temp3` |
| 138 | 0 | function | `_temp2` |
| 141 | 0 | function | `_temp` |

### `components/hooks/ViewHookMode.tsx`

- Source: `restored-src/src/components/hooks/ViewHookMode.tsx`
- Lines: 198
- Role: Inference: Ink/React UI surface for components/hooks.
- Public surface: line 17 `ViewHookMode`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | type | `Props` |
| 15 | 1 | object function property | `onCancel` |
| 17 | 0 | export function | `ViewHookMode` |
| 167 | 0 | function | `_temp` |
| 170 | 0 | function | `getContentFieldLabel` |
| 187 | 0 | function | `getContentFieldValue` |

### `components/IdeAutoConnectDialog.tsx`

- Source: `restored-src/src/components/IdeAutoConnectDialog.tsx`
- Lines: 153
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 11 `IdeAutoConnectDialog`; line 73 `shouldShowAutoConnectDialog`; line 80 `IdeDisableAutoConnectDialog`; line 150 `shouldShowDisableAutoConnectDialog`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | type | `IdeAutoConnectDialogProps` |
| 9 | 1 | object function property | `onComplete` |
| 11 | 0 | export function | `IdeAutoConnectDialog` |
| 73 | 0 | export function | `shouldShowAutoConnectDialog` |
| 77 | 0 | type | `IdeDisableAutoConnectDialogProps` |
| 78 | 1 | object function property | `onComplete` |
| 80 | 0 | export function | `IdeDisableAutoConnectDialog` |
| 144 | 0 | function | `_temp` |
| 150 | 0 | export function | `shouldShowDisableAutoConnectDialog` |

### `components/IdeOnboardingDialog.tsx`

- Source: `restored-src/src/components/IdeOnboardingDialog.tsx`
- Lines: 166
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 14 `IdeOnboardingDialog`; line 149 `hasIdeOnboardingDialogBeenShown`
- Internal dependencies: `relative` (6), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | interface | `Props` |
| 11 | 1 | object function property | `onDone` |
| 14 | 0 | export function | `IdeOnboardingDialog` |
| 149 | 0 | export function | `hasIdeOnboardingDialogBeenShown` |
| 154 | 0 | function | `markDialogAsShown` |

### `components/IdeStatusIndicator.tsx`

- Source: `restored-src/src/components/IdeStatusIndicator.tsx`
- Lines: 57
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 12 `IdeStatusIndicator`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | type | `IdeStatusIndicatorProps` |
| 12 | 0 | export function | `IdeStatusIndicator` |

### `components/IdleReturnDialog.tsx`

- Source: `restored-src/src/components/IdleReturnDialog.tsx`
- Lines: 117
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 13 `IdleReturnDialog`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | type | `IdleReturnAction` |
| 8 | 0 | type | `Props` |
| 11 | 1 | object function property | `onDone` |
| 13 | 0 | export function | `IdleReturnDialog` |
| 104 | 0 | function | `formatIdleDuration` |

### `components/InterruptedByUser.tsx`

- Source: `restored-src/src/components/InterruptedByUser.tsx`
- Lines: 14
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 4 `InterruptedByUser`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export function | `InterruptedByUser` |

### `components/InvalidConfigDialog.tsx`

- Source: `restored-src/src/components/InvalidConfigDialog.tsx`
- Lines: 155
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 121 `showInvalidConfigDialog`
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | interface | `InvalidConfigHandlerProps` |
| 15 | 0 | interface | `InvalidConfigDialogProps` |
| 18 | 1 | object function property | `onExit` |
| 19 | 1 | object function property | `onReset` |
| 25 | 0 | function | `InvalidConfigDialog` |
| 120 | 0 | constant | `SAFE_ERROR_THEME_NAME` |
| 121 | 0 | export async function | `showInvalidConfigDialog` |
| 125 | 1 | type | `SafeRenderOptions` |

### `components/InvalidSettingsDialog.tsx`

- Source: `restored-src/src/components/InvalidSettingsDialog.tsx`
- Lines: 88
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 18 `InvalidSettingsDialog`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | type | `Props` |
| 10 | 1 | object function property | `onContinue` |
| 11 | 1 | object function property | `onExit` |
| 18 | 0 | export function | `InvalidSettingsDialog` |

### `components/KeybindingWarnings.tsx`

- Source: `restored-src/src/components/KeybindingWarnings.tsx`
- Lines: 54
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 13 `KeybindingWarnings`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | export function | `KeybindingWarnings` |
| 43 | 0 | function | `_temp4` |
| 46 | 0 | function | `_temp3` |
| 49 | 0 | function | `_temp2` |
| 52 | 0 | function | `_temp` |

### `components/LanguagePicker.tsx`

- Source: `restored-src/src/components/LanguagePicker.tsx`
- Lines: 85
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 12 `LanguagePicker`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | type | `Props` |
| 9 | 1 | object function property | `onComplete` |
| 10 | 1 | object function property | `onCancel` |
| 12 | 0 | export function | `LanguagePicker` |

### `components/LogoV2/AnimatedAsterisk.tsx`

- Source: `restored-src/src/components/LogoV2/AnimatedAsterisk.tsx`
- Lines: 49
- Role: Inference: Ink/React UI surface for components/LogoV2.
- Public surface: line 15 `AnimatedAsterisk`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | constant | `SWEEP_DURATION_MS` |
| 8 | 0 | constant | `SWEEP_COUNT` |
| 9 | 0 | constant | `TOTAL_ANIMATION_MS` |
| 10 | 0 | constant | `SETTLED_GREY` |
| 15 | 0 | export function | `AnimatedAsterisk` |
| 31 | 1 | method/function body | `useEffect` |

### `components/LogoV2/AnimatedClawd.tsx`

- Source: `restored-src/src/components/LogoV2/AnimatedClawd.tsx`
- Lines: 123
- Role: Inference: Ink/React UI surface for components/LogoV2.
- Public surface: line 57 `AnimatedClawd`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | type | `Frame` |
| 13 | 0 | function | `hold` |
| 28 | 0 | constant | `JUMP_WAVE` |
| 39 | 0 | constant | `LOOK_AROUND` |
| 40 | 0 | constant | `CLICK_ANIMATIONS` |
| 41 | 0 | constant | `IDLE` |
| 45 | 0 | constant | `FRAME_MS` |
| 46 | 0 | function constant | `incrementFrame` |
| 47 | 0 | constant | `CLAWD_HEIGHT` |
| 57 | 0 | export function | `AnimatedClawd` |
| 92 | 0 | function | `useClawdAnimation` |
| 95 | 1 | object function property | `onClick` |

### `components/LogoV2/ChannelsNotice.tsx`

- Source: `restored-src/src/components/LogoV2/ChannelsNotice.tsx`
- Lines: 265
- Role: Inference: Ink/React UI surface for components/LogoV2.
- Public surface: line 18 `ChannelsNotice`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | export function | `ChannelsNotice` |
| 164 | 0 | function | `_temp4` |
| 167 | 0 | function | `_temp3` |
| 170 | 0 | function | `_temp2` |
| 173 | 0 | function | `_temp` |
| 199 | 0 | function | `formatEntry` |
| 202 | 0 | type | `Unmatched` |
| 206 | 0 | function | `findUnmatched` |

### `components/LogoV2/Clawd.tsx`

- Source: `restored-src/src/components/LogoV2/Clawd.tsx`
- Lines: 239
- Role: Inference: Ink/React UI surface for components/LogoV2.
- Public surface: line 5 `ClawdPose`; line 73 `Clawd`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | export type | `ClawdPose` |
| 9 | 0 | type | `Props` |
| 22 | 0 | type | `Segments` |
| 34 | 0 | constant | `POSES` |
| 67 | 0 | constant | `APPLE_EYES` |
| 73 | 0 | export function | `Clawd` |
| 183 | 0 | function | `AppleTerminalClawd` |

### `components/LogoV2/CondensedLogo.tsx`

- Source: `restored-src/src/components/LogoV2/CondensedLogo.tsx`
- Lines: 160
- Role: Inference: Ink/React UI surface for components/LogoV2.
- Public surface: line 19 `CondensedLogo`
- Internal dependencies: `relative` (15)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 19 | 0 | export function | `CondensedLogo` |
| 155 | 0 | function | `_temp2` |
| 158 | 0 | function | `_temp` |

### `components/LogoV2/EmergencyTip.tsx`

- Source: `restored-src/src/components/LogoV2/EmergencyTip.tsx`
- Lines: 57
- Role: Inference: Ink/React UI surface for components/LogoV2.
- Public surface: line 7 `EmergencyTip`
- Internal dependencies: `ink.js` (1), `services` (1), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | constant | `CONFIG_NAME` |
| 7 | 0 | export function | `EmergencyTip` |
| 16 | 1 | method/function body | `useEffect` |
| 42 | 0 | type | `TipOfFeed` |
| 46 | 0 | constant | `DEFAULT_TIP` |
| 55 | 0 | function | `getTipOfFeed` |

### `components/LogoV2/Feed.tsx`

- Source: `restored-src/src/components/LogoV2/Feed.tsx`
- Lines: 111
- Role: Inference: Ink/React UI surface for components/LogoV2.
- Public surface: line 6 `FeedLine`; line 10 `FeedConfig`; line 24 `calculateFeedWidth`; line 51 `Feed`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | export type | `FeedLine` |
| 10 | 0 | export type | `FeedConfig` |
| 20 | 0 | type | `FeedProps` |
| 24 | 0 | export function | `calculateFeedWidth` |
| 51 | 0 | export function | `Feed` |
| 109 | 0 | function | `_temp` |

### `components/LogoV2/FeedColumn.tsx`

- Source: `restored-src/src/components/LogoV2/FeedColumn.tsx`
- Lines: 58
- Role: Inference: Ink/React UI surface for components/LogoV2.
- Public surface: line 11 `FeedColumn`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | type | `FeedColumnProps` |
| 11 | 0 | export function | `FeedColumn` |
| 56 | 0 | function | `_temp` |

### `components/LogoV2/feedConfigs.tsx`

- Source: `restored-src/src/components/LogoV2/feedConfigs.tsx`
- Lines: 91
- Role: Inference: Ink/React UI surface for components/LogoV2.
- Public surface: line 11 `createRecentActivityFeed`; line 27 `createWhatsNewFeed`; line 50 `createProjectOnboardingFeed`; line 74 `createGuestPassesFeed`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | export function | `createRecentActivityFeed` |
| 27 | 0 | export function | `createWhatsNewFeed` |
| 50 | 0 | export function | `createProjectOnboardingFeed` |
| 74 | 0 | export function | `createGuestPassesFeed` |

### `components/LogoV2/GuestPassesUpsell.tsx`

- Source: `restored-src/src/components/LogoV2/GuestPassesUpsell.tsx`
- Lines: 69
- Role: Inference: Ink/React UI surface for components/LogoV2.
- Public surface: line 36 `useShowGuestPassesUpsell`; line 43 `incrementGuestPassesSeenCount`; line 58 `GuestPassesUpsell`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | function | `resetIfPassesRefreshed` |
| 22 | 0 | function | `shouldShowGuestPassesUpsell` |
| 36 | 0 | export function | `useShowGuestPassesUpsell` |
| 40 | 0 | function | `_temp` |
| 43 | 0 | export function | `incrementGuestPassesSeenCount` |
| 58 | 0 | export function | `GuestPassesUpsell` |

### `components/LogoV2/LogoV2.tsx`

- Source: `restored-src/src/components/LogoV2/LogoV2.tsx`
- Lines: 542
- Role: Inference: Ink/React UI surface for components/LogoV2.
- Public surface: line 47 `LogoV2`
- Internal dependencies: `relative` (24), `utils` (7), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 36 | 0 | constant | `ChannelsNoticeModule` |
| 46 | 0 | constant | `LEFT_PANEL_MAX_WIDTH` |
| 47 | 0 | export function | `LogoV2` |
| 528 | 0 | function | `_temp3` |
| 537 | 0 | function | `_temp2` |
| 540 | 0 | function | `_temp` |

### `components/LogoV2/Opus1mMergeNotice.tsx`

- Source: `restored-src/src/components/LogoV2/Opus1mMergeNotice.tsx`
- Lines: 54
- Role: Inference: Ink/React UI surface for components/LogoV2.
- Public surface: line 10 `shouldShowOpus1mMergeNotice`; line 13 `Opus1mMergeNotice`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | constant | `MAX_SHOW_COUNT` |
| 10 | 0 | export function | `shouldShowOpus1mMergeNotice` |
| 13 | 0 | export function | `Opus1mMergeNotice` |
| 23 | 3 | function constant | `newCount` |

### `components/LogoV2/OverageCreditUpsell.tsx`

- Source: `restored-src/src/components/LogoV2/OverageCreditUpsell.tsx`
- Lines: 165
- Role: Inference: Ink/React UI surface for components/LogoV2.
- Public surface: line 27 `isEligibleForOverageCreditGrant`; line 32 `shouldShowOverageCreditUpsell`; line 44 `maybeRefreshOverageCreditCache`; line 48 `useShowOverageCreditUpsell`; line 56 `incrementOverageCreditUpsellSeenCount`; line 85 `OverageCreditUpsell`; line 153 `createOverageCreditFeed`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | constant | `MAX_IMPRESSIONS` |
| 27 | 0 | export function | `isEligibleForOverageCreditGrant` |
| 32 | 0 | export function | `shouldShowOverageCreditUpsell` |
| 44 | 0 | export function | `maybeRefreshOverageCreditCache` |
| 48 | 0 | export function | `useShowOverageCreditUpsell` |
| 52 | 0 | function | `_temp` |
| 56 | 0 | export function | `incrementOverageCreditUpsellSeenCount` |
| 71 | 0 | function | `getUsageText` |
| 77 | 0 | constant | `FEED_SUBTITLE` |
| 81 | 0 | type | `Props` |
| 85 | 0 | export function | `OverageCreditUpsell` |
| 153 | 0 | export function | `createOverageCreditFeed` |

### `components/LogoV2/VoiceModeNotice.tsx`

- Source: `restored-src/src/components/LogoV2/VoiceModeNotice.tsx`
- Lines: 67
- Role: Inference: Ink/React UI surface for components/LogoV2.
- Public surface: line 12 `VoiceModeNotice`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | constant | `MAX_SHOW_COUNT` |
| 12 | 0 | export function | `VoiceModeNotice` |
| 23 | 0 | function | `VoiceModeNoticeInner` |
| 33 | 3 | function constant | `newCount` |
| 65 | 0 | function | `_temp` |

### `components/LogoV2/WelcomeV2.tsx`

- Source: `restored-src/src/components/LogoV2/WelcomeV2.tsx`
- Lines: 432
- Role: Inference: Ink/React UI surface for components/LogoV2.
- Public surface: line 6 `WelcomeV2`
- Internal dependencies: `ink.js` (1), `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | constant | `WELCOME_V2_WIDTH` |
| 6 | 0 | export function | `WelcomeV2` |
| 199 | 0 | type | `AppleTerminalWelcomeV2Props` |
| 203 | 0 | function | `AppleTerminalWelcomeV2` |

### `components/LogSelector.tsx`

- Source: `restored-src/src/components/LogSelector.tsx`
- Lines: 1574
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 45 `LogSelectorProps`; line 143 `LogSelector`
- Internal dependencies: `relative` (27)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 33 | 0 | type | `AgenticSearchState` |
| 45 | 0 | export type | `LogSelectorProps` |
| 58 | 0 | type | `LogTreeNode` |
| 62 | 0 | function | `normalizeAndTruncateToWidth` |
| 68 | 0 | constant | `PARENT_PREFIX_WIDTH` |
| 69 | 0 | constant | `CHILD_PREFIX_WIDTH` |
| 72 | 0 | constant | `DEEP_SEARCH_MAX_MESSAGES` |
| 73 | 0 | constant | `DEEP_SEARCH_CROP_SIZE` |
| 74 | 0 | constant | `DEEP_SEARCH_MAX_TEXT_LENGTH` |
| 75 | 0 | constant | `FUSE_THRESHOLD` |
| 79 | 0 | type | `Snippet` |
| 143 | 0 | export function | `LogSelector` |

### `components/LspRecommendation/LspRecommendationMenu.tsx`

- Source: `restored-src/src/components/LspRecommendation/LspRecommendationMenu.tsx`
- Lines: 87
- Role: Inference: Ink/React UI surface for components/LspRecommendation.
- Public surface: line 12 `LspRecommendationMenu`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | type | `Props` |
| 9 | 1 | object function property | `onResponse` |
| 11 | 0 | constant | `AUTO_DISMISS_MS` |
| 12 | 0 | export function | `LspRecommendationMenu` |
| 27 | 1 | function | `onSelect` |

### `components/ManagedSettingsSecurityDialog/ManagedSettingsSecurityDialog.tsx`

- Source: `restored-src/src/components/ManagedSettingsSecurityDialog/ManagedSettingsSecurityDialog.tsx`
- Lines: 148
- Role: Inference: Ink/React UI surface for components/ManagedSettingsSecurityDialog.
- Public surface: line 15 `ManagedSettingsSecurityDialog`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | type | `Props` |
| 12 | 1 | object function property | `onAccept` |
| 13 | 1 | object function property | `onReject` |
| 15 | 0 | export function | `ManagedSettingsSecurityDialog` |
| 146 | 0 | function | `_temp` |

### `components/ManagedSettingsSecurityDialog/utils.ts`

- Source: `restored-src/src/components/ManagedSettingsSecurityDialog/utils.ts`
- Lines: 144
- Role: Inference: React component or UI helper for components/ManagedSettingsSecurityDialog.
- Public surface: line 10 `DangerousSettings`; line 24 `extractDangerousSettings`; line 75 `hasDangerousSettings`; line 87 `hasDangerousSettingsChanged`; line 123 `formatDangerousSettingsList`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | type | `DangerousShellSetting` |
| 10 | 0 | export type | `DangerousSettings` |
| 24 | 0 | export function | `extractDangerousSettings` |
| 75 | 0 | export function | `hasDangerousSettings` |
| 87 | 0 | export function | `hasDangerousSettingsChanged` |
| 123 | 0 | export function | `formatDangerousSettingsList` |

### `components/Markdown.tsx`

- Source: `restored-src/src/components/Markdown.tsx`
- Lines: 235
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 78 `Markdown`; line 186 `StreamingMarkdown`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | type | `Props` |
| 22 | 0 | constant | `TOKEN_CACHE_MAX` |
| 23 | 0 | constant | `tokenCache` |
| 31 | 0 | constant | `MD_SYNTAX_RE` |
| 32 | 0 | function | `hasMarkdownSyntax` |
| 37 | 0 | function | `cachedLexer` |
| 78 | 0 | export function | `Markdown` |
| 102 | 0 | function | `MarkdownWithHighlight` |
| 123 | 0 | function | `MarkdownBody` |
| 137 | 2 | function constant | `flushNonTableContent` |
| 172 | 0 | type | `StreamingProps` |
| 186 | 0 | export function | `StreamingMarkdown` |

### `components/MarkdownTable.tsx`

- Source: `restored-src/src/components/MarkdownTable.tsx`
- Lines: 321
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 72 `MarkdownTable`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | constant | `SAFETY_MARGIN` |
| 18 | 0 | constant | `MIN_COLUMN_WIDTH` |
| 25 | 0 | constant | `MAX_ROW_LINES` |
| 28 | 0 | constant | `ANSI_BOLD_START` |
| 29 | 0 | constant | `ANSI_BOLD_END` |
| 30 | 0 | type | `Props` |
| 44 | 0 | function | `wrapText` |
| 72 | 0 | export function | `MarkdownTable` |
| 84 | 1 | function | `formatCell` |
| 89 | 1 | function | `getPlainText` |
| 94 | 1 | function | `getMinWidth` |
| 102 | 1 | function | `getIdealWidth` |

### `components/mcp/CapabilitiesSection.tsx`

- Source: `restored-src/src/components/mcp/CapabilitiesSection.tsx`
- Lines: 60
- Role: Inference: Ink/React UI surface for components/mcp.
- Public surface: line 10 `CapabilitiesSection`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | type | `Props` |
| 10 | 0 | export function | `CapabilitiesSection` |

### `components/mcp/ElicitationDialog.tsx`

- Source: `restored-src/src/components/mcp/ElicitationDialog.tsx`
- Lines: 1168
- Role: Inference: Ink/React UI surface for components/mcp.
- Public surface: line 112 `ElicitationDialog`
- Internal dependencies: `relative` (14)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 20 | 0 | type | `Props` |
| 22 | 1 | object function property | `onResponse` |
| 26 | 0 | function constant | `isTextField` |
| 27 | 0 | constant | `RESOLVING_SPINNER_CHARS` |
| 28 | 0 | function constant | `advanceSpinnerFrame` |
| 31 | 0 | function | `resetTypeahead` |
| 49 | 0 | function | `ResolvingSpinner` |
| 80 | 0 | function | `formatDateDisplay` |
| 112 | 0 | export function | `ElicitationDialog` |
| 143 | 0 | function | `ElicitationFormDialog` |
| 186 | 1 | method/function body | `useEffect` |
| 984 | 0 | function | `ElicitationURLDialog` |

### `components/mcp/index.ts`

- Source: `restored-src/src/components/mcp/index.ts`
- Lines: 9
- Role: Inference: React component or UI helper for components/mcp.
- Public surface: line 1 `MCPAgentServerMenu`; line 2 `MCPListPanel`; line 3 `MCPReconnect`; line 4 `MCPRemoteServerMenu`; line 5 `MCPSettings`; line 6 `MCPStdioServerMenu`; line 7 `MCPToolDetailView`; line 8 `MCPToolListView`; line 9 `AgentMcpServerInfo`; line 9 `MCPViewState`; line 9 `ServerInfo`
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | re-export | `MCPAgentServerMenu` |
| 2 | 0 | re-export | `MCPListPanel` |
| 3 | 0 | re-export | `MCPReconnect` |
| 4 | 0 | re-export | `MCPRemoteServerMenu` |
| 5 | 0 | re-export | `MCPSettings` |
| 6 | 0 | re-export | `MCPStdioServerMenu` |
| 7 | 0 | re-export | `MCPToolDetailView` |
| 8 | 0 | re-export | `MCPToolListView` |
| 9 | 0 | type re-export | `AgentMcpServerInfo` |

### `components/mcp/MCPAgentServerMenu.tsx`

- Source: `restored-src/src/components/mcp/MCPAgentServerMenu.tsx`
- Lines: 182
- Role: Inference: Ink/React UI surface for components/mcp.
- Public surface: line 28 `MCPAgentServerMenu`
- Internal dependencies: `relative` (12)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | type | `Props` |
| 17 | 1 | object function property | `onCancel` |
| 28 | 0 | export function | `MCPAgentServerMenu` |

### `components/mcp/MCPListPanel.tsx`

- Source: `restored-src/src/components/mcp/MCPListPanel.tsx`
- Lines: 503
- Role: Inference: Ink/React UI surface for components/mcp.
- Public surface: line 92 `MCPListPanel`
- Internal dependencies: `relative` (13)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 17 | 0 | type | `Props` |
| 27 | 0 | type | `SelectableItem` |
| 37 | 0 | constant | `SCOPE_ORDER` |
| 40 | 0 | function | `getScopeHeading` |
| 77 | 0 | function | `groupServersByScope` |
| 92 | 0 | export function | `MCPListPanel` |
| 486 | 0 | function | `_temp6` |
| 489 | 0 | function | `_temp5` |
| 492 | 0 | function | `_temp4` |
| 495 | 0 | function | `_temp3` |
| 498 | 0 | function | `_temp2` |
| 501 | 0 | function | `_temp` |

### `components/mcp/McpParsingWarnings.tsx`

- Source: `restored-src/src/components/mcp/McpParsingWarnings.tsx`
- Lines: 212
- Role: Inference: Ink/React UI surface for components/mcp.
- Public surface: line 122 `McpParsingWarnings`
- Internal dependencies: `services` (3), `relative` (1), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | function | `McpConfigErrorSection` |
| 114 | 0 | function | `_temp2` |
| 118 | 0 | function | `_temp` |
| 122 | 0 | export function | `McpParsingWarnings` |
| 191 | 0 | function | `_temp5` |
| 198 | 0 | function | `_temp4` |
| 204 | 0 | function | `_temp3` |
| 210 | 0 | function | `filterErrors` |

### `components/mcp/MCPReconnect.tsx`

- Source: `restored-src/src/components/mcp/MCPReconnect.tsx`
- Lines: 166
- Role: Inference: Ink/React UI surface for components/mcp.
- Public surface: line 15 `MCPReconnect`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | type | `Props` |
| 15 | 0 | export function | `MCPReconnect` |
| 30 | 3 | async function constant | `attemptReconnect` |

### `components/mcp/MCPRemoteServerMenu.tsx`

- Source: `restored-src/src/components/mcp/MCPRemoteServerMenu.tsx`
- Lines: 648
- Role: Inference: Ink/React UI surface for components/mcp.
- Public surface: line 41 `MCPRemoteServerMenu`
- Internal dependencies: `relative` (26), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 31 | 0 | type | `Props` |
| 34 | 1 | object function property | `onViewTools` |
| 35 | 1 | object function property | `onCancel` |
| 41 | 0 | export function | `MCPRemoteServerMenu` |
| 79 | 1 | method/function body | `useEffect` |
| 150 | 1 | method/function body | `useKeybinding` |
| 161 | 1 | method/function body | `useKeybinding` |
| 170 | 1 | method/function body | `useKeybinding` |
| 180 | 1 | method/function body | `useInput` |
| 272 | 5 | object function property | `onWaitingForCallback` |
| 303 | 1 | async function constant | `handleClearAuth` |

### `components/mcp/MCPSettings.tsx`

- Source: `restored-src/src/components/mcp/MCPSettings.tsx`
- Lines: 397
- Role: Inference: React component or UI helper for components/mcp.
- Public surface: line 21 `MCPSettings`
- Internal dependencies: `relative` (13)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | type | `Props` |
| 21 | 0 | export function | `MCPSettings` |
| 70 | 3 | async function constant | `prepareServers` |
| 386 | 0 | function | `_temp4` |
| 389 | 0 | function | `_temp3` |
| 392 | 0 | function | `_temp2` |
| 395 | 0 | function | `_temp` |

### `components/mcp/MCPStdioServerMenu.tsx`

- Source: `restored-src/src/components/mcp/MCPStdioServerMenu.tsx`
- Lines: 176
- Role: Inference: Ink/React UI surface for components/mcp.
- Public surface: line 30 `MCPStdioServerMenu`
- Internal dependencies: `relative` (17)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 20 | 0 | type | `Props` |
| 23 | 1 | object function property | `onViewTools` |
| 24 | 1 | object function property | `onCancel` |
| 30 | 0 | export function | `MCPStdioServerMenu` |

### `components/mcp/MCPToolDetailView.tsx`

- Source: `restored-src/src/components/mcp/MCPToolDetailView.tsx`
- Lines: 211
- Role: Inference: Ink/React UI surface for components/mcp.
- Public surface: line 14 `MCPToolDetailView`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | type | `Props` |
| 12 | 1 | object function property | `onBack` |
| 14 | 0 | export function | `MCPToolDetailView` |
| 68 | 3 | async function constant | `loadDescription` |
| 209 | 0 | function | `_temp` |

### `components/mcp/MCPToolListView.tsx`

- Source: `restored-src/src/components/mcp/MCPToolListView.tsx`
- Lines: 140
- Role: Inference: Ink/React UI surface for components/mcp.
- Public surface: line 20 `MCPToolListView`
- Internal dependencies: `relative` (12)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | type | `Props` |
| 17 | 1 | object function property | `onSelectTool` |
| 18 | 1 | object function property | `onBack` |
| 20 | 0 | export function | `MCPToolListView` |
| 135 | 0 | function | `_temp2` |
| 138 | 0 | function | `_temp` |

### `components/mcp/utils/reconnectHelpers.tsx`

- Source: `restored-src/src/components/mcp/utils/reconnectHelpers.tsx`
- Lines: 48
- Role: Inference: React component or UI helper for components/mcp/utils.
- Public surface: line 4 `ReconnectResult`; line 12 `handleReconnectResult`; line 45 `handleReconnectError`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export interface | `ReconnectResult` |
| 12 | 0 | export function | `handleReconnectResult` |
| 45 | 0 | export function | `handleReconnectError` |

### `components/MCPServerApprovalDialog.tsx`

- Source: `restored-src/src/components/MCPServerApprovalDialog.tsx`
- Lines: 114
- Role: Inference: React component or UI helper for components.
- Public surface: line 12 `MCPServerApprovalDialog`
- Internal dependencies: `relative` (4), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | type | `Props` |
| 10 | 1 | interface/type method signature | `onDone` |
| 12 | 0 | export function | `MCPServerApprovalDialog` |

### `components/MCPServerDesktopImportDialog.tsx`

- Source: `restored-src/src/components/MCPServerDesktopImportDialog.tsx`
- Lines: 202
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 19 `MCPServerDesktopImportDialog`
- Internal dependencies: `relative` (9), `utils` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | type | `Props` |
| 17 | 1 | interface/type method signature | `onDone` |
| 19 | 0 | export function | `MCPServerDesktopImportDialog` |
| 72 | 1 | async function constant | `onSubmit` |

### `components/MCPServerDialogCopy.tsx`

- Source: `restored-src/src/components/MCPServerDialogCopy.tsx`
- Lines: 14
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 4 `MCPServerDialogCopy`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export function | `MCPServerDialogCopy` |

### `components/MCPServerMultiselectDialog.tsx`

- Source: `restored-src/src/components/MCPServerMultiselectDialog.tsx`
- Lines: 132
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 17 `MCPServerMultiselectDialog`
- Internal dependencies: `relative` (8), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | type | `Props` |
| 15 | 1 | interface/type method signature | `onDone` |
| 17 | 0 | export function | `MCPServerMultiselectDialog` |
| 127 | 0 | function | `_temp` |

### `components/memory/MemoryFileSelector.tsx`

- Source: `restored-src/src/components/memory/MemoryFileSelector.tsx`
- Lines: 437
- Role: Inference: Ink/React UI surface for components/memory.
- Public surface: line 44 `MemoryFileSelector`
- Internal dependencies: `relative` (20)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 29 | 0 | constant | `teamMemPaths` |
| 32 | 0 | interface | `ExtendedMemoryFileInfo` |
| 39 | 0 | constant | `OPEN_FOLDER_PREFIX` |
| 40 | 0 | type | `Props` |
| 44 | 0 | export function | `MemoryFileSelector` |
| 413 | 0 | function | `_temp8` |
| 414 | 0 | function | `_temp7` |
| 417 | 0 | function | `_temp6` |
| 420 | 0 | function | `_temp5` |
| 423 | 0 | function | `_temp4` |
| 426 | 0 | function | `_temp3` |
| 429 | 0 | function | `_temp2` |

### `components/memory/MemoryUpdateNotification.tsx`

- Source: `restored-src/src/components/memory/MemoryUpdateNotification.tsx`
- Lines: 44
- Role: Inference: Ink/React UI surface for components/memory.
- Public surface: line 7 `getRelativeMemoryPath`; line 21 `MemoryUpdateNotification`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | export function | `getRelativeMemoryPath` |
| 21 | 0 | export function | `MemoryUpdateNotification` |

### `components/MemoryUsageIndicator.tsx`

- Source: `restored-src/src/components/MemoryUsageIndicator.tsx`
- Lines: 36
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 5 `MemoryUsageIndicator`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | export function | `MemoryUsageIndicator` |

### `components/Message.tsx`

- Source: `restored-src/src/components/Message.tsx`
- Lines: 626
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 32 `Props`; line 591 `hasThinkingContent`; line 604 `areMessagePropsEqual`; line 626 `Message`
- Internal dependencies: `relative` (29)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 32 | 0 | export type | `Props` |
| 58 | 0 | function | `MessageImpl` |
| 356 | 0 | function | `UserMessage` |
| 433 | 0 | function | `AssistantMessageBlock` |
| 591 | 0 | export function | `hasThinkingContent` |
| 604 | 0 | export function | `areMessagePropsEqual` |
| 626 | 0 | export constant | `Message` |

### `components/messageActions.tsx`

- Source: `restored-src/src/components/messageActions.tsx`
- Lines: 449
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 11 `NavigableType`; line 12 `NavigableOf`; line 15 `NavigableMessage`; line 18 `isNavigableMessage`; line 122 `toolCallOf`; line 142 `MessageActionCaps`; line 158 `MESSAGE_ACTIONS`; line 192 `MessageActionsState`; line 198 `MessageActionsNav`; line 208 `MessageActionsSelectedContext`; line 209 `InVirtualListContext`; line 212 `useSelectedMessageBg`; plus 5 more
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | export type | `NavigableType` |
| 12 | 0 | export type | `NavigableOf` |
| 15 | 0 | export type | `NavigableMessage` |
| 18 | 0 | export function | `isNavigableMessage` |
| 122 | 0 | export function | `toolCallOf` |
| 142 | 0 | export type | `MessageActionCaps` |
| 158 | 0 | export constant | `MESSAGE_ACTIONS` |
| 192 | 0 | export type | `MessageActionsState` |
| 198 | 0 | export type | `MessageActionsNav` |
| 208 | 0 | export constant | `MessageActionsSelectedContext` |
| 209 | 0 | export constant | `InVirtualListContext` |
| 212 | 0 | export function | `useSelectedMessageBg` |

### `components/MessageModel.tsx`

- Source: `restored-src/src/components/MessageModel.tsx`
- Lines: 42
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 10 `MessageModel`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | type | `Props` |
| 10 | 0 | export function | `MessageModel` |
| 40 | 0 | function | `_temp` |

### `components/MessageResponse.tsx`

- Source: `restored-src/src/components/MessageResponse.tsx`
- Lines: 77
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 10 `MessageResponse`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | type | `Props` |
| 10 | 0 | export function | `MessageResponse` |
| 62 | 0 | constant | `MessageResponseContext` |
| 63 | 0 | function | `MessageResponseProvider` |

### `components/MessageRow.tsx`

- Source: `restored-src/src/components/MessageRow.tsx`
- Lines: 382
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 15 `Props`; line 50 `hasContentAfterIndex`; line 296 `isMessageStreaming`; line 315 `allToolsResolved`; line 342 `areMessageRowPropsEqual`; line 382 `MessageRow`
- Internal dependencies: `relative` (12)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | export type | `Props` |
| 50 | 0 | export function | `hasContentAfterIndex` |
| 93 | 0 | function | `MessageRowImpl` |
| 293 | 0 | function | `_temp` |
| 296 | 0 | export function | `isMessageStreaming` |
| 315 | 0 | export function | `allToolsResolved` |
| 342 | 0 | export function | `areMessageRowPropsEqual` |
| 382 | 0 | export constant | `MessageRow` |

### `components/Messages.tsx`

- Source: `restored-src/src/components/Messages.tsx`
- Lines: 833
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 93 `filterForBriefTool`; line 169 `dropTextInBriefTurns`; line 309 `SliceAnchor`; line 315 `computeSliceStart`; line 741 `Messages`; line 779 `shouldRenderStatically`
- Internal dependencies: `relative` (41), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 55 | 0 | constant | `LogoHeader` |
| 80 | 0 | constant | `proactiveModule` |
| 81 | 0 | constant | `BRIEF_TOOL_NAME` |
| 82 | 0 | constant | `SEND_USER_FILE_TOOL_NAME` |
| 93 | 0 | export function | `filterForBriefTool` |
| 169 | 0 | export function | `dropTextInBriefTurns` |
| 207 | 0 | type | `Props` |
| 276 | 0 | constant | `MAX_MESSAGES_TO_SHOW_IN_TRANSCRIPT_MODE` |
| 309 | 0 | export type | `SliceAnchor` |
| 315 | 0 | export function | `computeSliceStart` |
| 741 | 0 | export constant | `Messages` |
| 779 | 0 | export function | `shouldRenderStatically` |

### `components/messages/AdvisorMessage.tsx`

- Source: `restored-src/src/components/messages/AdvisorMessage.tsx`
- Lines: 157
- Role: Inference: Ink/React UI surface for components/messages.
- Public surface: line 20 `AdvisorMessage`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | type | `Props` |
| 20 | 0 | export function | `AdvisorMessage` |

### `components/messages/AssistantRedactedThinkingMessage.tsx`

- Source: `restored-src/src/components/messages/AssistantRedactedThinkingMessage.tsx`
- Lines: 30
- Role: Inference: Ink/React UI surface for components/messages.
- Public surface: line 7 `AssistantRedactedThinkingMessage`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | type | `Props` |
| 7 | 0 | export function | `AssistantRedactedThinkingMessage` |

### `components/messages/AssistantTextMessage.tsx`

- Source: `restored-src/src/components/messages/AssistantTextMessage.tsx`
- Lines: 269
- Role: Inference: Ink/React UI surface for components/messages.
- Public surface: line 47 `AssistantTextMessage`
- Internal dependencies: `relative` (13), `services` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 19 | 0 | constant | `MAX_API_ERROR_CHARS` |
| 20 | 0 | type | `Props` |
| 28 | 0 | function | `InvalidApiKeyMessage` |
| 47 | 0 | export function | `AssistantTextMessage` |

### `components/messages/AssistantThinkingMessage.tsx`

- Source: `restored-src/src/components/messages/AssistantThinkingMessage.tsx`
- Lines: 85
- Role: Inference: Ink/React UI surface for components/messages.
- Public surface: line 19 `AssistantThinkingMessage`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | type | `Props` |
| 19 | 0 | export function | `AssistantThinkingMessage` |

### `components/messages/AssistantToolUseMessage.tsx`

- Source: `restored-src/src/components/messages/AssistantToolUseMessage.tsx`
- Lines: 367
- Role: Inference: Ink/React UI surface for components/messages.
- Public surface: line 35 `AssistantToolUseMessage`
- Internal dependencies: `relative` (15), `hooks` (1), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 21 | 0 | type | `Props` |
| 35 | 0 | export function | `AssistantToolUseMessage` |
| 295 | 0 | function | `_temp3` |
| 298 | 0 | function | `_temp2` |
| 301 | 0 | function | `_temp` |
| 304 | 0 | function | `renderToolUseMessage` |
| 328 | 0 | function | `renderToolUseProgressMessage` |
| 360 | 0 | function | `renderToolUseQueuedMessage` |

### `components/messages/AttachmentMessage.tsx`

- Source: `restored-src/src/components/messages/AttachmentMessage.tsx`
- Lines: 535
- Role: Inference: Ink/React UI surface for components/messages.
- Public surface: line 36 `AttachmentMessage`
- Internal dependencies: `relative` (19), `utils` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 30 | 0 | type | `Props` |
| 36 | 0 | export function | `AttachmentMessage` |
| 46 | 1 | interface/type method signature | `useMemo` |
| 358 | 0 | type | `TaskStatusAttachment` |
| 361 | 0 | function | `TaskStatusMessage` |
| 390 | 0 | function | `GenericTaskStatus` |
| 432 | 0 | function | `TeammateTaskStatus` |
| 506 | 0 | function | `Line` |

### `components/messages/CollapsedReadSearchContent.tsx`

- Source: `restored-src/src/components/messages/CollapsedReadSearchContent.tsx`
- Lines: 483
- Role: Inference: Ink/React UI surface for components/messages.
- Public surface: line 142 `CollapsedReadSearchContent`
- Internal dependencies: `relative` (17)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 23 | 0 | constant | `teamMemCollapsed` |
| 29 | 0 | constant | `MIN_HINT_DISPLAY_MS` |
| 30 | 0 | type | `Props` |
| 42 | 0 | function | `VerboseToolUse` |
| 142 | 0 | export function | `CollapsedReadSearchContent` |
| 299 | 1 | function | `pushPart` |

### `components/messages/CompactBoundaryMessage.tsx`

- Source: `restored-src/src/components/messages/CompactBoundaryMessage.tsx`
- Lines: 17
- Role: Inference: Ink/React UI surface for components/messages.
- Public surface: line 5 `CompactBoundaryMessage`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | export function | `CompactBoundaryMessage` |

### `components/messages/GroupedToolUseContent.tsx`

- Source: `restored-src/src/components/messages/GroupedToolUseContent.tsx`
- Lines: 57
- Role: Inference: React component or UI helper for components/messages.
- Public surface: line 13 `GroupedToolUseContent`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | type | `Props` |
| 13 | 0 | export function | `GroupedToolUseContent` |

### `components/messages/HighlightedThinkingText.tsx`

- Source: `restored-src/src/components/messages/HighlightedThinkingText.tsx`
- Lines: 161
- Role: Inference: Ink/React UI surface for components/messages.
- Public surface: line 15 `HighlightedThinkingText`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | type | `Props` |
| 15 | 0 | export function | `HighlightedThinkingText` |

### `components/messages/HookProgressMessage.tsx`

- Source: `restored-src/src/components/messages/HookProgressMessage.tsx`
- Lines: 115
- Role: Inference: Ink/React UI surface for components/messages.
- Public surface: line 14 `HookProgressMessage`
- Internal dependencies: `relative` (2), `entrypoints` (1), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | type | `Props` |
| 14 | 0 | export function | `HookProgressMessage` |

### `components/messages/nullRenderingAttachments.ts`

- Source: `restored-src/src/components/messages/nullRenderingAttachments.ts`
- Lines: 70
- Role: Inference: React component or UI helper for components/messages.
- Public surface: line 51 `NullRenderingAttachmentType`; line 63 `isNullRenderingAttachment`
- Internal dependencies: `relative` (1), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | constant | `NULL_RENDERING_TYPES` |
| 51 | 0 | export type | `NullRenderingAttachmentType` |
| 53 | 0 | constant | `NULL_RENDERING_ATTACHMENT_TYPES` |
| 63 | 0 | export function | `isNullRenderingAttachment` |

### `components/messages/PlanApprovalMessage.tsx`

- Source: `restored-src/src/components/messages/PlanApprovalMessage.tsx`
- Lines: 221
- Role: Inference: Ink/React UI surface for components/messages.
- Public surface: line 17 `PlanApprovalRequestDisplay`; line 66 `PlanApprovalResponseDisplay`; line 137 `tryRenderPlanApprovalMessage`; line 190 `formatTeammateMessageContent`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | type | `PlanApprovalRequestProps` |
| 17 | 0 | export function | `PlanApprovalRequestDisplay` |
| 58 | 0 | type | `PlanApprovalResponseProps` |
| 66 | 0 | export function | `PlanApprovalResponseDisplay` |
| 137 | 0 | export function | `tryRenderPlanApprovalMessage` |
| 154 | 0 | function | `getPlanApprovalSummary` |
| 173 | 0 | function | `getIdleNotificationSummary` |
| 190 | 0 | export function | `formatTeammateMessageContent` |

### `components/messages/RateLimitMessage.tsx`

- Source: `restored-src/src/components/messages/RateLimitMessage.tsx`
- Lines: 160
- Role: Inference: Ink/React UI surface for components/messages.
- Public surface: line 18 `getUpsellMessage`; line 52 `RateLimitMessage`
- Internal dependencies: `services` (2), `utils` (2), `commands` (1), `ink.js` (1), `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | type | `UpsellParams` |
| 18 | 0 | export function | `getUpsellMessage` |
| 48 | 0 | type | `RateLimitMessageProps` |
| 52 | 0 | export function | `RateLimitMessage` |

### `components/messages/ShutdownMessage.tsx`

- Source: `restored-src/src/components/messages/ShutdownMessage.tsx`
- Lines: 131
- Role: Inference: Ink/React UI surface for components/messages.
- Public surface: line 12 `ShutdownRequestDisplay`; line 51 `ShutdownRejectedDisplay`; line 95 `tryRenderShutdownMessage`; line 117 `getShutdownMessageSummary`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | type | `ShutdownRequestProps` |
| 12 | 0 | export function | `ShutdownRequestDisplay` |
| 44 | 0 | type | `ShutdownRejectedProps` |
| 51 | 0 | export function | `ShutdownRejectedDisplay` |
| 95 | 0 | export function | `tryRenderShutdownMessage` |
| 117 | 0 | export function | `getShutdownMessageSummary` |

### `components/messages/SystemAPIErrorMessage.tsx`

- Source: `restored-src/src/components/messages/SystemAPIErrorMessage.tsx`
- Lines: 140
- Role: Inference: Ink/React UI surface for components/messages.
- Public surface: line 15 `SystemAPIErrorMessage`
- Internal dependencies: `relative` (2), `ink.js` (1), `services` (1), `types` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | constant | `MAX_API_ERROR_CHARS` |
| 11 | 0 | type | `Props` |
| 15 | 0 | export function | `SystemAPIErrorMessage` |
| 138 | 0 | function | `_temp` |

### `components/messages/SystemTextMessage.tsx`

- Source: `restored-src/src/components/messages/SystemTextMessage.tsx`
- Lines: 826
- Role: Inference: Ink/React UI surface for components/messages.
- Public surface: line 36 `SystemTextMessage`
- Internal dependencies: `relative` (19)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | constant | `teamMemSaved` |
| 30 | 0 | type | `Props` |
| 36 | 0 | export function | `SystemTextMessage` |
| 251 | 0 | function | `StopHookSummaryMessage` |
| 418 | 0 | function | `_temp3` |
| 422 | 0 | function | `_temp2` |
| 426 | 0 | function | `_temp` |
| 429 | 0 | function | `SystemTextMessageInner` |
| 494 | 0 | function | `TurnDurationMessage` |
| 591 | 0 | function | `_temp4` |
| 594 | 0 | function | `MemorySavedMessage` |
| 666 | 0 | function | `_temp5` |

### `components/messages/TaskAssignmentMessage.tsx`

- Source: `restored-src/src/components/messages/TaskAssignmentMessage.tsx`
- Lines: 75
- Role: Inference: Ink/React UI surface for components/messages.
- Public surface: line 12 `TaskAssignmentDisplay`; line 58 `tryRenderTaskAssignmentMessage`; line 69 `getTaskAssignmentSummary`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | type | `Props` |
| 12 | 0 | export function | `TaskAssignmentDisplay` |
| 58 | 0 | export function | `tryRenderTaskAssignmentMessage` |
| 69 | 0 | export function | `getTaskAssignmentSummary` |

### `components/messages/teamMemCollapsed.tsx`

- Source: `restored-src/src/components/messages/teamMemCollapsed.tsx`
- Lines: 139
- Role: Inference: Ink/React UI surface for components/messages.
- Public surface: line 11 `checkHasTeamMemOps`; line 20 `TeamMemCountParts`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | export function | `checkHasTeamMemOps` |
| 20 | 0 | export function | `TeamMemCountParts` |

### `components/messages/teamMemSaved.ts`

- Source: `restored-src/src/components/messages/teamMemSaved.ts`
- Lines: 19
- Role: Inference: React component or UI helper for components/messages.
- Public surface: line 10 `teamMemSavedPart`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | export function | `teamMemSavedPart` |

### `components/messages/UserAgentNotificationMessage.tsx`

- Source: `restored-src/src/components/messages/UserAgentNotificationMessage.tsx`
- Lines: 82
- Role: Inference: Ink/React UI surface for components/messages.
- Public surface: line 23 `UserAgentNotificationMessage`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | type | `Props` |
| 11 | 0 | function | `getStatusColor` |
| 23 | 0 | export function | `UserAgentNotificationMessage` |

### `components/messages/UserBashInputMessage.tsx`

- Source: `restored-src/src/components/messages/UserBashInputMessage.tsx`
- Lines: 57
- Role: Inference: Ink/React UI surface for components/messages.
- Public surface: line 10 `UserBashInputMessage`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | type | `Props` |
| 10 | 0 | export function | `UserBashInputMessage` |

### `components/messages/UserBashOutputMessage.tsx`

- Source: `restored-src/src/components/messages/UserBashOutputMessage.tsx`
- Lines: 53
- Role: Inference: React component or UI helper for components/messages.
- Public surface: line 5 `UserBashOutputMessage`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | export function | `UserBashOutputMessage` |

### `components/messages/UserChannelMessage.tsx`

- Source: `restored-src/src/components/messages/UserChannelMessage.tsx`
- Lines: 136
- Role: Inference: Ink/React UI surface for components/messages.
- Public surface: line 26 `UserChannelMessage`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | type | `Props` |
| 15 | 0 | constant | `CHANNEL_RE` |
| 16 | 0 | constant | `USER_ATTR_RE` |
| 21 | 0 | function | `displayServerName` |
| 25 | 0 | constant | `TRUNCATE_AT` |
| 26 | 0 | export function | `UserChannelMessage` |
| 56 | 3 | function constant | `body` |

### `components/messages/UserCommandMessage.tsx`

- Source: `restored-src/src/components/messages/UserCommandMessage.tsx`
- Lines: 107
- Role: Inference: Ink/React UI surface for components/messages.
- Public surface: line 12 `UserCommandMessage`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | type | `Props` |
| 12 | 0 | export function | `UserCommandMessage` |

### `components/messages/UserImageMessage.tsx`

- Source: `restored-src/src/components/messages/UserImageMessage.tsx`
- Lines: 58
- Role: Inference: Ink/React UI surface for components/messages.
- Public surface: line 20 `UserImageMessage`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | type | `Props` |
| 20 | 0 | export function | `UserImageMessage` |

### `components/messages/UserLocalCommandOutputMessage.tsx`

- Source: `restored-src/src/components/messages/UserLocalCommandOutputMessage.tsx`
- Lines: 166
- Role: Inference: Ink/React UI surface for components/messages.
- Public surface: line 12 `UserLocalCommandOutputMessage`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | type | `Props` |
| 12 | 0 | export function | `UserLocalCommandOutputMessage` |
| 55 | 0 | function | `IndentedContent` |
| 88 | 0 | function | `CloudLaunchContent` |

### `components/messages/UserMemoryInputMessage.tsx`

- Source: `restored-src/src/components/messages/UserMemoryInputMessage.tsx`
- Lines: 74
- Role: Inference: Ink/React UI surface for components/messages.
- Public surface: line 15 `UserMemoryInputMessage`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | function | `getSavingMessage` |
| 11 | 0 | type | `Props` |
| 15 | 0 | export function | `UserMemoryInputMessage` |

### `components/messages/UserPlanMessage.tsx`

- Source: `restored-src/src/components/messages/UserPlanMessage.tsx`
- Lines: 41
- Role: Inference: Ink/React UI surface for components/messages.
- Public surface: line 9 `UserPlanMessage`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | type | `Props` |
| 9 | 0 | export function | `UserPlanMessage` |

### `components/messages/UserPromptMessage.tsx`

- Source: `restored-src/src/components/messages/UserPromptMessage.tsx`
- Lines: 79
- Role: Inference: Ink/React UI surface for components/messages.
- Public surface: line 31 `UserPromptMessage`
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | type | `Props` |
| 28 | 0 | constant | `MAX_DISPLAY_CHARS` |
| 29 | 0 | constant | `TRUNCATE_HEAD_CHARS` |
| 30 | 0 | constant | `TRUNCATE_TAIL_CHARS` |
| 31 | 0 | export function | `UserPromptMessage` |
| 53 | 1 | interface/type method signature | `useAppState` |
| 56 | 1 | interface/type method signature | `useAppState` |
| 60 | 1 | interface/type method signature | `useMemo` |

### `components/messages/UserResourceUpdateMessage.tsx`

- Source: `restored-src/src/components/messages/UserResourceUpdateMessage.tsx`
- Lines: 120
- Role: Inference: Ink/React UI surface for components/messages.
- Public surface: line 61 `UserResourceUpdateMessage`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | type | `Props` |
| 10 | 0 | type | `ParsedUpdate` |
| 19 | 0 | function | `parseUpdates` |
| 48 | 0 | function | `formatUri` |
| 61 | 0 | export function | `UserResourceUpdateMessage` |
| 118 | 0 | function | `_temp` |

### `components/messages/UserTeammateMessage.tsx`

- Source: `restored-src/src/components/messages/UserTeammateMessage.tsx`
- Lines: 205
- Role: Inference: Ink/React UI surface for components/messages.
- Public surface: line 55 `UserTeammateMessage`; line 150 `TeammateMessageContent`
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | type | `Props` |
| 19 | 0 | type | `ParsedMessage` |
| 25 | 0 | constant | `TEAMMATE_MSG_REGEX` |
| 32 | 0 | function | `parseTeammateMessages` |
| 49 | 0 | function | `getDisplayName` |
| 55 | 0 | export function | `UserTeammateMessage` |
| 143 | 0 | type | `TeammateMessageContentProps` |
| 150 | 0 | export function | `TeammateMessageContent` |

### `components/messages/UserTextMessage.tsx`

- Source: `restored-src/src/components/messages/UserTextMessage.tsx`
- Lines: 274
- Role: Inference: React component or UI helper for components/messages.
- Public surface: line 29 `UserTextMessage`
- Internal dependencies: `relative` (20)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 21 | 0 | type | `Props` |
| 29 | 0 | export function | `UserTextMessage` |

### `components/messages/UserToolResultMessage/RejectedPlanMessage.tsx`

- Source: `restored-src/src/components/messages/UserToolResultMessage/RejectedPlanMessage.tsx`
- Lines: 30
- Role: Inference: Ink/React UI surface for components/messages/UserToolResultMessage.
- Public surface: line 9 `RejectedPlanMessage`
- Internal dependencies: `components` (2), `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | type | `Props` |
| 9 | 0 | export function | `RejectedPlanMessage` |

### `components/messages/UserToolResultMessage/RejectedToolUseMessage.tsx`

- Source: `restored-src/src/components/messages/UserToolResultMessage/RejectedToolUseMessage.tsx`
- Lines: 15
- Role: Inference: Ink/React UI surface for components/messages/UserToolResultMessage.
- Public surface: line 5 `RejectedToolUseMessage`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | export function | `RejectedToolUseMessage` |

### `components/messages/UserToolResultMessage/UserToolCanceledMessage.tsx`

- Source: `restored-src/src/components/messages/UserToolResultMessage/UserToolCanceledMessage.tsx`
- Lines: 15
- Role: Inference: Ink/React UI surface for components/messages/UserToolResultMessage.
- Public surface: line 5 `UserToolCanceledMessage`
- Internal dependencies: `components` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | export function | `UserToolCanceledMessage` |

### `components/messages/UserToolResultMessage/UserToolErrorMessage.tsx`

- Source: `restored-src/src/components/messages/UserToolResultMessage/UserToolErrorMessage.tsx`
- Lines: 102
- Role: Inference: Ink/React UI surface for components/messages/UserToolResultMessage.
- Public surface: line 23 `UserToolErrorMessage`
- Internal dependencies: `relative` (10)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | type | `Props` |
| 23 | 0 | export function | `UserToolErrorMessage` |

### `components/messages/UserToolResultMessage/UserToolRejectMessage.tsx`

- Source: `restored-src/src/components/messages/UserToolResultMessage/UserToolRejectMessage.tsx`
- Lines: 94
- Role: Inference: Ink/React UI surface for components/messages/UserToolResultMessage.
- Public surface: line 21 `UserToolRejectMessage`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | type | `Props` |
| 21 | 0 | export function | `UserToolRejectMessage` |

### `components/messages/UserToolResultMessage/UserToolResultMessage.tsx`

- Source: `restored-src/src/components/messages/UserToolResultMessage/UserToolResultMessage.tsx`
- Lines: 105
- Role: Inference: React component or UI helper for components/messages/UserToolResultMessage.
- Public surface: line 23 `UserToolResultMessage`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | type | `Props` |
| 23 | 0 | export function | `UserToolResultMessage` |

### `components/messages/UserToolResultMessage/UserToolSuccessMessage.tsx`

- Source: `restored-src/src/components/messages/UserToolResultMessage/UserToolSuccessMessage.tsx`
- Lines: 103
- Role: Inference: Ink/React UI surface for components/messages/UserToolResultMessage.
- Public surface: line 25 `UserToolSuccessMessage`
- Internal dependencies: `relative` (8), `components` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | type | `Props` |
| 25 | 0 | export function | `UserToolSuccessMessage` |
| 43 | 1 | interface/type method signature | `useAppState` |

### `components/messages/UserToolResultMessage/utils.tsx`

- Source: `restored-src/src/components/messages/UserToolResultMessage/utils.tsx`
- Lines: 43
- Role: Inference: React component or UI helper for components/messages/UserToolResultMessage.
- Public surface: line 6 `useGetToolFromMessages`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | export function | `useGetToolFromMessages` |

### `components/MessageSelector.tsx`

- Source: `restored-src/src/components/MessageSelector.tsx`
- Lines: 830
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 46 `MessageSelector`; line 767 `selectableUserMessagesFilter`; line 799 `messagesAfterAreOnlySynthetic`
- Internal dependencies: `relative` (13), `tools` (2), `utils` (2), `hooks` (1), `services` (1), `state` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 19 | 0 | function | `isTextBlock` |
| 31 | 0 | type | `RestoreOption` |
| 32 | 0 | function | `isSummarizeOption` |
| 35 | 0 | type | `Props` |
| 45 | 0 | constant | `MAX_VISIBLE_MESSAGES` |
| 46 | 0 | export function | `MessageSelector` |
| 402 | 0 | function | `getRestoreOptionConversationText` |
| 416 | 0 | function | `RestoreOptionDescription` |
| 461 | 0 | function | `RestoreCodeConfirmation` |
| 544 | 0 | function | `DiffStatsText` |
| 767 | 0 | export function | `selectableUserMessagesFilter` |
| 799 | 0 | export function | `messagesAfterAreOnlySynthetic` |

### `components/MessageTimestamp.tsx`

- Source: `restored-src/src/components/MessageTimestamp.tsx`
- Lines: 62
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 10 `MessageTimestamp`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | type | `Props` |
| 10 | 0 | export function | `MessageTimestamp` |
| 60 | 0 | function | `_temp` |

### `components/ModelPicker.tsx`

- Source: `restored-src/src/components/ModelPicker.tsx`
- Lines: 447
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 21 `Props`; line 39 `ModelPicker`
- Internal dependencies: `relative` (13), `hooks` (1), `services` (1), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 21 | 0 | export type | `Props` |
| 24 | 1 | object function property | `onSelect` |
| 38 | 0 | constant | `NO_PREFERENCE` |
| 39 | 0 | export function | `ModelPicker` |
| 388 | 0 | function | `_temp4` |
| 389 | 0 | function | `_temp3` |
| 395 | 0 | function | `_temp2` |
| 398 | 0 | function | `_temp` |
| 401 | 0 | function | `resolveOptionModel` |
| 405 | 0 | function | `EffortLevelIndicator` |
| 431 | 0 | function | `cycleEffortLevel` |
| 443 | 0 | function | `getDefaultEffortLevelForOption` |

### `components/NativeAutoUpdater.tsx`

- Source: `restored-src/src/components/NativeAutoUpdater.tsx`
- Lines: 192
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 51 `NativeAutoUpdater`
- Internal dependencies: `relative` (7), `utils` (2), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 19 | 0 | function | `getErrorType` |
| 43 | 0 | type | `Props` |
| 45 | 1 | object function property | `onChangeIsUpdating` |
| 46 | 1 | object function property | `onAutoUpdaterResult` |
| 51 | 0 | export function | `NativeAutoUpdater` |
| 157 | 1 | method/function body | `useEffect` |

### `components/NotebookEditToolUseRejectedMessage.tsx`

- Source: `restored-src/src/components/NotebookEditToolUseRejectedMessage.tsx`
- Lines: 91
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 16 `NotebookEditToolUseRejectedMessage`
- Internal dependencies: `relative` (3), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | type | `Props` |
| 16 | 0 | export function | `NotebookEditToolUseRejectedMessage` |

### `components/OffscreenFreeze.tsx`

- Source: `restored-src/src/components/OffscreenFreeze.tsx`
- Lines: 43
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 23 `OffscreenFreeze`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | type | `Props` |
| 23 | 0 | export function | `OffscreenFreeze` |

### `components/Onboarding.tsx`

- Source: `restored-src/src/components/Onboarding.tsx`
- Lines: 243
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 30 `Onboarding`; line 214 `SkippableStep`
- Internal dependencies: `relative` (18), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 22 | 0 | type | `StepId` |
| 23 | 0 | interface | `OnboardingStep` |
| 27 | 0 | type | `Props` |
| 28 | 1 | interface/type method signature | `onDone` |
| 30 | 0 | export function | `Onboarding` |
| 37 | 1 | method/function body | `useEffect` |
| 42 | 1 | function | `goToNextStep` |
| 54 | 1 | function | `handleThemeSelection` |
| 110 | 1 | function | `handleApiKeyDone` |
| 214 | 0 | export function | `SkippableStep` |

### `components/OutputStylePicker.tsx`

- Source: `restored-src/src/components/OutputStylePicker.tsx`
- Lines: 111
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 22 `OutputStylePickerProps`; line 28 `OutputStylePicker`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | constant | `DEFAULT_OUTPUT_STYLE_LABEL` |
| 12 | 0 | constant | `DEFAULT_OUTPUT_STYLE_DESCRIPTION` |
| 13 | 0 | function | `mapConfigsToOptions` |
| 22 | 0 | export type | `OutputStylePickerProps` |
| 24 | 1 | object function property | `onComplete` |
| 25 | 1 | object function property | `onCancel` |
| 28 | 0 | export function | `OutputStylePicker` |

### `components/PackageManagerAutoUpdater.tsx`

- Source: `restored-src/src/components/PackageManagerAutoUpdater.tsx`
- Lines: 103
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 20 `PackageManagerAutoUpdater`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | type | `Props` |
| 14 | 1 | object function property | `onChangeIsUpdating` |
| 15 | 1 | object function property | `onAutoUpdaterResult` |
| 20 | 0 | export function | `PackageManagerAutoUpdater` |

### `components/Passes/Passes.tsx`

- Source: `restored-src/src/components/Passes/Passes.tsx`
- Lines: 183
- Role: Inference: Ink/React UI surface for components/Passes.
- Public surface: line 25 `Passes`
- Internal dependencies: `relative` (12)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | type | `PassStatus` |
| 20 | 0 | type | `Props` |
| 25 | 0 | export function | `Passes` |
| 44 | 1 | method/function body | `useInput` |
| 53 | 1 | method/function body | `useEffect` |
| 54 | 2 | async function | `loadPassesData` |
| 135 | 1 | function constant | `renderTicket` |

### `components/permissions/AskUserQuestionPermissionRequest/AskUserQuestionPermissionRequest.tsx`

- Source: `restored-src/src/components/permissions/AskUserQuestionPermissionRequest/AskUserQuestionPermissionRequest.tsx`
- Lines: 644
- Role: Inference: Ink/React UI surface for components/permissions/AskUserQuestionPermissionRequest.
- Public surface: line 30 `AskUserQuestionPermissionRequest`
- Internal dependencies: `relative` (20)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 26 | 0 | constant | `MIN_CONTENT_HEIGHT` |
| 27 | 0 | constant | `MIN_CONTENT_WIDTH` |
| 29 | 0 | constant | `CONTENT_CHROME_OVERHEAD` |
| 30 | 0 | export function | `AskUserQuestionPermissionRequest` |
| 54 | 0 | function | `AskUserQuestionWithHighlight` |
| 75 | 0 | function | `AskUserQuestionPermissionRequestBody` |
| 612 | 0 | function | `_temp6` |
| 615 | 0 | function | `_temp5` |
| 618 | 0 | function | `_temp4` |
| 621 | 0 | function | `_temp3` |
| 624 | 0 | function | `_temp2` |
| 627 | 0 | function | `_temp` |

### `components/permissions/AskUserQuestionPermissionRequest/PreviewBox.tsx`

- Source: `restored-src/src/components/permissions/AskUserQuestionPermissionRequest/PreviewBox.tsx`
- Lines: 228
- Role: Inference: Ink/React UI surface for components/permissions/AskUserQuestionPermissionRequest.
- Public surface: line 39 `PreviewBox`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | type | `PreviewBoxProps` |
| 23 | 0 | constant | `BOX_CHARS` |
| 39 | 0 | export function | `PreviewBox` |
| 63 | 0 | function | `PreviewBoxWithHighlight` |
| 84 | 0 | function | `PreviewBoxBody` |
| 226 | 0 | function | `_temp` |

### `components/permissions/AskUserQuestionPermissionRequest/PreviewQuestionView.tsx`

- Source: `restored-src/src/components/permissions/AskUserQuestionPermissionRequest/PreviewQuestionView.tsx`
- Lines: 327
- Role: Inference: Ink/React UI surface for components/permissions/AskUserQuestionPermissionRequest.
- Public surface: line 41 `PreviewQuestionView`
- Internal dependencies: `relative` (15)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | type | `Props` |
| 27 | 1 | object function property | `onUpdateQuestionState` |
| 28 | 1 | object function property | `onAnswer` |
| 29 | 1 | object function property | `onTextInputFocus` |
| 30 | 1 | object function property | `onCancel` |
| 33 | 1 | object function property | `onRespondToClaude` |
| 34 | 1 | object function property | `onFinishPlanInterview` |
| 41 | 0 | export function | `PreviewQuestionView` |
| 111 | 1 | method/function body | `useKeybinding` |

### `components/permissions/AskUserQuestionPermissionRequest/QuestionNavigationBar.tsx`

- Source: `restored-src/src/components/permissions/AskUserQuestionPermissionRequest/QuestionNavigationBar.tsx`
- Lines: 177
- Role: Inference: Ink/React UI surface for components/permissions/AskUserQuestionPermissionRequest.
- Public surface: line 15 `QuestionNavigationBar`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | type | `Props` |
| 15 | 0 | export function | `QuestionNavigationBar` |
| 169 | 0 | function | `_temp3` |
| 172 | 0 | function | `_temp2` |
| 175 | 0 | function | `_temp` |

### `components/permissions/AskUserQuestionPermissionRequest/QuestionView.tsx`

- Source: `restored-src/src/components/permissions/AskUserQuestionPermissionRequest/QuestionView.tsx`
- Lines: 464
- Role: Inference: Ink/React UI surface for components/permissions/AskUserQuestionPermissionRequest.
- Public surface: line 43 `QuestionView`
- Internal dependencies: `relative` (16)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 20 | 0 | type | `Props` |
| 31 | 1 | object function property | `onUpdateQuestionState` |
| 32 | 1 | object function property | `onAnswer` |
| 33 | 1 | object function property | `onTextInputFocus` |
| 34 | 1 | object function property | `onCancel` |
| 35 | 1 | object function property | `onSubmit` |
| 38 | 1 | object function property | `onRespondToClaude` |
| 43 | 0 | export function | `QuestionView` |
| 448 | 0 | function | `_temp4` |
| 451 | 0 | function | `_temp3` |
| 454 | 0 | function | `_temp2` |
| 462 | 0 | function | `_temp` |

### `components/permissions/AskUserQuestionPermissionRequest/SubmitQuestionsView.tsx`

- Source: `restored-src/src/components/permissions/AskUserQuestionPermissionRequest/SubmitQuestionsView.tsx`
- Lines: 143
- Role: Inference: Ink/React UI surface for components/permissions/AskUserQuestionPermissionRequest.
- Public surface: line 21 `SubmitQuestionsView`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | type | `Props` |
| 19 | 1 | object function property | `onFinalResponse` |
| 21 | 0 | export function | `SubmitQuestionsView` |

### `components/permissions/AskUserQuestionPermissionRequest/use-multiple-choice-state.ts`

- Source: `restored-src/src/components/permissions/AskUserQuestionPermissionRequest/use-multiple-choice-state.ts`
- Lines: 179
- Role: Inference: React component or UI helper for components/permissions/AskUserQuestionPermissionRequest.
- Public surface: line 3 `AnswerValue`; line 5 `QuestionState`; line 105 `MultipleChoiceState`; line 125 `useMultipleChoiceState`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | export type | `AnswerValue` |
| 5 | 0 | export type | `QuestionState` |
| 10 | 0 | type | `State` |
| 17 | 0 | type | `Action` |
| 34 | 0 | function | `reducer` |
| 98 | 0 | constant | `INITIAL_STATE` |
| 105 | 0 | export type | `MultipleChoiceState` |
| 110 | 1 | object function property | `nextQuestion` |
| 111 | 1 | object function property | `prevQuestion` |
| 122 | 1 | object function property | `setTextInputMode` |
| 125 | 0 | export function | `useMultipleChoiceState` |

### `components/permissions/BashPermissionRequest/BashPermissionRequest.tsx`

- Source: `restored-src/src/components/permissions/BashPermissionRequest/BashPermissionRequest.tsx`
- Lines: 481
- Role: Inference: Ink/React UI surface for components/permissions/BashPermissionRequest.
- Public surface: line 71 `BashPermissionRequest`
- Internal dependencies: `relative` (29)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 34 | 0 | constant | `CHECKING_TEXT` |
| 42 | 0 | function | `ClassifierCheckingSubtitle` |
| 71 | 0 | export function | `BashPermissionRequest` |
| 136 | 0 | function | `BashPermissionRequestInner` |
| 183 | 1 | method/function body | `useEffect` |
| 238 | 1 | method/function body | `useEffect` |
| 320 | 1 | function | `onSelect` |
| 343 | 3 | function constant | `trimmedPrefix` |

### `components/permissions/BashPermissionRequest/bashToolUseOptions.tsx`

- Source: `restored-src/src/components/permissions/BashPermissionRequest/bashToolUseOptions.tsx`
- Lines: 146
- Role: Inference: React component or UI helper for components/permissions/BashPermissionRequest.
- Public surface: line 9 `BashToolUseOption`; line 31 `bashToolUseOptions`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | export type | `BashToolUseOption` |
| 15 | 0 | function | `descriptionAlreadyExists` |
| 23 | 0 | function | `stripBashRedirections` |
| 31 | 0 | export function | `bashToolUseOptions` |
| 47 | 1 | object function property | `onRejectFeedbackChange` |
| 48 | 1 | object function property | `onAcceptFeedbackChange` |

### `components/permissions/ComputerUseApproval/ComputerUseApproval.tsx`

- Source: `restored-src/src/components/permissions/ComputerUseApproval/ComputerUseApproval.tsx`
- Lines: 440
- Role: Inference: Ink/React UI surface for components/permissions/ComputerUseApproval.
- Public surface: line 30 `ComputerUseApproval`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | type | `ComputerUseApprovalProps` |
| 18 | 0 | constant | `DENY_ALL_RESPONSE` |
| 30 | 0 | export function | `ComputerUseApproval` |
| 50 | 0 | type | `TccOption` |
| 51 | 0 | function | `ComputerUseTccPanel` |
| 202 | 0 | type | `AppListOption` |
| 203 | 0 | constant | `SENTINEL_WARNING` |
| 208 | 0 | function | `ComputerUseAppListPanel` |
| 426 | 0 | function | `_temp4` |
| 429 | 0 | function | `_temp3` |
| 432 | 0 | function | `_temp2` |
| 438 | 0 | function | `_temp` |

### `components/permissions/EnterPlanModePermissionRequest/EnterPlanModePermissionRequest.tsx`

- Source: `restored-src/src/components/permissions/EnterPlanModePermissionRequest/EnterPlanModePermissionRequest.tsx`
- Lines: 121
- Role: Inference: Ink/React UI surface for components/permissions/EnterPlanModePermissionRequest.
- Public surface: line 11 `EnterPlanModePermissionRequest`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | export function | `EnterPlanModePermissionRequest` |
| 119 | 0 | function | `_temp` |

### `components/permissions/ExitPlanModePermissionRequest/ExitPlanModePermissionRequest.tsx`

- Source: `restored-src/src/components/permissions/ExitPlanModePermissionRequest/ExitPlanModePermissionRequest.tsx`
- Lines: 767
- Role: Inference: Ink/React UI surface for components/permissions/ExitPlanModePermissionRequest.
- Public surface: line 56 `buildPermissionUpdates`; line 83 `autoNameSessionFromPlan`; line 118 `ExitPlanModePermissionRequest`; line 674 `buildPlanApprovalOptions`
- Internal dependencies: `relative` (37), `context` (1), `services` (1), `state` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 43 | 0 | constant | `autoModeStateModule` |
| 50 | 0 | type | `ResponseValue` |
| 56 | 0 | export function | `buildPermissionUpdates` |
| 83 | 0 | export function | `autoNameSessionFromPlan` |
| 118 | 0 | export function | `ExitPlanModePermissionRequest` |
| 159 | 1 | function | `onImagePaste` |
| 220 | 1 | method/function body | `useEffect` |
| 228 | 1 | function constant | `handleKeyDown` |
| 274 | 1 | async function | `handleResponse` |
| 533 | 1 | method/function body | `useLayoutEffect` |
| 674 | 0 | export function | `buildPlanApprovalOptions` |
| 747 | 0 | function | `getContextUsedPercent` |

### `components/permissions/FallbackPermissionRequest.tsx`

- Source: `restored-src/src/components/permissions/FallbackPermissionRequest.tsx`
- Lines: 332
- Role: Inference: Ink/React UI surface for components/permissions.
- Public surface: line 16 `FallbackPermissionRequest`
- Internal dependencies: `relative` (12)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | type | `FallbackOptionValue` |
| 16 | 0 | export function | `FallbackPermissionRequest` |

### `components/permissions/FileEditPermissionRequest/FileEditPermissionRequest.tsx`

- Source: `restored-src/src/components/permissions/FileEditPermissionRequest/FileEditPermissionRequest.tsx`
- Lines: 181
- Role: Inference: Ink/React UI surface for components/permissions/FileEditPermissionRequest.
- Public surface: line 28 `FileEditPermissionRequest`
- Internal dependencies: `relative` (5), `components` (1), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | type | `FileEditInput` |
| 13 | 0 | constant | `ideDiffSupport` |
| 14 | 1 | object function property | `getConfig` |
| 15 | 1 | object function property | `applyChanges` |
| 28 | 0 | export function | `FileEditPermissionRequest` |
| 179 | 0 | function | `_temp` |

### `components/permissions/FilePermissionDialog/FilePermissionDialog.tsx`

- Source: `restored-src/src/components/permissions/FilePermissionDialog/FilePermissionDialog.tsx`
- Lines: 203
- Role: Inference: Ink/React UI surface for components/permissions/FilePermissionDialog.
- Public surface: line 20 `FilePermissionDialogProps`; line 48 `FilePermissionDialog`
- Internal dependencies: `relative` (17)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 20 | 0 | export type | `FilePermissionDialogProps` |
| 24 | 1 | object function property | `onDone` |
| 25 | 1 | object function property | `onReject` |
| 39 | 1 | object function property | `parseInput` |
| 48 | 0 | export function | `FilePermissionDialog` |
| 144 | 2 | object function property | `onChange` |
| 155 | 1 | function constant | `onChange` |

### `components/permissions/FilePermissionDialog/ideDiffConfig.ts`

- Source: `restored-src/src/components/permissions/FilePermissionDialog/ideDiffConfig.ts`
- Lines: 42
- Role: Inference: React component or UI helper for components/permissions/FilePermissionDialog.
- Public surface: line 3 `FileEdit`; line 9 `IDEDiffConfig`; line 15 `IDEDiffChangeInput`; line 20 `IDEDiffSupport`; line 25 `createSingleEditDiffConfig`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | export interface | `FileEdit` |
| 9 | 0 | export interface | `IDEDiffConfig` |
| 15 | 0 | export interface | `IDEDiffChangeInput` |
| 20 | 0 | export interface | `IDEDiffSupport` |
| 21 | 1 | interface/type method signature | `getConfig` |
| 22 | 1 | interface/type method signature | `applyChanges` |
| 25 | 0 | export function | `createSingleEditDiffConfig` |

### `components/permissions/FilePermissionDialog/permissionOptions.tsx`

- Source: `restored-src/src/components/permissions/FilePermissionDialog/permissionOptions.tsx`
- Lines: 176
- Role: Inference: Ink/React UI surface for components/permissions/FilePermissionDialog.
- Public surface: line 15 `isInClaudeFolder`; line 34 `isInGlobalClaudeFolder`; line 41 `PermissionOption`; line 49 `PermissionOptionWithLabel`; line 52 `FileOperationType`; line 53 `getFilePermissionOptions`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | export function | `isInClaudeFolder` |
| 34 | 0 | export function | `isInGlobalClaudeFolder` |
| 41 | 0 | export type | `PermissionOption` |
| 49 | 0 | export type | `PermissionOptionWithLabel` |
| 52 | 0 | export type | `FileOperationType` |
| 53 | 0 | export function | `getFilePermissionOptions` |

### `components/permissions/FilePermissionDialog/useFilePermissionDialog.ts`

- Source: `restored-src/src/components/permissions/FilePermissionDialog/useFilePermissionDialog.ts`
- Lines: 212
- Role: Inference: React component or UI helper for components/permissions/FilePermissionDialog.
- Public surface: line 23 `ToolInput`; line 27 `UseFilePermissionDialogProps`; line 38 `UseFilePermissionDialogResult`; line 53 `useFilePermissionDialog`
- Internal dependencies: `relative` (8), `state` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 13 | 1 | type | `FileOperationType` |
| 15 | 1 | type | `PermissionOption` |
| 16 | 1 | type | `PermissionOptionWithLabel` |
| 20 | 1 | type | `PermissionHandlerParams` |
| 23 | 0 | export interface | `ToolInput` |
| 27 | 0 | export type | `UseFilePermissionDialogProps` |
| 32 | 1 | object function property | `onDone` |
| 33 | 1 | object function property | `onReject` |
| 34 | 1 | object function property | `parseInput` |
| 38 | 0 | export type | `UseFilePermissionDialogResult` |
| 53 | 0 | export function | `useFilePermissionDialog` |

### `components/permissions/FilePermissionDialog/usePermissionHandler.ts`

- Source: `restored-src/src/components/permissions/FilePermissionDialog/usePermissionHandler.ts`
- Lines: 185
- Role: Inference: React component or UI helper for components/permissions/FilePermissionDialog.
- Public surface: line 44 `PermissionHandlerParams`; line 56 `PermissionHandlerOptions`
- Internal dependencies: `relative` (10)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 2 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 16 | 1 | type | `CompletionType` |
| 25 | 0 | function | `logPermissionEvent` |
| 44 | 0 | export type | `PermissionHandlerParams` |
| 49 | 1 | object function property | `onDone` |
| 50 | 1 | object function property | `onReject` |
| 56 | 0 | export type | `PermissionHandlerOptions` |
| 63 | 0 | function | `handleAcceptOnce` |
| 87 | 0 | function | `handleAcceptSession` |
| 141 | 0 | function | `handleReject` |

### `components/permissions/FilesystemPermissionRequest/FilesystemPermissionRequest.tsx`

- Source: `restored-src/src/components/permissions/FilesystemPermissionRequest/FilesystemPermissionRequest.tsx`
- Lines: 114
- Role: Inference: Ink/React UI surface for components/permissions/FilesystemPermissionRequest.
- Public surface: line 19 `FilesystemPermissionRequest`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | function | `pathFromToolUse` |
| 19 | 0 | export function | `FilesystemPermissionRequest` |
| 112 | 0 | function | `_temp` |

### `components/permissions/FileWritePermissionRequest/FileWritePermissionRequest.tsx`

- Source: `restored-src/src/components/permissions/FileWritePermissionRequest/FileWritePermissionRequest.tsx`
- Lines: 160
- Role: Inference: Ink/React UI surface for components/permissions/FileWritePermissionRequest.
- Public surface: line 38 `FileWritePermissionRequest`
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | type | `FileWriteToolInput` |
| 15 | 0 | constant | `ideDiffSupport` |
| 16 | 1 | object function property | `getConfig` |
| 27 | 1 | object function property | `applyChanges` |
| 38 | 0 | export function | `FileWritePermissionRequest` |
| 158 | 0 | function | `_temp` |

### `components/permissions/FileWritePermissionRequest/FileWriteToolDiff.tsx`

- Source: `restored-src/src/components/permissions/FileWritePermissionRequest/FileWriteToolDiff.tsx`
- Lines: 88
- Role: Inference: Ink/React UI surface for components/permissions/FileWritePermissionRequest.
- Public surface: line 16 `FileWriteToolDiff`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | type | `Props` |
| 16 | 0 | export function | `FileWriteToolDiff` |
| 86 | 0 | function | `_temp` |

### `components/permissions/hooks.ts`

- Source: `restored-src/src/components/permissions/hooks.ts`
- Lines: 209
- Role: Inference: Ink/React UI surface for components/permissions.
- Public surface: line 26 `UnaryEvent`; line 101 `usePermissionRequestLogging`
- Internal dependencies: `relative` (5), `utils` (5), `services` (2), `tools` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 26 | 0 | export type | `UnaryEvent` |
| 31 | 0 | function | `permissionResultToLog` |
| 61 | 0 | function | `decisionReasonToString` |
| 101 | 0 | export function | `usePermissionRequestLogging` |
| 116 | 1 | method/function body | `useEffect` |

### `components/permissions/NotebookEditPermissionRequest/NotebookEditPermissionRequest.tsx`

- Source: `restored-src/src/components/permissions/NotebookEditPermissionRequest/NotebookEditPermissionRequest.tsx`
- Lines: 165
- Role: Inference: Ink/React UI surface for components/permissions/NotebookEditPermissionRequest.
- Public surface: line 12 `NotebookEditPermissionRequest`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | type | `NotebookEditInput` |
| 12 | 0 | export function | `NotebookEditPermissionRequest` |
| 154 | 0 | function | `_temp` |

### `components/permissions/NotebookEditPermissionRequest/NotebookEditToolDiff.tsx`

- Source: `restored-src/src/components/permissions/NotebookEditPermissionRequest/NotebookEditToolDiff.tsx`
- Lines: 234
- Role: Inference: Ink/React UI surface for components/permissions/NotebookEditPermissionRequest.
- Public surface: line 34 `NotebookEditToolDiff`
- Internal dependencies: `relative` (10)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | type | `Props` |
| 24 | 0 | type | `InnerProps` |
| 34 | 0 | export function | `NotebookEditToolDiff` |
| 58 | 0 | function | `_temp2` |
| 61 | 0 | function | `_temp` |
| 64 | 0 | function | `NotebookEditToolDiffInner` |
| 232 | 0 | function | `_temp3` |

### `components/permissions/PermissionDecisionDebugInfo.tsx`

- Source: `restored-src/src/components/permissions/PermissionDecisionDebugInfo.tsx`
- Lines: 459
- Role: Inference: Ink/React UI surface for components/permissions.
- Public surface: line 342 `PermissionDecisionDebugInfo`
- Internal dependencies: `relative` (10)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 17 | 0 | type | `PermissionDecisionInfoItemProps` |
| 21 | 0 | function | `decisionReasonDisplayString` |
| 49 | 0 | function | `PermissionDecisionInfoItem` |
| 108 | 0 | function | `SuggestedRules` |
| 183 | 0 | function | `_temp` |
| 186 | 0 | type | `Props` |
| 192 | 0 | function | `extractDirectories` |
| 205 | 0 | function | `extractMode` |
| 210 | 0 | function | `SuggestionDisplay` |
| 336 | 0 | function | `_temp3` |
| 339 | 0 | function | `_temp2` |
| 342 | 0 | export function | `PermissionDecisionDebugInfo` |

### `components/permissions/PermissionDialog.tsx`

- Source: `restored-src/src/components/permissions/PermissionDialog.tsx`
- Lines: 71
- Role: Inference: Ink/React UI surface for components/permissions.
- Public surface: line 17 `PermissionDialog`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | type | `Props` |
| 17 | 0 | export function | `PermissionDialog` |

### `components/permissions/PermissionExplanation.tsx`

- Source: `restored-src/src/components/permissions/PermissionExplanation.tsx`
- Lines: 271
- Role: Inference: Ink/React UI surface for components/permissions.
- Public surface: line 92 `usePermissionExplainerUI`; line 246 `PermissionExplainerContent`
- Internal dependencies: `relative` (7)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | constant | `LOADING_MESSAGE` |
| 11 | 0 | function | `ShimmerLoadingText` |
| 41 | 0 | function | `getRiskColor` |
| 51 | 0 | function | `getRiskLabel` |
| 61 | 0 | type | `PermissionExplanationProps` |
| 67 | 0 | type | `ExplainerState` |
| 77 | 0 | function | `createExplanationPromise` |
| 92 | 0 | export function | `usePermissionExplainerUI` |
| 153 | 0 | function | `_temp` |
| 156 | 0 | function | `ExplanationResult` |
| 246 | 0 | export function | `PermissionExplainerContent` |

### `components/permissions/PermissionPrompt.tsx`

- Source: `restored-src/src/components/permissions/PermissionPrompt.tsx`
- Lines: 335
- Role: Inference: Ink/React UI surface for components/permissions.
- Public surface: line 9 `FeedbackType`; line 10 `PermissionPromptOption`; line 19 `ToolAnalyticsContext`; line 23 `PermissionPromptProps`; line 45 `PermissionPrompt`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | export type | `FeedbackType` |
| 10 | 0 | export type | `PermissionPromptOption` |
| 19 | 0 | export type | `ToolAnalyticsContext` |
| 23 | 0 | export type | `PermissionPromptProps` |
| 25 | 1 | object function property | `onSelect` |
| 30 | 0 | constant | `DEFAULT_PLACEHOLDERS` |
| 45 | 0 | export function | `PermissionPrompt` |
| 327 | 0 | function | `_temp` |

### `components/permissions/PermissionRequest.tsx`

- Source: `restored-src/src/components/permissions/PermissionRequest.tsx`
- Lines: 216
- Role: Inference: React component or UI helper for components/permissions.
- Public surface: line 83 `PermissionRequestProps`; line 103 `ToolUseConfirm`; line 146 `PermissionRequest`
- Internal dependencies: `relative` (36), `tools` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 36 | 0 | constant | `ReviewArtifactTool` |
| 37 | 0 | constant | `ReviewArtifactPermissionRequest` |
| 38 | 0 | constant | `WorkflowTool` |
| 39 | 0 | constant | `WorkflowPermissionRequest` |
| 40 | 0 | constant | `MonitorTool` |
| 41 | 0 | constant | `MonitorPermissionRequest` |
| 47 | 0 | function | `permissionComponentForTool` |
| 83 | 0 | export type | `PermissionRequestProps` |
| 86 | 1 | interface/type method signature | `onDone` |
| 103 | 0 | export type | `ToolUseConfirm` |
| 128 | 0 | function | `getNotificationMessage` |
| 146 | 0 | export function | `PermissionRequest` |

### `components/permissions/PermissionRequestTitle.tsx`

- Source: `restored-src/src/components/permissions/PermissionRequestTitle.tsx`
- Lines: 65
- Role: Inference: Ink/React UI surface for components/permissions.
- Public surface: line 12 `PermissionRequestTitle`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | type | `Props` |
| 12 | 0 | export function | `PermissionRequestTitle` |

### `components/permissions/PermissionRuleExplanation.tsx`

- Source: `restored-src/src/components/permissions/PermissionRuleExplanation.tsx`
- Lines: 120
- Role: Inference: Ink/React UI surface for components/permissions.
- Public surface: line 11 `PermissionRuleExplanationProps`; line 68 `PermissionRuleExplanation`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | export type | `PermissionRuleExplanationProps` |
| 15 | 0 | type | `DecisionReasonStrings` |
| 21 | 0 | function | `stringsForDecisionReason` |
| 68 | 0 | export function | `PermissionRuleExplanation` |
| 118 | 0 | function | `_temp` |

### `components/permissions/PowerShellPermissionRequest/PowerShellPermissionRequest.tsx`

- Source: `restored-src/src/components/permissions/PowerShellPermissionRequest/PowerShellPermissionRequest.tsx`
- Lines: 234
- Role: Inference: Ink/React UI surface for components/permissions/PowerShellPermissionRequest.
- Public surface: line 22 `PowerShellPermissionRequest`
- Internal dependencies: `relative` (20)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 22 | 0 | export function | `PowerShellPermissionRequest` |
| 74 | 1 | method/function body | `useEffect` |
| 117 | 1 | function | `onSelect` |
| 131 | 3 | function constant | `trimmedPrefix` |

### `components/permissions/PowerShellPermissionRequest/powershellToolUseOptions.tsx`

- Source: `restored-src/src/components/permissions/PowerShellPermissionRequest/powershellToolUseOptions.tsx`
- Lines: 90
- Role: Inference: React component or UI helper for components/permissions/PowerShellPermissionRequest.
- Public surface: line 6 `PowerShellToolUseOption`; line 7 `powershellToolUseOptions`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | export type | `PowerShellToolUseOption` |
| 7 | 0 | export function | `powershellToolUseOptions` |
| 17 | 1 | object function property | `onRejectFeedbackChange` |
| 18 | 1 | object function property | `onAcceptFeedbackChange` |

### `components/permissions/rules/AddPermissionRules.tsx`

- Source: `restored-src/src/components/permissions/rules/AddPermissionRules.tsx`
- Lines: 179
- Role: Inference: Ink/React UI surface for components/permissions/rules.
- Public surface: line 18 `optionForPermissionSaveDestination`; line 48 `AddPermissionRules`
- Internal dependencies: `relative` (14)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | export function | `optionForPermissionSaveDestination` |
| 40 | 0 | type | `Props` |
| 41 | 1 | object function property | `onAddRules` |
| 42 | 1 | object function property | `onCancel` |
| 46 | 1 | object function property | `setToolPermissionContext` |
| 48 | 0 | export function | `AddPermissionRules` |
| 177 | 0 | function | `_temp` |

### `components/permissions/rules/AddWorkspaceDirectory.tsx`

- Source: `restored-src/src/components/permissions/rules/AddWorkspaceDirectory.tsx`
- Lines: 339
- Role: Inference: Ink/React UI surface for components/permissions/rules.
- Public surface: line 137 `AddWorkspaceDirectory`
- Internal dependencies: `relative` (13)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 19 | 0 | type | `Props` |
| 20 | 1 | object function property | `onAddDirectory` |
| 21 | 1 | object function property | `onCancel` |
| 25 | 0 | type | `RememberDirectoryOption` |
| 39 | 0 | function | `PermissionDescription` |
| 50 | 0 | function | `DirectoryDisplay` |
| 80 | 0 | function | `DirectoryInput` |
| 136 | 0 | function | `_temp` |
| 137 | 0 | export function | `AddWorkspaceDirectory` |
| 337 | 0 | function | `_temp2` |

### `components/permissions/rules/PermissionRuleDescription.tsx`

- Source: `restored-src/src/components/permissions/rules/PermissionRuleDescription.tsx`
- Lines: 75
- Role: Inference: Ink/React UI surface for components/permissions/rules.
- Public surface: line 9 `PermissionRuleDescription`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | type | `RuleSubtitleProps` |
| 9 | 0 | export function | `PermissionRuleDescription` |

### `components/permissions/rules/PermissionRuleInput.tsx`

- Source: `restored-src/src/components/permissions/rules/PermissionRuleInput.tsx`
- Lines: 137
- Role: Inference: Ink/React UI surface for components/permissions/rules.
- Public surface: line 14 `PermissionRuleInputProps`; line 19 `PermissionRuleInput`
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | export type | `PermissionRuleInputProps` |
| 15 | 1 | object function property | `onCancel` |
| 16 | 1 | object function property | `onSubmit` |
| 19 | 0 | export function | `PermissionRuleInput` |

### `components/permissions/rules/PermissionRuleList.tsx`

- Source: `restored-src/src/components/permissions/rules/PermissionRuleList.tsx`
- Lines: 1178
- Role: Inference: Ink/React UI surface for components/permissions/rules.
- Public surface: line 473 `PermissionRuleList`
- Internal dependencies: `relative` (24), `utils` (2), `state` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 33 | 0 | type | `TabType` |
| 34 | 0 | type | `RuleSourceTextProps` |
| 37 | 0 | function | `RuleSourceText` |
| 63 | 0 | function | `getRuleBehaviorLabel` |
| 75 | 0 | function | `RuleDetails` |
| 255 | 0 | type | `RulesTabContentProps` |
| 268 | 0 | function | `RulesTabContent` |
| 364 | 0 | function | `PermissionRulesTab` |
| 464 | 0 | type | `Props` |
| 473 | 0 | export function | `PermissionRuleList` |
| 1161 | 0 | function | `_temp6` |
| 1164 | 0 | function | `_temp5` |

### `components/permissions/rules/RecentDenialsTab.tsx`

- Source: `restored-src/src/components/permissions/rules/RecentDenialsTab.tsx`
- Lines: 206
- Role: Inference: Ink/React UI surface for components/permissions/rules.
- Public surface: line 19 `RecentDenialsTab`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | type | `Props` |
| 19 | 0 | export function | `RecentDenialsTab` |
| 198 | 0 | function | `_temp3` |
| 201 | 0 | function | `_temp2` |
| 204 | 0 | function | `_temp` |

### `components/permissions/rules/RemoveWorkspaceDirectory.tsx`

- Source: `restored-src/src/components/permissions/rules/RemoveWorkspaceDirectory.tsx`
- Lines: 109
- Role: Inference: Ink/React UI surface for components/permissions/rules.
- Public surface: line 16 `RemoveWorkspaceDirectory`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | type | `Props` |
| 11 | 1 | object function property | `onRemove` |
| 12 | 1 | object function property | `onCancel` |
| 14 | 1 | object function property | `setPermissionContext` |
| 16 | 0 | export function | `RemoveWorkspaceDirectory` |

### `components/permissions/rules/WorkspaceTab.tsx`

- Source: `restored-src/src/components/permissions/rules/WorkspaceTab.tsx`
- Lines: 149
- Role: Inference: Ink/React UI surface for components/permissions/rules.
- Public surface: line 25 `WorkspaceTab`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | type | `Props` |
| 16 | 1 | object function property | `onRequestAddDirectory` |
| 17 | 1 | object function property | `onRequestRemoveDirectory` |
| 20 | 0 | type | `DirectoryItem` |
| 25 | 0 | export function | `WorkspaceTab` |
| 137 | 0 | function | `_temp2` |
| 143 | 0 | function | `_temp` |

### `components/permissions/SandboxPermissionRequest.tsx`

- Source: `restored-src/src/components/permissions/SandboxPermissionRequest.tsx`
- Lines: 162
- Role: Inference: Ink/React UI surface for components/permissions.
- Public surface: line 8 `SandboxPermissionRequestProps`; line 15 `SandboxPermissionRequest`
- Internal dependencies: `relative` (3), `ink.js` (1), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | export type | `SandboxPermissionRequestProps` |
| 15 | 0 | export function | `SandboxPermissionRequest` |

### `components/permissions/SedEditPermissionRequest/SedEditPermissionRequest.tsx`

- Source: `restored-src/src/components/permissions/SedEditPermissionRequest/SedEditPermissionRequest.tsx`
- Lines: 229
- Role: Inference: Ink/React UI surface for components/permissions/SedEditPermissionRequest.
- Public surface: line 21 `SedEditPermissionRequest`
- Internal dependencies: `relative` (5), `utils` (4), `components` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | type | `SedEditPermissionRequestProps` |
| 17 | 0 | type | `FileReadResult` |
| 21 | 0 | export function | `SedEditPermissionRequest` |
| 70 | 0 | function | `_temp` |
| 79 | 0 | function | `SedEditPermissionRequestInner` |

### `components/permissions/shellPermissionHelpers.tsx`

- Source: `restored-src/src/components/permissions/shellPermissionHelpers.tsx`
- Lines: 163
- Role: Inference: Ink/React UI surface for components/permissions.
- Public surface: line 65 `generateShellSuggestionsLabel`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | function | `commandListDisplay` |
| 24 | 0 | function | `commandListDisplayTruncated` |
| 32 | 0 | function | `formatPathList` |
| 65 | 0 | export function | `generateShellSuggestionsLabel` |

### `components/permissions/SkillPermissionRequest/SkillPermissionRequest.tsx`

- Source: `restored-src/src/components/permissions/SkillPermissionRequest/SkillPermissionRequest.tsx`
- Lines: 368
- Role: Inference: Ink/React UI surface for components/permissions/SkillPermissionRequest.
- Public surface: line 18 `SkillPermissionRequest`
- Internal dependencies: `relative` (13), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 17 | 0 | type | `SkillOptionValue` |
| 18 | 0 | export function | `SkillPermissionRequest` |
| 361 | 0 | function | `_temp` |

### `components/permissions/useShellPermissionFeedback.ts`

- Source: `restored-src/src/components/permissions/useShellPermissionFeedback.ts`
- Lines: 148
- Role: Inference: React component or UI helper for components/permissions.
- Public surface: line 16 `useShellPermissionFeedback`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 1 | type | `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS` |
| 16 | 0 | export function | `useShellPermissionFeedback` |
| 23 | 1 | object function property | `onDone` |
| 24 | 1 | object function property | `onReject` |
| 33 | 1 | object function property | `setAcceptFeedback` |
| 34 | 1 | object function property | `setRejectFeedback` |
| 36 | 1 | object function property | `handleInputModeToggle` |
| 37 | 1 | object function property | `handleReject` |
| 38 | 1 | object function property | `handleFocus` |
| 51 | 1 | function | `handleInputModeToggle` |
| 82 | 1 | function | `handleReject` |
| 118 | 1 | function | `handleFocus` |

### `components/permissions/utils.ts`

- Source: `restored-src/src/components/permissions/utils.ts`
- Lines: 25
- Role: Inference: React component or UI helper for components/permissions.
- Public surface: line 5 `logUnaryPermissionEvent`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | export function | `logUnaryPermissionEvent` |

### `components/permissions/WebFetchPermissionRequest/WebFetchPermissionRequest.tsx`

- Source: `restored-src/src/components/permissions/WebFetchPermissionRequest/WebFetchPermissionRequest.tsx`
- Lines: 257
- Role: Inference: Ink/React UI surface for components/permissions/WebFetchPermissionRequest.
- Public surface: line 29 `WebFetchPermissionRequest`
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | function | `inputToPermissionRuleContent` |
| 29 | 0 | export function | `WebFetchPermissionRequest` |

### `components/permissions/WorkerBadge.tsx`

- Source: `restored-src/src/components/permissions/WorkerBadge.tsx`
- Lines: 48
- Role: Inference: Ink/React UI surface for components/permissions.
- Public surface: line 6 `WorkerBadgeProps`; line 15 `WorkerBadge`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | export type | `WorkerBadgeProps` |
| 15 | 0 | export function | `WorkerBadge` |

### `components/permissions/WorkerPendingPermission.tsx`

- Source: `restored-src/src/components/permissions/WorkerPendingPermission.tsx`
- Lines: 104
- Role: Inference: Ink/React UI surface for components/permissions.
- Public surface: line 16 `WorkerPendingPermission`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | type | `Props` |
| 16 | 0 | export function | `WorkerPendingPermission` |

### `components/PrBadge.tsx`

- Source: `restored-src/src/components/PrBadge.tsx`
- Lines: 96
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 11 `PrBadge`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | type | `Props` |
| 11 | 0 | export function | `PrBadge` |
| 83 | 0 | function | `getPrStatusColor` |

### `components/PressEnterToContinue.tsx`

- Source: `restored-src/src/components/PressEnterToContinue.tsx`
- Lines: 14
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 4 `PressEnterToContinue`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export function | `PressEnterToContinue` |

### `components/PromptInput/HistorySearchInput.tsx`

- Source: `restored-src/src/components/PromptInput/HistorySearchInput.tsx`
- Lines: 50
- Role: Inference: Ink/React UI surface for components/PromptInput.
- Public surface: line 50 `default`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | type | `Props` |
| 8 | 1 | object function property | `onChange` |
| 11 | 0 | function | `HistorySearchInput` |
| 49 | 0 | function | `_temp` |
| 50 | 0 | export default | `default` |

### `components/PromptInput/inputModes.ts`

- Source: `restored-src/src/components/PromptInput/inputModes.ts`
- Lines: 33
- Role: Inference: React component or UI helper for components/PromptInput.
- Public surface: line 4 `prependModeCharacterToInput`; line 16 `getModeFromInput`; line 23 `getValueFromInput`; line 31 `isInputModeCharacter`
- Internal dependencies: `hooks` (1), `types` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export function | `prependModeCharacterToInput` |
| 16 | 0 | export function | `getModeFromInput` |
| 23 | 0 | export function | `getValueFromInput` |
| 31 | 0 | export function | `isInputModeCharacter` |

### `components/PromptInput/inputPaste.ts`

- Source: `restored-src/src/components/PromptInput/inputPaste.ts`
- Lines: 90
- Role: Inference: React component or UI helper for components/PromptInput.
- Public surface: line 20 `maybeTruncateMessageForInput`; line 61 `maybeTruncateInput`
- Internal dependencies: `history.js` (1), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | constant | `TRUNCATION_THRESHOLD` |
| 5 | 0 | constant | `PREVIEW_LENGTH` |
| 7 | 0 | type | `TruncatedMessage` |
| 20 | 0 | export function | `maybeTruncateMessageForInput` |
| 57 | 0 | function | `formatTruncatedTextRef` |
| 61 | 0 | export function | `maybeTruncateInput` |

### `components/PromptInput/IssueFlagBanner.tsx`

- Source: `restored-src/src/components/PromptInput/IssueFlagBanner.tsx`
- Lines: 11
- Role: Inference: Ink/React UI surface for components/PromptInput.
- Public surface: line 9 `IssueFlagBanner`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | export function | `IssueFlagBanner` |

### `components/PromptInput/Notifications.tsx`

- Source: `restored-src/src/components/PromptInput/Notifications.tsx`
- Lines: 331
- Role: Inference: Ink/React UI surface for components/PromptInput.
- Public surface: line 40 `FOOTER_TEMPORARY_STATUS_TIMEOUT`; line 55 `Notifications`
- Internal dependencies: `relative` (28), `context` (1), `services` (1), `state` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 37 | 0 | constant | `VoiceIndicator` |
| 40 | 0 | export constant | `FOOTER_TEMPORARY_STATUS_TIMEOUT` |
| 41 | 0 | type | `Props` |
| 48 | 1 | object function property | `onAutoUpdaterResult` |
| 49 | 1 | object function property | `onChangeIsUpdating` |
| 55 | 0 | export function | `Notifications` |
| 210 | 0 | function | `_temp2` |
| 213 | 0 | function | `_temp` |
| 216 | 0 | function | `NotificationContent` |
| 271 | 1 | interface/type method signature | `useVoiceState` |
| 276 | 1 | interface/type method signature | `useVoiceState` |
| 279 | 1 | interface/type method signature | `useAppState` |

### `components/PromptInput/PromptInput.tsx`

- Source: `restored-src/src/components/PromptInput/PromptInput.tsx`
- Lines: 2338
- Role: Inference: Ink/React UI surface for components/PromptInput.
- Public surface: line 2338 `default`
- Internal dependencies: `relative` (109), `hooks` (2), `state` (2), `utils` (2), `context` (1), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 124 | 0 | type | `Props` |
| 128 | 1 | object function property | `setToolPermissionContext` |
| 135 | 1 | object function property | `onAutoUpdaterResult` |
| 138 | 1 | object function property | `onInputChange` |
| 140 | 1 | object function property | `onModeChange` |
| 192 | 0 | constant | `PROMPT_FOOTER_LINES` |
| 193 | 0 | constant | `MIN_INPUT_VIEWPORT_LINES` |
| 194 | 0 | function | `PromptInput` |
| 1986 | 1 | interface/type method signature | `useAppState` |
| 2303 | 0 | function | `getInitialPasteId` |
| 2328 | 0 | function | `buildBorderText` |
| 2338 | 0 | export default | `default` |

### `components/PromptInput/PromptInputFooter.tsx`

- Source: `restored-src/src/components/PromptInput/PromptInputFooter.tsx`
- Lines: 190
- Role: Inference: Ink/React UI surface for components/PromptInput.
- Public surface: line 153 `default`
- Internal dependencies: `relative` (22)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 26 | 0 | type | `Props` |
| 38 | 1 | object function property | `onAutoUpdaterResult` |
| 39 | 1 | object function property | `onChangeIsUpdating` |
| 59 | 1 | object function property | `setHistoryQuery` |
| 63 | 0 | function | `PromptInputFooter` |
| 153 | 0 | export default | `default` |
| 154 | 0 | type | `BridgeStatusProps` |
| 157 | 0 | function | `BridgeStatusIndicator` |

### `components/PromptInput/PromptInputFooterLeftSide.tsx`

- Source: `restored-src/src/components/PromptInput/PromptInputFooterLeftSide.tsx`
- Lines: 516
- Role: Inference: Ink/React UI surface for components/PromptInput.
- Public surface: line 127 `PromptInputFooterLeftSide`
- Internal dependencies: `relative` (34), `state` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | constant | `coordinatorModule` |
| 47 | 0 | constant | `proactiveModule` |
| 49 | 0 | function constant | `NO_OP_SUBSCRIBE` |
| 50 | 0 | function constant | `NULL` |
| 51 | 0 | constant | `MAX_VOICE_HINT_SHOWS` |
| 52 | 0 | type | `Props` |
| 74 | 0 | function | `ProactiveCountdown` |
| 127 | 0 | export function | `PromptInputFooterLeftSide` |
| 226 | 0 | type | `ModeIndicatorProps` |
| 237 | 0 | function | `ModeIndicator` |
| 484 | 0 | function | `getSpinnerHintParts` |
| 514 | 0 | function | `isPrStatusEnabled` |

### `components/PromptInput/PromptInputFooterSuggestions.tsx`

- Source: `restored-src/src/components/PromptInput/PromptInputFooterSuggestions.tsx`
- Lines: 292
- Role: Inference: Ink/React UI surface for components/PromptInput.
- Public surface: line 9 `SuggestionItem`; line 17 `SuggestionType`; line 18 `OVERLAY_MAX_ITEMS`; line 213 `PromptInputFooterSuggestions`; line 292 `default`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | export type | `SuggestionItem` |
| 17 | 0 | export type | `SuggestionType` |
| 18 | 0 | export constant | `OVERLAY_MAX_ITEMS` |
| 24 | 0 | function | `getIcon` |
| 34 | 0 | function | `isUnifiedSuggestion` |
| 37 | 0 | constant | `SuggestionItemRow` |
| 202 | 0 | type | `Props` |
| 213 | 0 | export function | `PromptInputFooterSuggestions` |
| 289 | 0 | function | `_temp` |
| 292 | 0 | export default | `default` |

### `components/PromptInput/PromptInputHelpMenu.tsx`

- Source: `restored-src/src/components/PromptInput/PromptInputHelpMenu.tsx`
- Lines: 357
- Role: Inference: Ink/React UI surface for components/PromptInput.
- Public surface: line 22 `PromptInputHelpMenu`
- Internal dependencies: `relative` (5), `ink.js` (1), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | function | `formatShortcut` |
| 16 | 0 | type | `Props` |
| 22 | 0 | export function | `PromptInputHelpMenu` |

### `components/PromptInput/PromptInputModeIndicator.tsx`

- Source: `restored-src/src/components/PromptInput/PromptInputModeIndicator.tsx`
- Lines: 92
- Role: Inference: Ink/React UI surface for components/PromptInput.
- Public surface: line 63 `PromptInputModeIndicator`
- Internal dependencies: `utils` (2), `ink.js` (1), `relative` (1), `tools` (1), `types` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | type | `Props` |
| 21 | 0 | function | `getTeammateThemeColor` |
| 34 | 0 | type | `PromptCharProps` |
| 44 | 0 | function | `PromptChar` |
| 63 | 0 | export function | `PromptInputModeIndicator` |

### `components/PromptInput/PromptInputQueuedCommands.tsx`

- Source: `restored-src/src/components/PromptInput/PromptInputQueuedCommands.tsx`
- Lines: 116
- Role: Inference: Ink/React UI surface for components/PromptInput.
- Public surface: line 116 `PromptInputQueuedCommands`
- Internal dependencies: `relative` (8), `ink.js` (1), `state` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | constant | `EMPTY_SET` |
| 20 | 0 | function | `isIdleNotification` |
| 30 | 0 | constant | `MAX_VISIBLE_NOTIFICATIONS` |
| 35 | 0 | function | `createOverflowNotificationMessage` |
| 47 | 0 | function | `processQueuedCommands` |
| 71 | 0 | function | `PromptInputQueuedCommandsImpl` |
| 80 | 1 | interface/type method signature | `useAppState` |
| 116 | 0 | export constant | `PromptInputQueuedCommands` |

### `components/PromptInput/PromptInputStashNotice.tsx`

- Source: `restored-src/src/components/PromptInput/PromptInputStashNotice.tsx`
- Lines: 24
- Role: Inference: Ink/React UI surface for components/PromptInput.
- Public surface: line 8 `PromptInputStashNotice`
- Internal dependencies: `ink.js` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | type | `Props` |
| 8 | 0 | export function | `PromptInputStashNotice` |

### `components/PromptInput/SandboxPromptFooterHint.tsx`

- Source: `restored-src/src/components/PromptInput/SandboxPromptFooterHint.tsx`
- Lines: 63
- Role: Inference: Ink/React UI surface for components/PromptInput.
- Public surface: line 7 `SandboxPromptFooterHint`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | export function | `SandboxPromptFooterHint` |

### `components/PromptInput/ShimmeredInput.tsx`

- Source: `restored-src/src/components/PromptInput/ShimmeredInput.tsx`
- Lines: 142
- Role: Inference: Ink/React UI surface for components/PromptInput.
- Public surface: line 15 `HighlightedInput`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | type | `Props` |
| 10 | 0 | type | `LinePart` |
| 15 | 0 | export function | `HighlightedInput` |
| 140 | 0 | function | `_temp` |

### `components/PromptInput/useMaybeTruncateInput.ts`

- Source: `restored-src/src/components/PromptInput/useMaybeTruncateInput.ts`
- Lines: 58
- Role: Inference: React component or UI helper for components/PromptInput.
- Public surface: line 13 `useMaybeTruncateInput`
- Internal dependencies: `relative` (1), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | type | `Props` |
| 8 | 1 | object function property | `onInputChange` |
| 9 | 1 | object function property | `setCursorOffset` |
| 10 | 1 | object function property | `setPastedContents` |
| 13 | 0 | export function | `useMaybeTruncateInput` |
| 25 | 1 | method/function body | `useEffect` |
| 53 | 1 | method/function body | `useEffect` |

### `components/PromptInput/usePromptInputPlaceholder.ts`

- Source: `restored-src/src/components/PromptInput/usePromptInputPlaceholder.ts`
- Lines: 76
- Role: Inference: React component or UI helper for components/PromptInput.
- Public surface: line 25 `usePromptInputPlaceholder`
- Internal dependencies: `utils` (3), `hooks` (1), `relative` (1), `state` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | constant | `proactiveModule` |
| 16 | 0 | type | `Props` |
| 22 | 0 | constant | `NUM_TIMES_QUEUE_HINT_SHOWN` |
| 23 | 0 | constant | `MAX_TEAMMATE_NAME_LENGTH` |
| 25 | 0 | export function | `usePromptInputPlaceholder` |

### `components/PromptInput/useShowFastIconHint.ts`

- Source: `restored-src/src/components/PromptInput/useShowFastIconHint.ts`
- Lines: 31
- Role: Inference: React component or UI helper for components/PromptInput.
- Public surface: line 11 `useShowFastIconHint`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | constant | `HINT_DISPLAY_DURATION_MS` |
| 5 | 0 | constant | `hasShownThisSession` |
| 11 | 0 | export function | `useShowFastIconHint` |
| 14 | 1 | method/function body | `useEffect` |

### `components/PromptInput/useSwarmBanner.ts`

- Source: `restored-src/src/components/PromptInput/useSwarmBanner.ts`
- Lines: 155
- Role: Inference: React component or UI helper for components/PromptInput.
- Public surface: line 44 `useSwarmBanner`
- Internal dependencies: `relative` (10)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 1 | type | `AgentColorName` |
| 29 | 0 | type | `SwarmBannerInfo` |
| 44 | 0 | export function | `useSwarmBanner` |
| 148 | 0 | function | `toThemeColor` |

### `components/PromptInput/utils.ts`

- Source: `restored-src/src/components/PromptInput/utils.ts`
- Lines: 60
- Role: Inference: React component or UI helper for components/PromptInput.
- Public surface: line 12 `isVimModeEnabled`; line 17 `getNewlineInstructions`; line 39 `isNonSpacePrintable`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | export function | `isVimModeEnabled` |
| 17 | 0 | export function | `getNewlineInstructions` |
| 39 | 0 | export function | `isNonSpacePrintable` |

### `components/PromptInput/VoiceIndicator.tsx`

- Source: `restored-src/src/components/PromptInput/VoiceIndicator.tsx`
- Lines: 136
- Role: Inference: Ink/React UI surface for components/PromptInput.
- Public surface: line 24 `VoiceIndicator`; line 78 `VoiceWarmupHint`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | type | `Props` |
| 12 | 0 | constant | `PROCESSING_DIM` |
| 17 | 0 | constant | `PROCESSING_BRIGHT` |
| 22 | 0 | constant | `PULSE_PERIOD_S` |
| 24 | 0 | export function | `VoiceIndicator` |
| 39 | 0 | function | `VoiceIndicatorImpl` |
| 78 | 0 | export function | `VoiceWarmupHint` |
| 92 | 0 | function | `ProcessingShimmer` |
| 108 | 1 | function constant | `opacity` |

### `components/QuickOpenDialog.tsx`

- Source: `restored-src/src/components/QuickOpenDialog.tsx`
- Lines: 243
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 28 `QuickOpenDialog`
- Internal dependencies: `relative` (12)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 17 | 0 | type | `Props` |
| 18 | 1 | object function property | `onDone` |
| 19 | 1 | object function property | `onInsert` |
| 21 | 0 | constant | `VISIBLE_RESULTS` |
| 22 | 0 | constant | `PREVIEW_LINES` |
| 28 | 0 | export function | `QuickOpenDialog` |
| 226 | 0 | function | `_temp6` |
| 229 | 0 | function | `_temp5` |
| 232 | 0 | function | `_temp4` |
| 235 | 0 | function | `_temp3` |
| 238 | 0 | function | `_temp2` |
| 241 | 0 | function | `_temp` |

### `components/RemoteCallout.tsx`

- Source: `restored-src/src/components/RemoteCallout.tsx`
- Lines: 75
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 13 `RemoteCallout`; line 68 `shouldShowRemoteCallout`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | type | `RemoteCalloutSelection` |
| 10 | 0 | type | `Props` |
| 11 | 1 | object function property | `onDone` |
| 13 | 0 | export function | `RemoteCallout` |
| 23 | 1 | method/function body | `useEffect` |
| 68 | 0 | export function | `shouldShowRemoteCallout` |

### `components/RemoteEnvironmentDialog.tsx`

- Source: `restored-src/src/components/RemoteEnvironmentDialog.tsx`
- Lines: 339
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 26 `RemoteEnvironmentDialog`
- Internal dependencies: `relative` (14)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 20 | 0 | constant | `DIALOG_TITLE` |
| 21 | 0 | constant | `SETUP_HINT` |
| 22 | 0 | type | `Props` |
| 23 | 1 | object function property | `onDone` |
| 25 | 0 | type | `LoadingState` |
| 26 | 0 | export function | `RemoteEnvironmentDialog` |
| 48 | 3 | async function constant | `fetchInfo` |
| 193 | 0 | function | `EnvironmentLabel` |
| 225 | 0 | function | `SingleEnvironmentContent` |
| 260 | 0 | function | `MultipleEnvironmentsContent` |
| 334 | 0 | function | `_temp` |

### `components/ResumeTask.tsx`

- Source: `restored-src/src/components/ResumeTask.tsx`
- Lines: 267
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 25 `ResumeTask`
- Internal dependencies: `relative` (12), `hooks` (1), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 17 | 0 | type | `Props` |
| 18 | 1 | object function property | `onSelect` |
| 19 | 1 | object function property | `onCancel` |
| 22 | 0 | type | `LoadErrorType` |
| 23 | 0 | constant | `UPDATED_STRING` |
| 24 | 0 | constant | `SPACE_BETWEEN_TABLE_COLUMNS` |
| 25 | 0 | export function | `ResumeTask` |
| 81 | 1 | function constant | `handleRetry` |
| 90 | 1 | method/function body | `useInput` |
| 227 | 0 | function | `determineErrorType` |
| 244 | 0 | function | `renderErrorSpecificGuidance` |

### `components/sandbox/SandboxConfigTab.tsx`

- Source: `restored-src/src/components/sandbox/SandboxConfigTab.tsx`
- Lines: 44
- Role: Inference: Ink/React UI surface for components/sandbox.
- Public surface: line 5 `SandboxConfigTab`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | export function | `SandboxConfigTab` |
| 42 | 0 | function | `_temp` |

### `components/sandbox/SandboxDependenciesTab.tsx`

- Source: `restored-src/src/components/sandbox/SandboxDependenciesTab.tsx`
- Lines: 119
- Role: Inference: Ink/React UI surface for components/sandbox.
- Public surface: line 9 `SandboxDependenciesTab`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | type | `Props` |
| 9 | 0 | export function | `SandboxDependenciesTab` |

### `components/sandbox/SandboxDoctorSection.tsx`

- Source: `restored-src/src/components/sandbox/SandboxDoctorSection.tsx`
- Lines: 45
- Role: Inference: Ink/React UI surface for components/sandbox.
- Public surface: line 5 `SandboxDoctorSection`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | export function | `SandboxDoctorSection` |
| 40 | 0 | function | `_temp2` |
| 43 | 0 | function | `_temp` |

### `components/sandbox/SandboxOverridesTab.tsx`

- Source: `restored-src/src/components/sandbox/SandboxOverridesTab.tsx`
- Lines: 192
- Role: Inference: Ink/React UI surface for components/sandbox.
- Public surface: line 14 `SandboxOverridesTab`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | type | `Props` |
| 13 | 0 | type | `OverrideMode` |
| 14 | 0 | export function | `SandboxOverridesTab` |
| 63 | 0 | function | `OverridesSelect` |

### `components/sandbox/SandboxSettings.tsx`

- Source: `restored-src/src/components/sandbox/SandboxSettings.tsx`
- Lines: 295
- Role: Inference: Ink/React UI surface for components/sandbox.
- Public surface: line 22 `SandboxSettings`
- Internal dependencies: `relative` (11)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | type | `Props` |
| 21 | 0 | type | `SandboxMode` |
| 22 | 0 | export function | `SandboxSettings` |
| 42 | 1 | function constant | `getCurrentMode` |
| 222 | 0 | function | `SandboxModeTab` |

### `components/SandboxViolationExpandedView.tsx`

- Source: `restored-src/src/components/SandboxViolationExpandedView.tsx`
- Lines: 98
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 20 `SandboxViolationExpandedView`
- Internal dependencies: `relative` (2), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | function | `formatTime` |
| 20 | 0 | export function | `SandboxViolationExpandedView` |
| 96 | 0 | function | `_temp` |

### `components/ScrollKeybindingHandler.tsx`

- Source: `restored-src/src/components/ScrollKeybindingHandler.tsx`
- Lines: 1011
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 115 `shouldClearSelectionOnKey`; line 132 `selectionFocusMoveForKey`; line 142 `WheelAccelState`; line 176 `computeWheelStep`; line 305 `readScrollSpeedBase`; line 314 `initWheelAccel`; line 359 `ScrollKeybindingHandler`; line 810 `dragScrollDirection`; line 834 `jumpBy`; line 873 `scrollUp`; line 883 `ModalPagerAction`; line 900 `modalPagerAction`; plus 1 more
- Internal dependencies: `relative` (10)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 115 | 0 | export function | `shouldClearSelectionOnKey` |
| 132 | 0 | export function | `selectionFocusMoveForKey` |
| 142 | 0 | export type | `WheelAccelState` |
| 176 | 0 | export function | `computeWheelStep` |
| 305 | 0 | export function | `readScrollSpeedBase` |
| 314 | 0 | export function | `initWheelAccel` |
| 359 | 0 | export function | `ScrollKeybindingHandler` |
| 810 | 0 | export function | `dragScrollDirection` |
| 834 | 0 | export function | `jumpBy` |
| 873 | 0 | export function | `scrollUp` |
| 883 | 0 | export type | `ModalPagerAction` |
| 900 | 0 | export function | `modalPagerAction` |

### `components/SearchBox.tsx`

- Source: `restored-src/src/components/SearchBox.tsx`
- Lines: 71
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 14 `SearchBox`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | type | `Props` |
| 14 | 0 | export function | `SearchBox` |

### `components/SentryErrorBoundary.ts`

- Source: `restored-src/src/components/SentryErrorBoundary.ts`
- Lines: 28
- Role: Inference: React component or UI helper for components.
- Public surface: line 11 `SentryErrorBoundary`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 3 | 0 | interface | `Props` |
| 7 | 0 | interface | `State` |
| 11 | 0 | export class | `SentryErrorBoundary` |
| 12 | 1 | method/function body | `constructor` |
| 17 | 1 | method/function body | `getDerivedStateFromError` |
| 21 | 1 | method/function body | `render` |

### `components/SessionBackgroundHint.tsx`

- Source: `restored-src/src/components/SessionBackgroundHint.tsx`
- Lines: 107
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 27 `SessionBackgroundHint`
- Internal dependencies: `relative` (10)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | type | `Props` |
| 15 | 1 | object function property | `onBackgroundSession` |
| 27 | 0 | export function | `SessionBackgroundHint` |
| 101 | 0 | function | `_temp2` |
| 107 | 0 | function | `_temp` |

### `components/SessionPreview.tsx`

- Source: `restored-src/src/components/SessionPreview.tsx`
- Lines: 193
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 20 `SessionPreview`
- Internal dependencies: `relative` (11)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | type | `Props` |
| 17 | 1 | object function property | `onExit` |
| 18 | 1 | object function property | `onSelect` |
| 20 | 0 | export function | `SessionPreview` |

### `components/Settings/Config.tsx`

- Source: `restored-src/src/components/Settings/Config.tsx`
- Lines: 1821
- Role: Inference: Ink/React UI surface for components/Settings.
- Public surface: line 85 `Config`
- Internal dependencies: `relative` (39), `utils` (2), `constants` (1), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 51 | 0 | type | `Props` |
| 56 | 1 | object function property | `setTabsHidden` |
| 60 | 0 | type | `SettingBase` |
| 68 | 0 | type | `Setting` |
| 70 | 1 | interface/type method signature | `onChange` |
| 75 | 1 | interface/type method signature | `onChange` |
| 81 | 1 | interface/type method signature | `onChange` |
| 84 | 0 | type | `SubMenu` |
| 85 | 0 | export function | `Config` |
| 1738 | 0 | function | `teammateModelDisplayString` |
| 1745 | 0 | constant | `THEME_LABELS` |
| 1754 | 0 | function | `NotifChannelLabel` |

### `components/Settings/Settings.tsx`

- Source: `restored-src/src/components/Settings/Settings.tsx`
- Lines: 136
- Role: Inference: React component or UI helper for components/Settings.
- Public surface: line 22 `Settings`
- Internal dependencies: `relative` (10)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | type | `Props` |
| 22 | 0 | export function | `Settings` |
| 131 | 0 | function | `_temp2` |
| 134 | 0 | function | `_temp` |

### `components/Settings/Status.tsx`

- Source: `restored-src/src/components/Settings/Status.tsx`
- Lines: 240
- Role: Inference: Ink/React UI surface for components/Settings.
- Public surface: line 54 `buildDiagnostics`; line 102 `Status`
- Internal dependencies: `relative` (10)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | type | `Props` |
| 19 | 0 | function | `buildPrimarySection` |
| 37 | 0 | function | `buildSecondarySection` |
| 54 | 0 | export async function | `buildDiagnostics` |
| 57 | 0 | function | `PropertyValue` |
| 102 | 0 | export function | `Status` |
| 188 | 0 | function | `_temp4` |
| 191 | 0 | function | `_temp3` |
| 198 | 0 | function | `_temp2` |
| 201 | 0 | function | `_temp` |
| 204 | 0 | function | `Diagnostics` |
| 238 | 0 | function | `_temp5` |

### `components/Settings/Usage.tsx`

- Source: `restored-src/src/components/Settings/Usage.tsx`
- Lines: 376
- Role: Inference: Ink/React UI surface for components/Settings.
- Public surface: line 174 `Usage`
- Internal dependencies: `relative` (11), `commands` (1), `cost-tracker.js` (1), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | type | `LimitBarProps` |
| 25 | 0 | function | `LimitBar` |
| 174 | 0 | export function | `Usage` |
| 202 | 1 | method/function body | `useEffect` |
| 205 | 1 | method/function body | `useKeybinding` |
| 266 | 0 | type | `ExtraUsageSectionProps` |
| 270 | 0 | constant | `EXTRA_USAGE_SECTION_TITLE` |
| 271 | 0 | function | `ExtraUsageSection` |

### `components/shell/ExpandShellOutputContext.tsx`

- Source: `restored-src/src/components/shell/ExpandShellOutputContext.tsx`
- Lines: 35
- Role: Inference: React component or UI helper for components/shell.
- Public surface: line 13 `ExpandShellOutputProvider`; line 33 `useExpandShellOutput`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | constant | `ExpandShellOutputContext` |
| 13 | 0 | export function | `ExpandShellOutputProvider` |
| 33 | 0 | export function | `useExpandShellOutput` |

### `components/shell/OutputLine.tsx`

- Source: `restored-src/src/components/shell/OutputLine.tsx`
- Lines: 117
- Role: Inference: Ink/React UI surface for components/shell.
- Public surface: line 12 `tryFormatJson`; line 33 `tryJsonFormatContent`; line 44 `linkifyUrlsInText`; line 47 `OutputLine`; line 113 `stripUnderlineAnsi`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | export function | `tryFormatJson` |
| 32 | 0 | constant | `MAX_JSON_FORMAT_LENGTH` |
| 33 | 0 | export function | `tryJsonFormatContent` |
| 43 | 0 | constant | `URL_IN_JSON` |
| 44 | 0 | export function | `linkifyUrlsInText` |
| 47 | 0 | export function | `OutputLine` |
| 113 | 0 | export function | `stripUnderlineAnsi` |

### `components/shell/ShellProgressMessage.tsx`

- Source: `restored-src/src/components/shell/ShellProgressMessage.tsx`
- Lines: 149
- Role: Inference: Ink/React UI surface for components/shell.
- Public surface: line 19 `ShellProgressMessage`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | type | `Props` |
| 19 | 0 | export function | `ShellProgressMessage` |
| 147 | 0 | function | `_temp` |

### `components/shell/ShellTimeDisplay.tsx`

- Source: `restored-src/src/components/shell/ShellTimeDisplay.tsx`
- Lines: 73
- Role: Inference: Ink/React UI surface for components/shell.
- Public surface: line 9 `ShellTimeDisplay`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | type | `Props` |
| 9 | 0 | export function | `ShellTimeDisplay` |

### `components/ShowInIDEPrompt.tsx`

- Source: `restored-src/src/components/ShowInIDEPrompt.tsx`
- Lines: 169
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 25 `ShowInIDEPrompt`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | type | `Props` |
| 13 | 1 | object function property | `onChange` |
| 19 | 1 | object function property | `setFocusedOption` |
| 20 | 1 | object function property | `onInputModeToggle` |
| 25 | 0 | export function | `ShowInIDEPrompt` |
| 148 | 1 | function constant | `t11` |

### `components/SkillImprovementSurvey.tsx`

- Source: `restored-src/src/components/SkillImprovementSurvey.tsx`
- Lines: 151
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 17 `SkillImprovementSurvey`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | type | `Props` |
| 13 | 1 | object function property | `handleSelect` |
| 15 | 1 | object function property | `setInputValue` |
| 17 | 0 | export function | `SkillImprovementSurvey` |
| 47 | 0 | type | `ViewProps` |
| 50 | 1 | object function property | `onSelect` |
| 52 | 1 | object function property | `setInputValue` |
| 56 | 0 | constant | `VALID_INPUTS` |
| 57 | 0 | function | `isValidInput` |
| 60 | 0 | function | `SkillImprovementSurveyView` |
| 149 | 0 | function | `_temp` |

### `components/skills/SkillsMenu.tsx`

- Source: `restored-src/src/components/skills/SkillsMenu.tsx`
- Lines: 236
- Role: Inference: Ink/React UI surface for components/skills.
- Public surface: line 47 `SkillsMenu`
- Internal dependencies: `relative` (9)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | type | `SkillCommand` |
| 17 | 0 | type | `SkillSource` |
| 18 | 0 | type | `Props` |
| 24 | 0 | function | `getSourceTitle` |
| 33 | 0 | function | `getSourceSubtitle` |
| 47 | 0 | export function | `SkillsMenu` |
| 225 | 0 | function | `_temp3` |
| 231 | 0 | function | `_temp2` |
| 234 | 0 | function | `_temp` |

### `components/Spinner.tsx`

- Source: `restored-src/src/components/Spinner.tsx`
- Lines: 561
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 39 `SpinnerMode`; line 62 `SpinnerWithVerb`; line 451 `BriefIdleStatus`; line 507 `Spinner`
- Internal dependencies: `relative` (28), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 39 | 0 | type re-export | `SpinnerMode` |
| 40 | 0 | constant | `DEFAULT_CHARACTERS` |
| 41 | 0 | constant | `SPINNER_FRAMES` |
| 42 | 0 | type | `Props` |
| 62 | 0 | export function | `SpinnerWithVerb` |
| 82 | 0 | function | `SpinnerWithVerbInner` |
| 312 | 0 | type | `BriefSpinnerProps` |
| 316 | 0 | function | `BriefSpinner` |
| 442 | 0 | function | `_temp6` |
| 445 | 0 | function | `_temp5` |
| 451 | 0 | export function | `BriefIdleStatus` |
| 507 | 0 | export function | `Spinner` |

### `components/Spinner/FlashingChar.tsx`

- Source: `restored-src/src/components/Spinner/FlashingChar.tsx`
- Lines: 60
- Role: Inference: Ink/React UI surface for components/Spinner.
- Public surface: line 12 `FlashingChar`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | type | `Props` |
| 12 | 0 | export function | `FlashingChar` |

### `components/Spinner/GlimmerMessage.tsx`

- Source: `restored-src/src/components/Spinner/GlimmerMessage.tsx`
- Lines: 327
- Role: Inference: Ink/React UI surface for components/Spinner.
- Public surface: line 23 `GlimmerMessage`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | type | `Props` |
| 18 | 0 | constant | `ERROR_RED` |
| 23 | 0 | export function | `GlimmerMessage` |

### `components/Spinner/index.ts`

- Source: `restored-src/src/components/Spinner/index.ts`
- Lines: 10
- Role: Inference: React component or UI helper for components/Spinner.
- Public surface: line 1 `FlashingChar`; line 2 `GlimmerMessage`; line 3 `ShimmerChar`; line 4 `SpinnerGlyph`; line 5 `SpinnerMode`; line 6 `useShimmerAnimation`; line 7 `useStalledAnimation`; line 8 `getDefaultCharacters`; line 8 `interpolateColor`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | re-export | `FlashingChar` |
| 2 | 0 | re-export | `GlimmerMessage` |
| 3 | 0 | re-export | `ShimmerChar` |
| 4 | 0 | re-export | `SpinnerGlyph` |
| 5 | 0 | type re-export | `SpinnerMode` |
| 6 | 0 | re-export | `useShimmerAnimation` |
| 7 | 0 | re-export | `useStalledAnimation` |
| 8 | 0 | re-export | `getDefaultCharacters` |

### `components/Spinner/ShimmerChar.tsx`

- Source: `restored-src/src/components/Spinner/ShimmerChar.tsx`
- Lines: 35
- Role: Inference: Ink/React UI surface for components/Spinner.
- Public surface: line 12 `ShimmerChar`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | type | `Props` |
| 12 | 0 | export function | `ShimmerChar` |

### `components/Spinner/SpinnerAnimationRow.tsx`

- Source: `restored-src/src/components/Spinner/SpinnerAnimationRow.tsx`
- Lines: 264
- Role: Inference: Ink/React UI surface for components/Spinner.
- Public surface: line 36 `SpinnerAnimationRowProps`; line 81 `SpinnerAnimationRow`
- Internal dependencies: `relative` (12)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 17 | 0 | constant | `SEP_WIDTH` |
| 18 | 0 | constant | `THINKING_BARE_WIDTH` |
| 19 | 0 | constant | `SHOW_TOKENS_AFTER_MS` |
| 24 | 0 | constant | `THINKING_INACTIVE` |
| 29 | 0 | constant | `THINKING_INACTIVE_SHIMMER` |
| 34 | 0 | constant | `THINKING_DELAY_MS` |
| 35 | 0 | constant | `THINKING_GLOW_PERIOD_S` |
| 36 | 0 | export type | `SpinnerAnimationRowProps` |
| 81 | 0 | export function | `SpinnerAnimationRow` |
| 198 | 1 | function constant | `thinkingElapsedSec` |
| 232 | 0 | function | `SpinnerModeGlyph` |

### `components/Spinner/SpinnerGlyph.tsx`

- Source: `restored-src/src/components/Spinner/SpinnerGlyph.tsx`
- Lines: 79
- Role: Inference: Ink/React UI surface for components/Spinner.
- Public surface: line 22 `SpinnerGlyph`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | constant | `DEFAULT_CHARACTERS` |
| 7 | 0 | constant | `SPINNER_FRAMES` |
| 8 | 0 | constant | `REDUCED_MOTION_DOT` |
| 9 | 0 | constant | `REDUCED_MOTION_CYCLE_MS` |
| 10 | 0 | constant | `ERROR_RED` |
| 15 | 0 | type | `Props` |
| 22 | 0 | export function | `SpinnerGlyph` |

### `components/Spinner/teammateSelectHint.ts`

- Source: `restored-src/src/components/Spinner/teammateSelectHint.ts`
- Lines: 1
- Role: Inference: React component or UI helper for components/Spinner.
- Public surface: line 1 `TEAMMATE_SELECT_HINT`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 1 | 0 | export constant | `TEAMMATE_SELECT_HINT` |

### `components/Spinner/TeammateSpinnerLine.tsx`

- Source: `restored-src/src/components/Spinner/TeammateSpinnerLine.tsx`
- Lines: 232
- Role: Inference: Ink/React UI surface for components/Spinner.
- Public surface: line 72 `TeammateSpinnerLine`
- Internal dependencies: `relative` (11)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | type | `Props` |
| 29 | 0 | function | `getMessagePreview` |
| 58 | 4 | function constant | `textLines` |
| 72 | 0 | export function | `TeammateSpinnerLine` |
| 156 | 1 | function constant | `extrasCost` |
| 160 | 1 | function constant | `activityText` |
| 172 | 1 | function constant | `renderStatus` |

### `components/Spinner/TeammateSpinnerTree.tsx`

- Source: `restored-src/src/components/Spinner/TeammateSpinnerTree.tsx`
- Lines: 271
- Role: Inference: Ink/React UI surface for components/Spinner.
- Public surface: line 21 `TeammateSpinnerTree`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | type | `Props` |
| 21 | 0 | export function | `TeammateSpinnerTree` |
| 203 | 0 | function | `_temp3` |
| 206 | 0 | function | `_temp2` |
| 209 | 0 | function | `_temp` |
| 212 | 0 | function | `HideRow` |

### `components/Spinner/useShimmerAnimation.ts`

- Source: `restored-src/src/components/Spinner/useShimmerAnimation.ts`
- Lines: 31
- Role: Inference: Ink/React UI surface for components/Spinner.
- Public surface: line 6 `useShimmerAnimation`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | export function | `useShimmerAnimation` |

### `components/Spinner/useStalledAnimation.ts`

- Source: `restored-src/src/components/Spinner/useStalledAnimation.ts`
- Lines: 75
- Role: Inference: React component or UI helper for components/Spinner.
- Public surface: line 6 `useStalledAnimation`
- Internal dependencies: No internal import groups detected.

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | export function | `useStalledAnimation` |

### `components/Spinner/utils.ts`

- Source: `restored-src/src/components/Spinner/utils.ts`
- Lines: 84
- Role: Inference: React component or UI helper for components/Spinner.
- Public surface: line 4 `getDefaultCharacters`; line 14 `interpolateColor`; line 27 `toRGBColor`; line 32 `hueToRgb`; line 70 `parseRGB`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export function | `getDefaultCharacters` |
| 14 | 0 | export function | `interpolateColor` |
| 27 | 0 | export function | `toRGBColor` |
| 32 | 0 | export function | `hueToRgb` |
| 33 | 1 | function constant | `h` |
| 36 | 1 | function constant | `c` |
| 68 | 0 | constant | `RGB_CACHE` |
| 70 | 0 | export function | `parseRGB` |

### `components/Stats.tsx`

- Source: `restored-src/src/components/Stats.tsx`
- Lines: 1227
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 82 `Stats`
- Internal dependencies: `relative` (18)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 27 | 0 | function | `formatPeakDay` |
| 34 | 0 | type | `Props` |
| 39 | 0 | type | `StatsResult` |
| 48 | 0 | constant | `DATE_RANGE_LABELS` |
| 53 | 0 | constant | `DATE_RANGE_ORDER` |
| 54 | 0 | function | `getNextDateRange` |
| 63 | 0 | function | `createAllTimeStatsPromise` |
| 82 | 0 | export function | `Stats` |
| 112 | 0 | type | `StatsContentProps` |
| 835 | 0 | type | `ModelEntryProps` |
| 931 | 0 | type | `ChartLegend` |
| 935 | 0 | type | `ChartOutput` |

### `components/StatusLine.tsx`

- Source: `restored-src/src/components/StatusLine.tsx`
- Lines: 323
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 30 `statusLineShouldDisplay`; line 135 `getLastAssistantMessageId`; line 323 `StatusLine`
- Internal dependencies: `relative` (23), `services` (1), `state` (1), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 30 | 0 | export function | `statusLineShouldDisplay` |
| 36 | 0 | function | `buildStatusLineCommandInput` |
| 128 | 0 | type | `Props` |
| 135 | 0 | export function | `getLastAssistantMessageId` |
| 138 | 0 | function | `StatusLineInner` |
| 237 | 1 | method/function body | `useEffect` |
| 251 | 1 | method/function body | `useEffect` |
| 261 | 1 | method/function body | `useEffect` |
| 294 | 1 | method/function body | `useEffect` |
| 323 | 0 | export constant | `StatusLine` |

### `components/StatusNotices.tsx`

- Source: `restored-src/src/components/StatusNotices.tsx`
- Lines: 54
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 18 `StatusNotices`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | type | `Props` |
| 18 | 0 | export function | `StatusNotices` |

### `components/StructuredDiff.tsx`

- Source: `restored-src/src/components/StructuredDiff.tsx`
- Lines: 189
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 95 `StructuredDiff`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | type | `Props` |
| 32 | 0 | type | `CachedRender` |
| 41 | 0 | constant | `RENDER_CACHE` |
| 46 | 0 | function | `computeGutterWidth` |
| 50 | 0 | function | `renderColorDiff` |
| 95 | 0 | export constant | `StructuredDiff` |

### `components/StructuredDiff/colorDiff.ts`

- Source: `restored-src/src/components/StructuredDiff/colorDiff.ts`
- Lines: 37
- Role: Inference: React component or UI helper for components/StructuredDiff.
- Public surface: line 9 `ColorModuleUnavailableReason`; line 18 `getColorModuleUnavailableReason`; line 25 `expectColorDiff`; line 29 `expectColorFile`; line 33 `getSyntaxTheme`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 1 | type | `SyntaxTheme` |
| 9 | 0 | export type | `ColorModuleUnavailableReason` |
| 18 | 0 | export function | `getColorModuleUnavailableReason` |
| 25 | 0 | export function | `expectColorDiff` |
| 29 | 0 | export function | `expectColorFile` |
| 33 | 0 | export function | `getSyntaxTheme` |

### `components/StructuredDiff/Fallback.tsx`

- Source: `restored-src/src/components/StructuredDiff/Fallback.tsx`
- Lines: 486
- Role: Inference: Ink/React UI surface for components/StructuredDiff.
- Public surface: line 58 `LineObject`; line 81 `StructuredDiffFallback`; line 125 `transformLinesToObjects`; line 153 `processAdjacentLines`; line 227 `calculateWordDiffs`; line 423 `numberDiffLines`
- Internal dependencies: `relative` (2), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 48 | 0 | interface | `DiffLine` |
| 58 | 0 | export interface | `LineObject` |
| 68 | 0 | interface | `DiffPart` |
| 73 | 0 | type | `Props` |
| 80 | 0 | constant | `CHANGE_THRESHOLD` |
| 81 | 0 | export function | `StructuredDiffFallback` |
| 122 | 0 | function | `_temp` |
| 125 | 0 | export function | `transformLinesToObjects` |
| 153 | 0 | export function | `processAdjacentLines` |
| 227 | 0 | export function | `calculateWordDiffs` |
| 237 | 0 | function | `generateWordDiffElements` |
| 423 | 0 | export function | `numberDiffLines` |

### `components/StructuredDiffList.tsx`

- Source: `restored-src/src/components/StructuredDiffList.tsx`
- Lines: 29
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 16 `StructuredDiffList`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | type | `Props` |
| 16 | 0 | export function | `StructuredDiffList` |

### `components/TagTabs.tsx`

- Source: `restored-src/src/components/TagTabs.tsx`
- Lines: 138
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 54 `TagTabs`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | constant | `ALL_TAB_LABEL` |
| 8 | 0 | constant | `TAB_PADDING` |
| 9 | 0 | constant | `HASH_PREFIX_LENGTH` |
| 10 | 0 | constant | `LEFT_ARROW_PREFIX` |
| 11 | 0 | constant | `RIGHT_HINT_WITH_COUNT_PREFIX` |
| 12 | 0 | constant | `RIGHT_HINT_SUFFIX` |
| 13 | 0 | constant | `RIGHT_HINT_NO_COUNT` |
| 14 | 0 | constant | `MAX_OVERFLOW_DIGITS` |
| 17 | 0 | constant | `LEFT_ARROW_WIDTH` |
| 18 | 0 | constant | `RIGHT_HINT_WIDTH_WITH_COUNT` |
| 20 | 0 | type | `Props` |
| 54 | 0 | export function | `TagTabs` |

### `components/TaskListV2.tsx`

- Source: `restored-src/src/components/TaskListV2.tsx`
- Lines: 377
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 30 `TaskListV2`
- Internal dependencies: `relative` (13)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 17 | 0 | type | `Props` |
| 21 | 0 | constant | `RECENT_COMPLETED_TTL_MS` |
| 22 | 0 | function | `byIdAsc` |
| 30 | 0 | export function | `TaskListV2` |
| 119 | 4 | function constant | `desc` |
| 212 | 0 | type | `TaskItemProps` |
| 220 | 0 | function | `getTaskIcon` |
| 242 | 0 | function | `TaskItem` |
| 372 | 0 | function | `_temp2` |
| 375 | 0 | function | `_temp` |

### `components/tasks/AsyncAgentDetailDialog.tsx`

- Source: `restored-src/src/components/tasks/AsyncAgentDetailDialog.tsx`
- Lines: 228
- Role: Inference: Ink/React UI surface for components/tasks.
- Public surface: line 25 `AsyncAgentDetailDialog`
- Internal dependencies: `relative` (15), `types` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 19 | 0 | type | `Props` |
| 21 | 1 | object function property | `onDone` |
| 25 | 0 | export function | `AsyncAgentDetailDialog` |

### `components/tasks/BackgroundTask.tsx`

- Source: `restored-src/src/components/tasks/BackgroundTask.tsx`
- Lines: 344
- Role: Inference: Ink/React UI surface for components/tasks.
- Public surface: line 17 `BackgroundTask`
- Internal dependencies: `relative` (4), `utils` (3), `ink.js` (1), `tasks` (1), `types` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | type | `Props` |
| 17 | 0 | export function | `BackgroundTask` |

### `components/tasks/BackgroundTasksDialog.tsx`

- Source: `restored-src/src/components/tasks/BackgroundTasksDialog.tsx`
- Lines: 651
- Role: Inference: Ink/React UI surface for components/tasks.
- Public surface: line 127 `BackgroundTasksDialog`
- Internal dependencies: `relative` (21), `tasks` (10), `state` (2), `utils` (2), `coordinator` (1), `hooks` (1), `Tool.js` (1), `types` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 43 | 0 | type | `ViewState` |
| 49 | 0 | type | `Props` |
| 56 | 0 | type | `ListItem` |
| 109 | 0 | constant | `WorkflowDetailDialog` |
| 110 | 0 | constant | `workflowTaskModule` |
| 111 | 0 | constant | `killWorkflowTask` |
| 112 | 0 | constant | `skipWorkflowAgent` |
| 113 | 0 | constant | `retryWorkflowAgent` |
| 117 | 0 | constant | `monitorMcpModule` |
| 118 | 0 | constant | `killMonitorMcp` |
| 119 | 0 | constant | `MonitorMcpDetailDialog` |
| 127 | 0 | export function | `BackgroundTasksDialog` |

### `components/tasks/BackgroundTaskStatus.tsx`

- Source: `restored-src/src/components/tasks/BackgroundTaskStatus.tsx`
- Lines: 428
- Role: Inference: Ink/React UI surface for components/tasks.
- Public surface: line 25 `BackgroundTaskStatus`
- Internal dependencies: `relative` (5), `tasks` (3), `state` (2), `hooks` (1), `ink` (1), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | type | `Props` |
| 25 | 0 | export function | `BackgroundTaskStatus` |
| 235 | 0 | function | `_temp1` |
| 239 | 0 | function | `_temp0` |
| 245 | 0 | function | `_temp9` |
| 251 | 0 | function | `_temp8` |
| 259 | 0 | function | `_temp7` |
| 262 | 0 | function | `_temp6` |
| 265 | 0 | function | `_temp5` |
| 268 | 0 | function | `_temp4` |
| 271 | 0 | function | `_temp3` |
| 280 | 0 | type | `AgentPillProps` |

### `components/tasks/DreamDetailDialog.tsx`

- Source: `restored-src/src/components/tasks/DreamDetailDialog.tsx`
- Lines: 250
- Role: Inference: Ink/React UI surface for components/tasks.
- Public surface: line 22 `DreamDetailDialog`
- Internal dependencies: `relative` (9), `types` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 13 | 0 | type | `Props` |
| 15 | 1 | object function property | `onDone` |
| 21 | 0 | constant | `VISIBLE_TURNS` |
| 22 | 0 | export function | `DreamDetailDialog` |
| 245 | 0 | function | `_temp2` |
| 248 | 0 | function | `_temp` |

### `components/tasks/InProcessTeammateDetailDialog.tsx`

- Source: `restored-src/src/components/tasks/InProcessTeammateDetailDialog.tsx`
- Lines: 265
- Role: Inference: Ink/React UI surface for components/tasks.
- Public surface: line 25 `InProcessTeammateDetailDialog`
- Internal dependencies: `relative` (14), `types` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 18 | 0 | type | `Props` |
| 20 | 1 | object function property | `onDone` |
| 25 | 0 | export function | `InProcessTeammateDetailDialog` |

### `components/tasks/RemoteSessionDetailDialog.tsx`

- Source: `restored-src/src/components/tasks/RemoteSessionDetailDialog.tsx`
- Lines: 903
- Role: Inference: Ink/React UI surface for components/tasks.
- Public surface: line 44 `formatToolUseSummary`; line 778 `RemoteSessionDetailDialog`
- Internal dependencies: `relative` (22), `entrypoints` (1), `Tool.js` (1), `types` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 30 | 0 | type | `Props` |
| 44 | 0 | export function | `formatToolUseSummary` |
| 73 | 0 | constant | `PHASE_LABEL` |
| 77 | 0 | constant | `AGENT_VERB` |
| 81 | 0 | function | `UltraplanSessionDetail` |
| 412 | 0 | constant | `STAGES` |
| 413 | 0 | constant | `STAGE_LABELS` |
| 424 | 0 | function | `StagePipeline` |
| 493 | 0 | function | `reviewCountsLine` |
| 507 | 0 | type | `MenuAction` |
| 508 | 0 | function | `ReviewSessionDetail` |
| 778 | 0 | export function | `RemoteSessionDetailDialog` |

### `components/tasks/RemoteSessionProgress.tsx`

- Source: `restored-src/src/components/tasks/RemoteSessionProgress.tsx`
- Lines: 242
- Role: Inference: Ink/React UI surface for components/tasks.
- Public surface: line 22 `formatReviewStageCounts`; line 172 `RemoteSessionProgress`
- Internal dependencies: `relative` (5), `tasks` (1), `types` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | constant | `TICK_MS` |
| 11 | 0 | type | `ReviewStage` |
| 22 | 0 | export function | `formatReviewStageCounts` |
| 43 | 0 | function | `RainbowText` |
| 76 | 0 | function | `useSmoothCount` |
| 87 | 0 | function | `ReviewRainbowLine` |
| 172 | 0 | export function | `RemoteSessionProgress` |
| 240 | 0 | function | `_temp` |

### `components/tasks/renderToolActivity.tsx`

- Source: `restored-src/src/components/tasks/renderToolActivity.tsx`
- Lines: 32
- Role: Inference: Ink/React UI surface for components/tasks.
- Public surface: line 7 `renderToolActivity`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | export function | `renderToolActivity` |

### `components/tasks/ShellDetailDialog.tsx`

- Source: `restored-src/src/components/tasks/ShellDetailDialog.tsx`
- Lines: 403
- Role: Inference: Ink/React UI surface for components/tasks.
- Public surface: line 49 `ShellDetailDialog`
- Internal dependencies: `relative` (12), `types` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | type | `Props` |
| 24 | 0 | constant | `SHELL_DETAIL_TAIL_BYTES` |
| 25 | 0 | type | `TaskOutputResult` |
| 34 | 0 | async function | `getTaskOutput` |
| 49 | 0 | export function | `ShellDetailDialog` |
| 297 | 0 | function | `_temp` |
| 300 | 0 | type | `ShellOutputContentProps` |
| 304 | 0 | function | `ShellOutputContent` |
| 401 | 0 | function | `_temp2` |

### `components/tasks/ShellProgress.tsx`

- Source: `restored-src/src/components/tasks/ShellProgress.tsx`
- Lines: 86
- Role: Inference: Ink/React UI surface for components/tasks.
- Public surface: line 13 `TaskStatusText`; line 34 `ShellProgress`
- Internal dependencies: `ink.js` (1), `Task.js` (1), `tasks` (1), `types` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | type | `TaskStatusTextProps` |
| 13 | 0 | export function | `TaskStatusText` |
| 34 | 0 | export function | `ShellProgress` |

### `components/tasks/taskStatusUtils.tsx`

- Source: `restored-src/src/components/tasks/taskStatusUtils.tsx`
- Lines: 106
- Role: Inference: React component or UI helper for components/tasks.
- Public surface: line 16 `isTerminalStatus`; line 23 `getTaskStatusIcon`; line 50 `getTaskStatusColor`; line 77 `describeTeammateActivity`; line 93 `shouldHideTasksFooter`
- Internal dependencies: `tasks` (3), `Task.js` (1), `types` (1), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | export function | `isTerminalStatus` |
| 23 | 0 | export function | `getTaskStatusIcon` |
| 50 | 0 | export function | `getTaskStatusColor` |
| 77 | 0 | export function | `describeTeammateActivity` |
| 93 | 0 | export function | `shouldHideTasksFooter` |

### `components/TeammateViewHeader.tsx`

- Source: `restored-src/src/components/TeammateViewHeader.tsx`
- Lines: 81
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 14 `TeammateViewHeader`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 14 | 0 | export function | `TeammateViewHeader` |
| 79 | 0 | function | `_temp` |

### `components/teams/TeamsDialog.tsx`

- Source: `restored-src/src/components/teams/TeamsDialog.tsx`
- Lines: 714
- Role: Inference: Ink/React UI surface for components/teams.
- Public surface: line 48 `TeamsDialog`
- Internal dependencies: `relative` (24)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 32 | 0 | type | `Props` |
| 36 | 0 | type | `DialogLevel` |
| 48 | 0 | export function | `TeamsDialog` |
| 237 | 0 | type | `TeamDetailViewProps` |
| 243 | 0 | function | `TeamDetailView` |
| 294 | 0 | type | `TeammateListItemProps` |
| 298 | 0 | function | `TeammateListItem` |
| 372 | 0 | type | `TeammateDetailViewProps` |
| 377 | 0 | function | `TeammateDetailView` |
| 541 | 0 | function | `_temp2` |
| 544 | 0 | function | `_temp` |
| 547 | 0 | async function | `killTeammate` |

### `components/teams/TeamStatus.tsx`

- Source: `restored-src/src/components/teams/TeamStatus.tsx`
- Lines: 79
- Role: Inference: Ink/React UI surface for components/teams.
- Public surface: line 14 `TeamStatus`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | type | `Props` |
| 14 | 0 | export function | `TeamStatus` |
| 74 | 0 | function | `_temp2` |
| 77 | 0 | function | `_temp` |

### `components/TeleportError.tsx`

- Source: `restored-src/src/components/TeleportError.tsx`
- Lines: 188
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 10 `TeleportLocalErrorType`; line 21 `TeleportError`; line 178 `getTeleportErrors`
- Internal dependencies: `relative` (5), `utils` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | export type | `TeleportLocalErrorType` |
| 11 | 0 | type | `TeleportErrorProps` |
| 12 | 1 | object function property | `onComplete` |
| 20 | 0 | constant | `EMPTY_ERRORS_TO_IGNORE` |
| 21 | 0 | export function | `TeleportError` |
| 175 | 0 | function | `_temp` |
| 178 | 0 | export async function | `getTeleportErrors` |

### `components/TeleportProgress.tsx`

- Source: `restored-src/src/components/TeleportProgress.tsx`
- Lines: 139
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 30 `TeleportProgress`; line 118 `teleportWithProgress`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | type | `Props` |
| 13 | 0 | constant | `SPINNER_FRAMES` |
| 30 | 0 | export function | `TeleportProgress` |
| 118 | 0 | export async function | `teleportWithProgress` |
| 121 | 1 | function | `TeleportProgressWrapper` |

### `components/TeleportRepoMismatchDialog.tsx`

- Source: `restored-src/src/components/TeleportRepoMismatchDialog.tsx`
- Lines: 103
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 15 `TeleportRepoMismatchDialog`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 9 | 0 | type | `Props` |
| 12 | 1 | object function property | `onSelectPath` |
| 13 | 1 | object function property | `onCancel` |
| 15 | 0 | export function | `TeleportRepoMismatchDialog` |
| 98 | 0 | function | `_temp` |

### `components/TeleportResumeWrapper.tsx`

- Source: `restored-src/src/components/TeleportResumeWrapper.tsx`
- Lines: 166
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 23 `TeleportResumeWrapper`
- Internal dependencies: `relative` (5), `utils` (2), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | interface | `TeleportResumeWrapperProps` |
| 12 | 1 | object function property | `onComplete` |
| 13 | 1 | object function property | `onCancel` |
| 23 | 0 | export function | `TeleportResumeWrapper` |

### `components/TeleportStash.tsx`

- Source: `restored-src/src/components/TeleportStash.tsx`
- Lines: 115
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 14 `TeleportStash`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | type | `TeleportStashProps` |
| 11 | 1 | object function property | `onStashAndContinue` |
| 12 | 1 | object function property | `onCancel` |
| 14 | 0 | export function | `TeleportStash` |
| 25 | 1 | method/function body | `useEffect` |
| 26 | 2 | async function constant | `loadChangedFiles` |
| 42 | 1 | async function constant | `handleStash` |
| 63 | 1 | function constant | `handleSelectChange` |

### `components/TextInput.tsx`

- Source: `restored-src/src/components/TextInput.tsx`
- Lines: 123
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 34 `Props`; line 37 `TextInput`
- Internal dependencies: `relative` (10)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 16 | 0 | constant | `BARS` |
| 19 | 0 | constant | `CURSOR_WAVEFORM_WIDTH` |
| 23 | 0 | constant | `SMOOTH` |
| 28 | 0 | constant | `LEVEL_BOOST` |
| 33 | 0 | constant | `SILENCE_THRESHOLD` |
| 34 | 0 | export type | `Props` |
| 37 | 0 | export default function | `TextInput` |
| 46 | 1 | interface/type method signature | `useVoiceState` |
| 50 | 1 | interface/type method signature | `useVoiceState` |
| 55 | 1 | method/function body | `useAnimationFrame` |

### `components/ThemePicker.tsx`

- Source: `restored-src/src/components/ThemePicker.tsx`
- Lines: 332
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 19 `ThemePickerProps`; line 30 `ThemePicker`
- Internal dependencies: `relative` (15)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 19 | 0 | export type | `ThemePickerProps` |
| 20 | 1 | object function property | `onThemeSelect` |
| 30 | 0 | export function | `ThemePicker` |
| 329 | 0 | function | `_temp2` |
| 330 | 0 | function | `_temp` |

### `components/ThinkingToggle.tsx`

- Source: `restored-src/src/components/ThinkingToggle.tsx`
- Lines: 152
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 12 `Props`; line 18 `ThinkingToggle`
- Internal dependencies: `relative` (7), `hooks` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | export type | `Props` |
| 14 | 1 | object function property | `onSelect` |
| 18 | 0 | export function | `ThinkingToggle` |
| 152 | 0 | function | `_temp` |

### `components/TokenWarning.tsx`

- Source: `restored-src/src/components/TokenWarning.tsx`
- Lines: 178
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 87 `TokenWarning`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | type | `Props` |
| 21 | 0 | function | `CollapseLabel` |
| 87 | 0 | export function | `TokenWarning` |

### `components/ToolUseLoader.tsx`

- Source: `restored-src/src/components/ToolUseLoader.tsx`
- Lines: 41
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 11 `ToolUseLoader`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | type | `Props` |
| 11 | 0 | export function | `ToolUseLoader` |

### `components/TrustDialog/TrustDialog.tsx`

- Source: `restored-src/src/components/TrustDialog/TrustDialog.tsx`
- Lines: 289
- Role: Inference: Ink/React UI surface for components/TrustDialog.
- Public surface: line 23 `TrustDialog`
- Internal dependencies: `relative` (14), `services` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 19 | 0 | type | `Props` |
| 20 | 1 | interface/type method signature | `onDone` |
| 23 | 0 | export function | `TrustDialog` |
| 266 | 0 | function | `_temp7` |
| 269 | 0 | function | `_temp6` |
| 272 | 0 | function | `_temp5` |
| 278 | 0 | function | `_temp4` |
| 281 | 0 | function | `_temp3` |
| 284 | 0 | function | `_temp2` |
| 287 | 0 | function | `_temp` |

### `components/TrustDialog/utils.ts`

- Source: `restored-src/src/components/TrustDialog/utils.ts`
- Lines: 245
- Role: Inference: React component or UI helper for components/TrustDialog.
- Public surface: line 29 `getHooksSources`; line 58 `getBashPermissionSources`; line 79 `formatListWithAnd`; line 117 `getOtelHeadersHelperSources`; line 144 `getApiKeyHelperSources`; line 171 `getAwsCommandsSources`; line 198 `getGcpCommandsSources`; line 231 `getDangerousEnvVarsSources`
- Internal dependencies: `relative` (3), `utils` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | function | `hasHooks` |
| 29 | 0 | export function | `getHooksSources` |
| 45 | 0 | function | `hasBashPermission` |
| 58 | 0 | export function | `getBashPermissionSources` |
| 79 | 0 | export function | `formatListWithAnd` |
| 109 | 0 | function | `hasOtelHeadersHelper` |
| 117 | 0 | export function | `getOtelHeadersHelperSources` |
| 136 | 0 | function | `hasApiKeyHelper` |
| 144 | 0 | export function | `getApiKeyHelperSources` |
| 171 | 0 | export function | `getAwsCommandsSources` |
| 198 | 0 | export function | `getGcpCommandsSources` |
| 231 | 0 | export function | `getDangerousEnvVarsSources` |

### `components/ui/OrderedList.tsx`

- Source: `restored-src/src/components/ui/OrderedList.tsx`
- Lines: 70
- Role: Inference: Ink/React UI surface for components/ui.
- Public surface: line 70 `OrderedList`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | constant | `OrderedListContext` |
| 8 | 0 | type | `OrderedListProps` |
| 11 | 0 | function | `OrderedListComponent` |
| 70 | 0 | export constant | `OrderedList` |

### `components/ui/OrderedListItem.tsx`

- Source: `restored-src/src/components/ui/OrderedListItem.tsx`
- Lines: 44
- Role: Inference: Ink/React UI surface for components/ui.
- Public surface: line 4 `OrderedListItemContext`; line 10 `OrderedListItem`
- Internal dependencies: `relative` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 4 | 0 | export constant | `OrderedListItemContext` |
| 7 | 0 | type | `OrderedListItemProps` |
| 10 | 0 | export function | `OrderedListItem` |

### `components/ui/TreeSelect.tsx`

- Source: `restored-src/src/components/ui/TreeSelect.tsx`
- Lines: 396
- Role: Inference: Ink/React UI surface for components/ui.
- Public surface: line 6 `TreeNode`; line 22 `TreeSelectProps`; line 110 `TreeSelect`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | export type | `TreeNode` |
| 15 | 0 | type | `FlattenedNode` |
| 22 | 0 | export type | `TreeSelectProps` |
| 110 | 0 | export function | `TreeSelect` |
| 160 | 2 | function | `traverse` |
| 391 | 0 | function | `_temp2` |
| 394 | 0 | function | `_temp` |

### `components/ValidationErrorsList.tsx`

- Source: `restored-src/src/components/ValidationErrorsList.tsx`
- Lines: 147
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 62 `ValidationErrorsList`
- Internal dependencies: `relative` (3)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 12 | 0 | function | `buildNestedTree` |
| 62 | 0 | export function | `ValidationErrorsList` |
| 128 | 0 | function | `_temp3` |
| 131 | 0 | function | `_temp2` |
| 140 | 0 | function | `_temp` |

### `components/VimTextInput.tsx`

- Source: `restored-src/src/components/VimTextInput.tsx`
- Lines: 139
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 10 `Props`; line 13 `VimTextInput`
- Internal dependencies: `relative` (6)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 10 | 0 | export type | `Props` |
| 13 | 0 | export default function | `VimTextInput` |
| 137 | 0 | function | `_temp` |

### `components/VirtualMessageList.tsx`

- Source: `restored-src/src/components/VirtualMessageList.tsx`
- Lines: 1081
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 32 `StickyPrompt`; line 48 `JumpHandle`; line 289 `VirtualMessageList`
- Internal dependencies: `relative` (12)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 15 | 0 | constant | `HEADROOM` |
| 24 | 0 | constant | `fallbackLowerCache` |
| 25 | 0 | function | `defaultExtractSearchText` |
| 32 | 0 | export type | `StickyPrompt` |
| 43 | 0 | constant | `STICKY_TEXT_CAP` |
| 48 | 0 | export type | `JumpHandle` |
| 69 | 0 | type | `Props` |
| 132 | 0 | constant | `promptTextCache` |
| 133 | 0 | function | `stickyPromptText` |
| 145 | 0 | function | `computeStickyPromptText` |
| 170 | 0 | type | `VirtualItemProps` |
| 289 | 0 | export function | `VirtualMessageList` |

### `components/wizard/index.ts`

- Source: `restored-src/src/components/wizard/index.ts`
- Lines: 9
- Role: Inference: React component or UI helper for components/wizard.
- Public surface: line 1 `WizardContextValue`; line 1 `WizardProviderProps`; line 1 `WizardStepComponent`; line 6 `useWizard`; line 7 `WizardDialogLayout`; line 8 `WizardNavigationFooter`; line 9 `WizardProvider`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 6 | 0 | re-export | `useWizard` |
| 7 | 0 | re-export | `WizardDialogLayout` |
| 8 | 0 | re-export | `WizardNavigationFooter` |
| 9 | 0 | re-export | `WizardProvider` |

### `components/wizard/useWizard.ts`

- Source: `restored-src/src/components/wizard/useWizard.ts`
- Lines: 13
- Role: Inference: React component or UI helper for components/wizard.
- Public surface: line 5 `useWizard`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 5 | 0 | export function | `useWizard` |

### `components/wizard/WizardDialogLayout.tsx`

- Source: `restored-src/src/components/wizard/WizardDialogLayout.tsx`
- Lines: 64
- Role: Inference: React component or UI helper for components/wizard.
- Public surface: line 14 `WizardDialogLayout`
- Internal dependencies: `relative` (4)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | type | `Props` |
| 14 | 0 | export function | `WizardDialogLayout` |

### `components/wizard/WizardNavigationFooter.tsx`

- Source: `restored-src/src/components/wizard/WizardNavigationFooter.tsx`
- Lines: 23
- Role: Inference: Ink/React UI surface for components/wizard.
- Public surface: line 10 `WizardNavigationFooter`
- Internal dependencies: `relative` (5)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 7 | 0 | type | `Props` |
| 10 | 0 | export function | `WizardNavigationFooter` |

### `components/wizard/WizardProvider.tsx`

- Source: `restored-src/src/components/wizard/WizardProvider.tsx`
- Lines: 212
- Role: Inference: React component or UI helper for components/wizard.
- Public surface: line 8 `WizardContext`; line 9 `WizardProvider`
- Internal dependencies: `relative` (2)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 8 | 0 | export constant | `WizardContext` |
| 9 | 0 | export function | `WizardProvider` |
| 204 | 0 | function | `_temp3` |
| 207 | 0 | function | `_temp2` |
| 210 | 0 | function | `_temp` |

### `components/WorkflowMultiselectDialog.tsx`

- Source: `restored-src/src/components/WorkflowMultiselectDialog.tsx`
- Lines: 127
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 37 `WorkflowMultiselectDialog`
- Internal dependencies: `relative` (8)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 11 | 0 | type | `WorkflowOption` |
| 15 | 0 | type | `Props` |
| 16 | 1 | object function property | `onSubmit` |
| 19 | 0 | constant | `WORKFLOWS` |
| 26 | 0 | function | `renderInputGuide` |
| 37 | 0 | export function | `WorkflowMultiselectDialog` |
| 122 | 0 | function | `_temp` |

### `components/WorktreeExitDialog.tsx`

- Source: `restored-src/src/components/WorktreeExitDialog.tsx`
- Lines: 230
- Role: Inference: Ink/React UI surface for components.
- Public surface: line 29 `WorktreeExitDialog`
- Internal dependencies: `relative` (9), `commands.js` (1), `services` (1), `utils` (1)

| Line | Depth | Kind | Name |
| ---: | ---: | --- | --- |
| 17 | 0 | function | `recordWorktreeExit` |
| 23 | 0 | type | `Props` |
| 29 | 0 | export function | `WorktreeExitDialog` |
| 38 | 1 | method/function body | `useEffect` |
| 39 | 2 | async function | `loadChanges` |
| 83 | 1 | method/function body | `useEffect` |
| 97 | 1 | async function | `handleSelect` |
| 194 | 1 | function | `handleCancel` |

