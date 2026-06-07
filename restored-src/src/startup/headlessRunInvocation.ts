import type { HeadlessPrintRunner } from './headlessPrintRuntime.js'
import type { HeadlessRunOptions } from './headlessRunOptions.js'

export function startHeadlessRun({
  runHeadless,
  inputPrompt,
  getAppState,
  setAppState,
  commands,
  tools,
  sdkMcpConfigs,
  agents,
  options,
}: {
  runHeadless: HeadlessPrintRunner
  inputPrompt: Parameters<HeadlessPrintRunner>[0]
  getAppState: Parameters<HeadlessPrintRunner>[1]
  setAppState: Parameters<HeadlessPrintRunner>[2]
  commands: Parameters<HeadlessPrintRunner>[3]
  tools: Parameters<HeadlessPrintRunner>[4]
  sdkMcpConfigs: Parameters<HeadlessPrintRunner>[5]
  agents: Parameters<HeadlessPrintRunner>[6]
  options: HeadlessRunOptions
}): void {
  void runHeadless(
    inputPrompt,
    getAppState,
    setAppState,
    commands,
    tools,
    sdkMcpConfigs,
    agents,
    options,
  )
}
