import { logEvent } from '../services/analytics/index.js'
import type { exitWithError as exitWithErrorType } from '../interactiveHelpers.js'
import { launchRepl } from '../replLauncher.js'
import { loadConversationForResume } from '../utils/conversationRecovery.js'
import { logError } from '../utils/log.js'
import { processResumedConversation } from '../utils/sessionRestore.js'

type LaunchRoot = Parameters<typeof launchRepl>[0]
type LaunchAppProps = Parameters<typeof launchRepl>[1]
type LaunchReplProps = Parameters<typeof launchRepl>[2]
type RenderAndRun = Parameters<typeof launchRepl>[3]
type ExitWithError = typeof exitWithErrorType
type ResumeContext = Parameters<typeof processResumedConversation>[2]
type MainThreadAgentDefinition = ResumeContext['mainThreadAgentDefinition']

export async function launchContinueConversation({
  root,
  getFpsMetrics,
  stats,
  sessionConfig,
  resumeContext,
  mainThreadAgentDefinition,
  forkSession,
  activationOptions,
  activateProactive,
  activateBrief,
  renderAndRun,
  exitWithError,
}: {
  root: LaunchRoot
  getFpsMetrics: LaunchAppProps['getFpsMetrics']
  stats: LaunchAppProps['stats']
  sessionConfig: LaunchReplProps
  resumeContext: ResumeContext
  mainThreadAgentDefinition: MainThreadAgentDefinition
  forkSession: boolean
  activationOptions: unknown
  activateProactive: (options: unknown) => void
  activateBrief: (options: unknown) => void
  renderAndRun: RenderAndRun
  exitWithError: ExitWithError
}): Promise<{
  mainThreadAgentDefinition: MainThreadAgentDefinition
}> {
  let resumeSucceeded = false
  try {
    const resumeStart = performance.now()

    // Clear stale caches before resuming to ensure fresh file/skill discovery.
    const { clearSessionCaches } = await import('../commands/clear/caches.js')
    clearSessionCaches()

    const result = await loadConversationForResume(
      undefined /* sessionId */,
      undefined /* sourceFile */,
    )
    if (!result) {
      logEvent('tengu_continue', {
        success: false,
      })
      return await exitWithError(root, 'No conversation found to continue')
    }

    const loaded = await processResumedConversation(
      result,
      {
        forkSession,
        includeAttribution: true,
        transcriptPath: result.fullPath,
      },
      resumeContext,
    )

    let resolvedMainThreadAgentDefinition = mainThreadAgentDefinition
    if (loaded.restoredAgentDef) {
      resolvedMainThreadAgentDefinition = loaded.restoredAgentDef
    }

    activateProactive(activationOptions)
    activateBrief(activationOptions)
    logEvent('tengu_continue', {
      success: true,
      resume_duration_ms: Math.round(performance.now() - resumeStart),
    })
    resumeSucceeded = true

    await launchRepl(
      root,
      {
        getFpsMetrics,
        stats,
        initialState: loaded.initialState,
      },
      {
        ...sessionConfig,
        mainThreadAgentDefinition:
          loaded.restoredAgentDef ?? resolvedMainThreadAgentDefinition,
        initialMessages: loaded.messages,
        initialFileHistorySnapshots: loaded.fileHistorySnapshots,
        initialContentReplacements: loaded.contentReplacements,
        initialAgentName: loaded.agentName,
        initialAgentColor: loaded.agentColor,
      },
      renderAndRun,
    )

    return {
      mainThreadAgentDefinition: resolvedMainThreadAgentDefinition,
    }
  } catch (error) {
    if (!resumeSucceeded) {
      logEvent('tengu_continue', {
        success: false,
      })
    }
    logError(error)
    process.exit(1)
  }
}
