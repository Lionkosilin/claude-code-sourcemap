import chalk from 'chalk'
import type { Root } from '../ink.js'
import { setOriginalCwd, setTeleportedSessionInfo } from '../bootstrap/state.js'
import {
  launchTeleportRepoMismatchDialog,
  launchTeleportResumeWrapper,
} from '../dialogLaunchers.js'
import {
  type AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS,
  logEvent,
} from '../services/analytics/index.js'
import type { Message as MessageType } from '../types/message.js'
import { logForDebugging } from '../utils/debug.js'
import { errorMessage, TeleportOperationError } from '../utils/errors.js'
import {
  filterExistingPaths,
  getKnownPathsForRepo,
} from '../utils/githubRepoPathMapping.js'
import { gracefulShutdown } from '../utils/gracefulShutdown.js'
import { logError } from '../utils/log.js'
import { setCwd } from '../utils/Shell.js'
import { fetchSession } from '../utils/teleport/api.js'
import {
  checkOutTeleportedSessionBranch,
  processMessagesForTeleportResume,
  validateGitState,
  validateSessionRepository,
} from '../utils/teleport.js'

export async function resumeTeleportSession({
  root,
  teleport,
}: {
  root: Root
  teleport: string | true
}): Promise<MessageType[] | null> {
  if (teleport === true || teleport === '') {
    // Interactive mode: show task selector and handle resume.
    logEvent('tengu_teleport_interactive_mode', {})
    logForDebugging('selectAndResumeTeleportTask: Starting teleport flow...')
    const teleportResult = await launchTeleportResumeWrapper(root)
    if (!teleportResult) {
      // User cancelled or error occurred.
      await gracefulShutdown(0)
      process.exit(0)
    }
    const { branchError } = await checkOutTeleportedSessionBranch(
      teleportResult.branch,
    )
    return processMessagesForTeleportResume(teleportResult.log, branchError)
  } else if (typeof teleport === 'string') {
    logEvent('tengu_teleport_resume_session', {
      mode: 'direct' as AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS,
    })
    try {
      // First, fetch session and validate repository before checking git state.
      const sessionData = await fetchSession(teleport)
      const repoValidation = await validateSessionRepository(sessionData)

      // Handle repo mismatch or not in repo cases.
      if (
        repoValidation.status === 'mismatch' ||
        repoValidation.status === 'not_in_repo'
      ) {
        const sessionRepo = repoValidation.sessionRepo
        if (sessionRepo) {
          // Check for known paths.
          const knownPaths = getKnownPathsForRepo(sessionRepo)
          const existingPaths = await filterExistingPaths(knownPaths)
          if (existingPaths.length > 0) {
            // Show directory switch dialog.
            const selectedPath = await launchTeleportRepoMismatchDialog(root, {
              targetRepo: sessionRepo,
              initialPaths: existingPaths,
            })
            if (selectedPath) {
              // Change to the selected directory.
              process.chdir(selectedPath)
              setCwd(selectedPath)
              setOriginalCwd(selectedPath)
            } else {
              // User cancelled.
              await gracefulShutdown(0)
            }
          } else {
            // No known paths - show original error.
            throw new TeleportOperationError(
              `You must run claude --teleport ${teleport} from a checkout of ${sessionRepo}.`,
              chalk.red(
                `You must run claude --teleport ${teleport} from a checkout of ${chalk.bold(sessionRepo)}.\n`,
              ),
            )
          }
        }
      } else if (repoValidation.status === 'error') {
        throw new TeleportOperationError(
          repoValidation.errorMessage || 'Failed to validate session',
          chalk.red(
            `Error: ${repoValidation.errorMessage || 'Failed to validate session'}\n`,
          ),
        )
      }
      await validateGitState()

      // Use progress UI for teleport.
      const { teleportWithProgress } = await import(
        '../components/TeleportProgress.js'
      )
      const result = await teleportWithProgress(root, teleport)
      // Track teleported session for reliability logging.
      setTeleportedSessionInfo({
        sessionId: teleport,
      })
      return result.messages
    } catch (error) {
      if (error instanceof TeleportOperationError) {
        process.stderr.write(error.formattedMessage + '\n')
      } else {
        logError(error)
        process.stderr.write(chalk.red(`Error: ${errorMessage(error)}\n`))
      }
      await gracefulShutdown(1)
    }
  }

  return null
}
