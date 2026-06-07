import { launchRepl } from '../replLauncher.js'
import { saveMode } from '../utils/sessionStorage.js'
import { profileCheckpoint } from '../utils/startupProfiler.js'
import { prepareFreshSessionInitialMessages } from './freshSessionMessages.js'

type LaunchRoot = Parameters<typeof launchRepl>[0]
type LaunchAppProps = Parameters<typeof launchRepl>[1]
type LaunchReplProps = Parameters<typeof launchRepl>[2]
type RenderAndRun = Parameters<typeof launchRepl>[3]
type FreshSessionMode = Parameters<typeof saveMode>[0]

export async function launchFreshSession({
  root,
  getFpsMetrics,
  stats,
  initialState,
  sessionConfig,
  hooksPromise,
  hookMessages,
  activationOptions,
  activateProactive,
  activateBrief,
  freshSessionMode,
  deepLinkOrigin,
  prefill,
  deepLinkRepo,
  deepLinkLastFetch,
  renderAndRun,
}: {
  root: LaunchRoot
  getFpsMetrics: LaunchAppProps['getFpsMetrics']
  stats: LaunchAppProps['stats']
  initialState: LaunchAppProps['initialState']
  sessionConfig: LaunchReplProps
  hooksPromise: LaunchReplProps['pendingHookMessages']
  hookMessages: Parameters<typeof prepareFreshSessionInitialMessages>[0]['hookMessages']
  activationOptions: unknown
  activateProactive: (options: unknown) => void
  activateBrief: (options: unknown) => void
  freshSessionMode: FreshSessionMode | undefined
  deepLinkOrigin: Parameters<typeof prepareFreshSessionInitialMessages>[0]['deepLinkOrigin']
  prefill: Parameters<typeof prepareFreshSessionInitialMessages>[0]['prefill']
  deepLinkRepo: Parameters<typeof prepareFreshSessionInitialMessages>[0]['deepLinkRepo']
  deepLinkLastFetch: Parameters<typeof prepareFreshSessionInitialMessages>[0]['deepLinkLastFetch']
  renderAndRun: RenderAndRun
}): Promise<void> {
  // Pass unresolved hooks promise to REPL so it can render immediately
  // instead of blocking ~500ms waiting for SessionStart hooks to finish.
  // REPL will inject hook messages when they resolve and await them before
  // the first API call so the model always sees hook context.
  const pendingHookMessages =
    hooksPromise && hookMessages.length === 0 ? hooksPromise : undefined
  profileCheckpoint('action_after_hooks')

  activateProactive(activationOptions)
  activateBrief(activationOptions)

  // Persist the current mode for fresh sessions so future resumes know what mode was used.
  if (freshSessionMode !== undefined) {
    saveMode(freshSessionMode)
  }

  const initialMessages = prepareFreshSessionInitialMessages({
    deepLinkOrigin,
    prefill,
    deepLinkRepo,
    deepLinkLastFetch,
    hookMessages,
  })

  await launchRepl(
    root,
    {
      getFpsMetrics,
      stats,
      initialState,
    },
    {
      ...sessionConfig,
      initialMessages,
      pendingHookMessages,
    },
    renderAndRun,
  )
}
