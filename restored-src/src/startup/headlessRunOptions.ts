import type { HeadlessPrintRunner } from './headlessPrintRuntime.js'

export type HeadlessRunOptions = Parameters<HeadlessPrintRunner>[7]

export function prepareHeadlessRunOptions({
  continueOption,
  resume,
  verbose,
  outputFormat,
  jsonSchema,
  permissionPromptToolName,
  allowedTools,
  thinkingConfig,
  maxTurns,
  maxBudgetUsd,
  taskBudgetTotal,
  systemPrompt,
  appendSystemPrompt,
  userSpecifiedModel,
  fallbackModel,
  teleport,
  sdkUrl,
  replayUserMessages,
  includePartialMessages,
  forkSession,
  resumeSessionAt,
  rewindFiles,
  enableAuthStatus,
  agent,
  workload,
  setupTrigger,
  sessionStartHooksPromise,
}: {
  continueOption: HeadlessRunOptions['continue']
  resume: HeadlessRunOptions['resume']
  verbose: HeadlessRunOptions['verbose']
  outputFormat: HeadlessRunOptions['outputFormat']
  jsonSchema: HeadlessRunOptions['jsonSchema']
  permissionPromptToolName: HeadlessRunOptions['permissionPromptToolName']
  allowedTools: HeadlessRunOptions['allowedTools']
  thinkingConfig: HeadlessRunOptions['thinkingConfig']
  maxTurns: HeadlessRunOptions['maxTurns']
  maxBudgetUsd: HeadlessRunOptions['maxBudgetUsd']
  taskBudgetTotal: number | undefined
  systemPrompt: HeadlessRunOptions['systemPrompt']
  appendSystemPrompt: HeadlessRunOptions['appendSystemPrompt']
  userSpecifiedModel: HeadlessRunOptions['userSpecifiedModel']
  fallbackModel: HeadlessRunOptions['fallbackModel']
  teleport: HeadlessRunOptions['teleport']
  sdkUrl: HeadlessRunOptions['sdkUrl']
  replayUserMessages: HeadlessRunOptions['replayUserMessages']
  includePartialMessages: HeadlessRunOptions['includePartialMessages']
  forkSession: HeadlessRunOptions['forkSession']
  resumeSessionAt: HeadlessRunOptions['resumeSessionAt']
  rewindFiles: HeadlessRunOptions['rewindFiles']
  enableAuthStatus: HeadlessRunOptions['enableAuthStatus']
  agent: HeadlessRunOptions['agent']
  workload: HeadlessRunOptions['workload']
  setupTrigger: HeadlessRunOptions['setupTrigger']
  sessionStartHooksPromise: HeadlessRunOptions['sessionStartHooksPromise']
}): HeadlessRunOptions {
  return {
    continue: continueOption,
    resume,
    verbose,
    outputFormat,
    jsonSchema,
    permissionPromptToolName,
    allowedTools,
    thinkingConfig,
    maxTurns,
    maxBudgetUsd,
    taskBudget: taskBudgetTotal
      ? {
          total: taskBudgetTotal,
        }
      : undefined,
    systemPrompt,
    appendSystemPrompt,
    userSpecifiedModel,
    fallbackModel,
    teleport,
    sdkUrl,
    replayUserMessages,
    includePartialMessages,
    forkSession: forkSession || false,
    resumeSessionAt: resumeSessionAt || undefined,
    rewindFiles,
    enableAuthStatus,
    agent,
    workload,
    setupTrigger,
    sessionStartHooksPromise,
  }
}
