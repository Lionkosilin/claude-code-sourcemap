import { setIsRemoteMode, setKairosActive, setUserMsgOptIn } from '../bootstrap/state.js'
import { filterCommandsForRemoteMode } from '../commands.js'
import { launchAssistantInstallWizard, launchAssistantSessionChooser } from '../dialogLaunchers.js'
import type {
  exitWithError as exitWithErrorType,
  exitWithMessage as exitWithMessageType,
} from '../interactiveHelpers.js'
import { createRemoteSessionConfig } from '../remote/RemoteSessionManager.js'
import { launchRepl } from '../replLauncher.js'
import type { AppState } from '../state/AppStateStore.js'
import { gracefulShutdown } from '../utils/gracefulShutdown.js'
import { createSystemMessage } from '../utils/messages.js'
import { prepareApiRequest } from '../utils/teleport/api.js'

type LaunchReplRoot = Parameters<typeof launchRepl>[0]
type LaunchReplAppProps = Parameters<typeof launchRepl>[1]
type LaunchReplProps = Parameters<typeof launchRepl>[2]
type LaunchReplRenderAndRun = Parameters<typeof launchRepl>[3]
type ExitWithError = typeof exitWithErrorType
type ExitWithMessage = typeof exitWithMessageType

export async function launchAssistantViewerSession({
  root,
  pendingAssistantChat,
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
  exitWithMessage,
}: {
  root: LaunchReplRoot
  pendingAssistantChat: {
    sessionId?: string
    discover?: boolean
  }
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
  exitWithMessage: ExitWithMessage
}): Promise<void> {
  // `claude assistant [sessionId]` - REPL as a pure viewer client
  // of a remote assistant session. The agentic loop runs remotely; this
  // process streams live events and POSTs messages. History is lazy-
  // loaded by useAssistantHistory on scroll-up (no blocking fetch here).
  const { discoverAssistantSessions } = await import(
    '../assistant/sessionDiscovery.js'
  )
  let targetSessionId = pendingAssistantChat.sessionId

  // Discovery flow - list bridge environments, filter sessions.
  if (!targetSessionId) {
    let sessions
    try {
      sessions = await discoverAssistantSessions()
    } catch (error) {
      return await exitWithError(
        root,
        `Failed to discover sessions: ${error instanceof Error ? error.message : error}`,
        () => gracefulShutdown(1),
      )
    }
    if (sessions.length === 0) {
      let installedDir: string | null
      try {
        installedDir = await launchAssistantInstallWizard(root)
      } catch (error) {
        return await exitWithError(
          root,
          `Assistant installation failed: ${error instanceof Error ? error.message : error}`,
          () => gracefulShutdown(1),
        )
      }
      if (installedDir === null) {
        await gracefulShutdown(0)
        process.exit(0)
      }
      // The daemon needs a few seconds to spin up its worker and
      // establish a bridge session before discovery will find it.
      return await exitWithMessage(
        root,
        `Assistant installed in ${installedDir}. The daemon is starting up — run \`claude assistant\` again in a few seconds to connect.`,
        {
          exitCode: 0,
          beforeExit: () => gracefulShutdown(0),
        },
      )
    }
    if (sessions.length === 1) {
      targetSessionId = sessions[0]!.id
    } else {
      const picked = await launchAssistantSessionChooser(root, {
        sessions,
      })
      if (!picked) {
        await gracefulShutdown(0)
        process.exit(0)
      }
      targetSessionId = picked
    }
  }

  // Auth - call prepareApiRequest() once for orgUUID, but use a
  // getAccessToken closure for the token so reconnects get fresh tokens.
  const { checkAndRefreshOAuthTokenIfNeeded, getClaudeAIOAuthTokens } =
    await import('../utils/auth.js')
  await checkAndRefreshOAuthTokenIfNeeded()
  let apiCreds
  try {
    apiCreds = await prepareApiRequest()
  } catch (error) {
    return await exitWithError(
      root,
      `Error: ${error instanceof Error ? error.message : 'Failed to authenticate'}`,
      () => gracefulShutdown(1),
    )
  }
  const getAccessToken = (): string =>
    getClaudeAIOAuthTokens()?.accessToken ?? apiCreds.accessToken

  // Brief mode activation: setKairosActive(true) satisfies BOTH opt-in
  // and entitlement for isBriefEnabled() (BriefTool.ts:124-132).
  setKairosActive(true)
  setUserMsgOptIn(true)
  setIsRemoteMode(true)
  const remoteSessionConfig = createRemoteSessionConfig(
    targetSessionId,
    getAccessToken,
    apiCreds.orgUUID,
    false,
    true,
  )
  const infoMessage = createSystemMessage(
    `Attached to assistant session ${targetSessionId.slice(0, 8)}…`,
    'info',
  )
  const assistantInitialState: AppState = {
    ...initialState,
    isBriefOnly: true,
    kairosEnabled: false,
    replBridgeEnabled: false,
  }
  const remoteCommands = filterCommandsForRemoteMode(commands)
  await launchRepl(
    root,
    {
      getFpsMetrics,
      stats,
      initialState: assistantInitialState,
    },
    {
      debug: debug || debugToStderr,
      commands: remoteCommands,
      initialTools: [],
      initialMessages: [infoMessage],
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
