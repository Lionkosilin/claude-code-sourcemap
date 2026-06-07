import { getOriginalCwd, setCwdState, setDirectConnectServerUrl, setOriginalCwd } from '../bootstrap/state.js'
import type { exitWithError as exitWithErrorType } from '../interactiveHelpers.js'
import { launchRepl } from '../replLauncher.js'
import { createDirectConnectSession, DirectConnectError } from '../server/createDirectConnectSession.js'
import { gracefulShutdown } from '../utils/gracefulShutdown.js'
import { createSystemMessage } from '../utils/messages.js'

type LaunchReplRoot = Parameters<typeof launchRepl>[0]
type LaunchReplAppProps = Parameters<typeof launchRepl>[1]
type LaunchReplProps = Parameters<typeof launchRepl>[2]
type LaunchReplRenderAndRun = Parameters<typeof launchRepl>[3]
type ExitWithError = typeof exitWithErrorType

export type PendingDirectConnectLaunch = {
  url: string
  authToken: string | undefined
  dangerouslySkipPermissions: boolean
}

export async function launchDirectConnectInteractiveSession({
  root,
  pendingConnect,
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
  pendingConnect: PendingDirectConnectLaunch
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
  // `claude connect <url>` — full interactive TUI connected to a remote server.
  let directConnectConfig: Awaited<ReturnType<typeof createDirectConnectSession>>['config']
  try {
    const session = await createDirectConnectSession({
      serverUrl: pendingConnect.url,
      authToken: pendingConnect.authToken,
      cwd: getOriginalCwd(),
      dangerouslySkipPermissions: pendingConnect.dangerouslySkipPermissions,
    })
    if (session.workDir) {
      setOriginalCwd(session.workDir)
      setCwdState(session.workDir)
    }
    setDirectConnectServerUrl(pendingConnect.url)
    directConnectConfig = session.config
  } catch (err) {
    return await exitWithError(
      root,
      err instanceof DirectConnectError ? err.message : String(err),
      () => gracefulShutdown(1),
    )
  }

  const connectInfoMessage = createSystemMessage(
    `Connected to server at ${pendingConnect.url}\nSession: ${directConnectConfig.sessionId}`,
    'info',
  )
  await launchRepl(
    root,
    {
      getFpsMetrics,
      stats,
      initialState,
    },
    {
      debug: debug || debugToStderr,
      commands,
      initialTools: [],
      initialMessages: [connectInfoMessage],
      mcpClients: [],
      autoConnectIdeFlag,
      mainThreadAgentDefinition,
      disableSlashCommands,
      directConnectConfig,
      thinkingConfig,
    },
    renderAndRun,
  )
}
