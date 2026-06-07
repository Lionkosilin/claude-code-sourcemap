import { resolve } from 'path'
import type { exitWithError as exitWithErrorType } from '../interactiveHelpers.js'
import {
  type AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS,
  logEvent,
} from '../services/analytics/index.js'
import type { LogOption } from '../types/logs.js'
import { loadConversationForResume } from '../utils/conversationRecovery.js'
import { errorMessage, isENOENT } from '../utils/errors.js'
import { gracefulShutdown } from '../utils/gracefulShutdown.js'
import { logError } from '../utils/log.js'
import { loadTranscriptFromFile } from '../utils/sessionStorage.js'
import {
  type ProcessedResume,
  processResumedConversation,
} from '../utils/sessionRestore.js'

type ExitWithError = typeof exitWithErrorType
type ResumeContext = Parameters<typeof processResumedConversation>[2]

export async function loadOrdinaryResumeSources({
  root,
  resume,
  maybeSessionId,
  matchedLog,
  forkSession,
  resumeContext,
  mainThreadAgentDefinition,
  exitWithError,
}: {
  root: Parameters<ExitWithError>[0]
  resume: unknown
  maybeSessionId: string | null
  matchedLog: LogOption | null
  forkSession: boolean | undefined
  resumeContext: ResumeContext
  mainThreadAgentDefinition: ProcessedResume['restoredAgentDef']
  exitWithError: ExitWithError
}): Promise<{
  processedResume: ProcessedResume | undefined
  mainThreadAgentDefinition: ProcessedResume['restoredAgentDef']
}> {
  let processedResume: ProcessedResume | undefined = undefined
  let updatedMainThreadAgentDefinition = mainThreadAgentDefinition

  if ("external" === 'ant') {
    if (resume && typeof resume === 'string' && !maybeSessionId) {
      // Check for ccshare URL (e.g. https://go/ccshare/boris-20260311-211036)
      const { parseCcshareId, loadCcshare } = await import(
        '../utils/ccshareResume.js'
      )
      const ccshareId = parseCcshareId(resume)
      if (ccshareId) {
        try {
          const resumeStart = performance.now()
          const logOption = await loadCcshare(ccshareId)
          const result = await loadConversationForResume(logOption, undefined)
          if (result) {
            processedResume = await processResumedConversation(
              result,
              {
                forkSession: true,
                transcriptPath: result.fullPath,
              },
              resumeContext,
            )
            if (processedResume.restoredAgentDef) {
              updatedMainThreadAgentDefinition =
                processedResume.restoredAgentDef
            }
            logEvent('tengu_session_resumed', {
              entrypoint:
                'ccshare' as AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS,
              success: true,
              resume_duration_ms: Math.round(performance.now() - resumeStart),
            })
          } else {
            logEvent('tengu_session_resumed', {
              entrypoint:
                'ccshare' as AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS,
              success: false,
            })
          }
        } catch (error) {
          logEvent('tengu_session_resumed', {
            entrypoint:
              'ccshare' as AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS,
            success: false,
          })
          logError(error)
          await exitWithError(
            root,
            `Unable to resume from ccshare: ${errorMessage(error)}`,
            () => gracefulShutdown(1),
          )
        }
      } else {
        const resolvedPath = resolve(resume)
        try {
          const resumeStart = performance.now()
          let logOption:
            | Awaited<ReturnType<typeof loadTranscriptFromFile>>
            | undefined
          try {
            // Attempt to load as a transcript file; ENOENT falls through to session-ID handling.
            logOption = await loadTranscriptFromFile(resolvedPath)
          } catch (error) {
            if (!isENOENT(error)) throw error
            // ENOENT: not a file path, fall through to session-ID handling.
          }
          if (logOption) {
            const result = await loadConversationForResume(
              logOption,
              undefined /* sourceFile */,
            )
            if (result) {
              processedResume = await processResumedConversation(
                result,
                {
                  forkSession: !!forkSession,
                  transcriptPath: result.fullPath,
                },
                resumeContext,
              )
              if (processedResume.restoredAgentDef) {
                updatedMainThreadAgentDefinition =
                  processedResume.restoredAgentDef
              }
              logEvent('tengu_session_resumed', {
                entrypoint:
                  'file' as AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS,
                success: true,
                resume_duration_ms: Math.round(performance.now() - resumeStart),
              })
            } else {
              logEvent('tengu_session_resumed', {
                entrypoint:
                  'file' as AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS,
                success: false,
              })
            }
          }
        } catch (error) {
          logEvent('tengu_session_resumed', {
            entrypoint:
              'file' as AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS,
            success: false,
          })
          logError(error)
          await exitWithError(
            root,
            `Unable to load transcript from file: ${resume}`,
            () => gracefulShutdown(1),
          )
        }
      }
    }
  }

  // If not loaded as a file, try as session ID.
  if (maybeSessionId) {
    // Resume specific session by ID.
    const sessionId = maybeSessionId
    try {
      const resumeStart = performance.now()
      // Use matchedLog if available (for cross-worktree resume by custom title).
      // Otherwise fall back to sessionId string (for direct UUID resume).
      const result = await loadConversationForResume(
        matchedLog ?? sessionId,
        undefined,
      )
      if (!result) {
        logEvent('tengu_session_resumed', {
          entrypoint:
            'cli_flag' as AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS,
          success: false,
        })
        return await exitWithError(
          root,
          `No conversation found with session ID: ${sessionId}`,
        )
      }
      const fullPath = matchedLog?.fullPath ?? result.fullPath
      processedResume = await processResumedConversation(
        result,
        {
          forkSession: !!forkSession,
          sessionIdOverride: sessionId,
          transcriptPath: fullPath,
        },
        resumeContext,
      )
      if (processedResume.restoredAgentDef) {
        updatedMainThreadAgentDefinition = processedResume.restoredAgentDef
      }
      logEvent('tengu_session_resumed', {
        entrypoint:
          'cli_flag' as AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS,
        success: true,
        resume_duration_ms: Math.round(performance.now() - resumeStart),
      })
    } catch (error) {
      logEvent('tengu_session_resumed', {
        entrypoint:
          'cli_flag' as AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS,
        success: false,
      })
      logError(error)
      await exitWithError(root, `Failed to resume session ${sessionId}`)
    }
  }

  return {
    processedResume,
    mainThreadAgentDefinition: updatedMainThreadAgentDefinition,
  }
}
