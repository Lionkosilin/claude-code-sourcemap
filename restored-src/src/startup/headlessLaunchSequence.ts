import { connectHeadlessMcpServers } from './headlessMcpConnect.js'
import { kickOffHeadlessPermissionChecks } from './headlessPermissionChecks.js'
import { prepareHeadlessPrintRuntime } from './headlessPrintRuntime.js'
import { prepareHeadlessRunOptions } from './headlessRunOptions.js'
import { startHeadlessRun } from './headlessRunInvocation.js'
import { prepareHeadlessGlobalState } from './headlessGlobalState.js'

export async function launchHeadlessAfterStore({
  toolPermissionContext,
  allowDangerouslySkipPermissions,
  headlessStore,
  sessionPersistence,
  betas,
  regularMcpConfigs,
  claudeaiConfigPromise,
  runOptionsInput,
  inputPrompt,
  commands,
  tools,
  sdkMcpConfigs,
  agents,
}: {
  toolPermissionContext: Parameters<
    typeof kickOffHeadlessPermissionChecks
  >[0]['toolPermissionContext']
  allowDangerouslySkipPermissions: Parameters<
    typeof kickOffHeadlessPermissionChecks
  >[0]['allowDangerouslySkipPermissions']
  headlessStore: Parameters<
    typeof kickOffHeadlessPermissionChecks
  >[0]['headlessStore']
  sessionPersistence: Parameters<
    typeof prepareHeadlessGlobalState
  >[0]['sessionPersistence']
  betas: Parameters<typeof prepareHeadlessGlobalState>[0]['betas']
  regularMcpConfigs: Parameters<
    typeof connectHeadlessMcpServers
  >[0]['regularMcpConfigs']
  claudeaiConfigPromise: Parameters<
    typeof connectHeadlessMcpServers
  >[0]['claudeaiConfigPromise']
  runOptionsInput: Parameters<typeof prepareHeadlessRunOptions>[0]
  inputPrompt: Parameters<typeof startHeadlessRun>[0]['inputPrompt']
  commands: Parameters<typeof startHeadlessRun>[0]['commands']
  tools: Parameters<typeof startHeadlessRun>[0]['tools']
  sdkMcpConfigs: Parameters<typeof startHeadlessRun>[0]['sdkMcpConfigs']
  agents: Parameters<typeof startHeadlessRun>[0]['agents']
}): Promise<void> {
  kickOffHeadlessPermissionChecks({
    toolPermissionContext,
    allowDangerouslySkipPermissions,
    headlessStore,
  })

  prepareHeadlessGlobalState({
    sessionPersistence,
    betas,
  })

  await connectHeadlessMcpServers({
    headlessStore,
    regularMcpConfigs,
    claudeaiConfigPromise,
  })

  const runHeadless = await prepareHeadlessPrintRuntime()
  const headlessRunOptions = prepareHeadlessRunOptions(runOptionsInput)
  startHeadlessRun({
    runHeadless,
    inputPrompt,
    getAppState: () => headlessStore.getState(),
    setAppState: headlessStore.setState,
    commands,
    tools,
    sdkMcpConfigs,
    agents,
    options: headlessRunOptions,
  })
}
