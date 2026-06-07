import type { ToolPermissionContext } from '../Tool.js'
import type { AppStateStore } from '../state/AppStateStore.js'
import { onChangeAppState } from '../state/onChangeAppState.js'
import { createStore } from '../state/store.js'
import type { Command } from '../types/command.js'
import type { ModelSetting } from '../utils/model/model.js'
import { prepareHeadlessCommands } from './headlessCommands.js'
import { prepareHeadlessInitialState } from './headlessInitialState.js'

export function prepareHeadlessCommandStore({
  commands,
  disableSlashCommands,
  mcpClients,
  mcpCommands,
  mcpTools,
  toolPermissionContext,
  effort,
  effectiveModel,
  advisorModel,
  kairosEnabled,
}: {
  commands: Command[]
  disableSlashCommands: boolean
  mcpClients: Parameters<typeof prepareHeadlessInitialState>[0]['mcpClients']
  mcpCommands: Parameters<typeof prepareHeadlessInitialState>[0]['mcpCommands']
  mcpTools: Parameters<typeof prepareHeadlessInitialState>[0]['mcpTools']
  toolPermissionContext: ToolPermissionContext
  effort: unknown
  effectiveModel: ModelSetting
  advisorModel: string | undefined
  kairosEnabled: boolean
}): {
  commandsHeadless: Command[]
  headlessStore: AppStateStore
} {
  const commandsHeadless = prepareHeadlessCommands({
    commands,
    disableSlashCommands,
  })
  const headlessInitialState = prepareHeadlessInitialState({
    mcpClients,
    mcpCommands,
    mcpTools,
    toolPermissionContext,
    effort,
    effectiveModel,
    advisorModel,
    kairosEnabled,
  })

  return {
    commandsHeadless,
    headlessStore: createStore(headlessInitialState, onChangeAppState),
  }
}
