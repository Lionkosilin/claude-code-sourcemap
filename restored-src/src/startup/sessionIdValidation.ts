import chalk from 'chalk'
import { sessionIdExists } from '../utils/sessionStorage.js'
import { validateUuid } from '../utils/uuid.js'

export function validateSessionIdOption(sessionId: string | undefined, options: {
  continue?: boolean
  resume?: unknown
  forkSession?: boolean
}, sdkUrl: string | undefined): void {
  if (!sessionId) return

  // --session-id can be used with --continue or --resume when --fork-session is also provided
  // (to specify a custom ID for the forked session)
  if ((options.continue || options.resume) && !options.forkSession) {
    process.stderr.write(chalk.red('Error: --session-id can only be used with --continue or --resume if --fork-session is also specified.\n'))
    process.exit(1)
  }

  // When --sdk-url is provided (bridge/remote mode), the session ID is a
  // server-assigned tagged ID (e.g. "session_local_01...") rather than a
  // UUID. Skip UUID validation and local existence checks in that case.
  if (sdkUrl) return

  const validatedSessionId = validateUuid(sessionId)
  if (!validatedSessionId) {
    process.stderr.write(chalk.red('Error: Invalid session ID. Must be a valid UUID.\n'))
    process.exit(1)
  }

  // Check if session ID already exists
  if (sessionIdExists(validatedSessionId)) {
    process.stderr.write(chalk.red(`Error: Session ID ${validatedSessionId} is already in use.\n`))
    process.exit(1)
  }
}
