import { getRemoteSessionUrl } from '../constants/product.js'
import { filterCommandsForRemoteMode } from '../commands.js'
import type { exitWithError as exitWithErrorType } from '../interactiveHelpers.js'
import { createRemoteSessionConfig } from '../remote/RemoteSessionManager.js'
import { launchRepl } from '../replLauncher.js'
import { getFeatureValue_CACHED_MAY_BE_STALE } from '../services/analytics/growthbook.js'
import {
  type AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS,
  logEvent,
} from '../services/analytics/index.js'
import { asSessionId } from '../types/ids.js'
import { setIsRemoteMode, switchSession } from '../bootstrap/state.js'
import { errorMessage, toError } from '../utils/errors.js'
import { getBranch } from '../utils/git.js'
import { gracefulShutdown } from '../utils/gracefulShutdown.js'
import { logError } from '../utils/log.js'
import { createSystemMessage, createUserMessage } from '../utils/messages.js'
import { prepareApiRequest } from '../utils/teleport/api.js'
import { teleportToRemoteWithErrorHandling } from '../utils/teleport.js'

type LaunchReplRoot = Parameters<typeof launchRepl>[0]
type LaunchReplAppProps = Parameters<typeof launchRepl>[1]
type LaunchReplProps = Parameters<typeof launchRepl>[2]
type LaunchReplRenderAndRun = Parameters<typeof launchRepl>[3]
type ExitWithError = typeof exitWithErrorType

export async function launchRemoteSession({
  root,
  remote,
  getFpsMetrics,
  stats,
  initialState,
  debug,
  debugToStderr,
  commands,
  autoConnectIdeFlag,
  mainThreadAgentDefinition,
  disableSlashCommands,
  thinkingConfig,
  renderAndRun,
  exitWithError,
}: {
  root: LaunchReplRoot
  remote: string
  getFpsMetrics: LaunchReplAppProps['getFpsMetrics']
  stats: LaunchReplAppProps['stats']
  initialState: LaunchReplAppProps['initialState']
  debug: LaunchReplProps['debug']
  debugToStderr: LaunchReplProps['debug']
  commands: LaunchReplProps['commands']
  autoConnectIdeFlag: LaunchReplProps['autoConnectIdeFlag']
  mainThreadAgentDefinition: LaunchReplProps['mainThreadAgentDefinition']
  disableSlashCommands: LaunchReplProps['disableSlashCommands']
  thinkingConfig: LaunchReplProps['thinkingConfig']
  renderAndRun: LaunchReplRenderAndRun
  exitWithError: ExitWithError
}): Promise<void> {
  // Create remote session (optionally with initial prompt).
  const hasInitialPrompt = remote.length > 0

  // Check if TUI mode is enabled - description is only optional in TUI mode.
  const isRemoteTuiEnabled = getFeatureValue_CACHED_MAY_BE_STALE(
    'tengu_remote_backend',
    false,
  )
  if (!isRemoteTuiEnabled && !hasInitialPrompt) {
    return await exitWithError(
      root,
      'Error: --remote requires a description.\nUsage: claude --remote "your task description"',
      () => gracefulShutdown(1),
    )
  }
  logEvent('tengu_remote_create_session', {
    has_initial_prompt: String(
      hasInitialPrompt,
    ) as AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS,
  })

  // Pass current branch so CCR clones the repo at the right revision.
  const currentBranch = await getBranch()
  const createdSession = await teleportToRemoteWithErrorHandling(
    root,
    hasInitialPrompt ? remote : null,
    new AbortController().signal,
    currentBranch || undefined,
  )
  if (!createdSession) {
    logEvent('tengu_remote_create_session_error', {
      error:
        'unable_to_create_session' as AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS,
    })
    return await exitWithError(
      root,
      'Error: Unable to create remote session',
      () => gracefulShutdown(1),
    )
  }
  logEvent('tengu_remote_create_session_success', {
    session_id:
      createdSession.id as AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS,
  })

  // Original behavior: print session info and exit.
  if (!isRemoteTuiEnabled) {
    process.stdout.write(`Created remote session: ${createdSession.title}\n`)
    process.stdout.write(`View: ${getRemoteSessionUrl(createdSession.id)}?m=0\n`)
    process.stdout.write(`Resume with: claude --teleport ${createdSession.id}\n`)
    await gracefulShutdown(0)
    process.exit(0)
  }

  // New behavior: start local TUI with CCR engine.
  // Mark that we're in remote mode for command visibility.
  setIsRemoteMode(true)
  switchSession(asSessionId(createdSession.id))

  let apiCreds: {
    accessToken: string
    orgUUID: string
  }
  try {
    apiCreds = await prepareApiRequest()
  } catch (error) {
    logError(toError(error))
    return await exitWithError(
      root,
      `Error: ${errorMessage(error) || 'Failed to authenticate'}`,
      () => gracefulShutdown(1),
    )
  }

  // Use a token closure so reconnects can pick up refreshed OAuth tokens.
  const { getClaudeAIOAuthTokens: getTokensForRemote } = await import(
    '../utils/auth.js'
  )
  const getAccessTokenForRemote = (): string =>
    getTokensForRemote()?.accessToken ?? apiCreds.accessToken
  const remoteSessionConfig = createRemoteSessionConfig(
    createdSession.id,
    getAccessTokenForRemote,
    apiCreds.orgUUID,
    hasInitialPrompt,
  )

  const remoteSessionUrl = `${getRemoteSessionUrl(createdSession.id)}?m=0`
  const remoteInfoMessage = createSystemMessage(
    `/remote-control is active. Code in CLI or at ${remoteSessionUrl}`,
    'info',
  )
  const initialUserMessage = hasInitialPrompt
    ? createUserMessage({
        content: remote,
      })
    : null
  const remoteInitialState = {
    ...initialState,
    remoteSessionUrl,
  }
  const remoteCommands = filterCommandsForRemoteMode(commands)

  await launchRepl(
    root,
    {
      getFpsMetrics,
      stats,
      initialState: remoteInitialState,
    },
    {
      debug: debug || debugToStderr,
      commands: remoteCommands,
      initialTools: [],
      initialMessages: initialUserMessage
        ? [remoteInfoMessage, initialUserMessage]
        : [remoteInfoMessage],
      mcpClients: [],
      autoConnectIdeFlag,
      mainThreadAgentDefinition,
      disableSlashCommands,
      remoteSessionConfig,
      thinkingConfig,
    },
    renderAndRun,
  )
}
