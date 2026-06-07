import { feature } from 'bun:bundle'
import type { ToolPermissionContext } from '../Tool.js'
import { type AppState, getDefaultAppState } from '../state/AppStateStore.js'
import {
  getInitialEffortSetting,
  parseEffortValue,
} from '../utils/effort.js'
import {
  getInitialFastModeSetting,
  isFastModeEnabled,
} from '../utils/fastMode.js'
import { isAdvisorEnabled } from '../utils/advisor.js'
import type { ModelSetting } from '../utils/model/model.js'

export function prepareHeadlessInitialState({
  mcpClients,
  mcpCommands,
  mcpTools,
  toolPermissionContext,
  effort,
  effectiveModel,
  advisorModel,
  kairosEnabled,
}: {
  mcpClients: AppState['mcp']['clients']
  mcpCommands: AppState['mcp']['commands']
  mcpTools: AppState['mcp']['tools']
  toolPermissionContext: ToolPermissionContext
  effort: unknown
  effectiveModel: ModelSetting
  advisorModel: string | undefined
  kairosEnabled: boolean
}): AppState {
  const defaultState = getDefaultAppState()
  return {
    ...defaultState,
    mcp: {
      ...defaultState.mcp,
      clients: mcpClients,
      commands: mcpCommands,
      tools: mcpTools,
    },
    toolPermissionContext,
    effortValue: parseEffortValue(effort) ?? getInitialEffortSetting(),
    ...(isFastModeEnabled() && {
      fastMode: getInitialFastModeSetting(effectiveModel),
    }),
    ...(isAdvisorEnabled() && advisorModel && {
      advisorModel,
    }),
    // kairosEnabled gates async fire-and-forget Agent/tool paths in headless mode.
    ...(feature('KAIROS') ? {
      kairosEnabled,
    } : {}),
  }
}
