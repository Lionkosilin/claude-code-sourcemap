import chalk from 'chalk'
import type { exitWithError as exitWithErrorType } from '../interactiveHelpers.js'
import { count } from '../utils/array.js'
import { errorMessage } from '../utils/errors.js'
import type { FileDownloadPromise } from './fileResourceDownloads.js'

type ExitWithError = typeof exitWithErrorType

export async function waitForResumeFileDownloads({
  root,
  fileDownloadPromise,
  exitWithError,
}: {
  root: Parameters<ExitWithError>[0]
  fileDownloadPromise: FileDownloadPromise
  exitWithError: ExitWithError
}): Promise<void> {
  // Await file downloads before rendering REPL (files must be available).
  if (!fileDownloadPromise) return

  try {
    const results = await fileDownloadPromise
    const failedCount = count(results, r => !r.success)
    if (failedCount > 0) {
      process.stderr.write(
        chalk.yellow(
          `Warning: ${failedCount}/${results.length} file(s) failed to download.\n`,
        ),
      )
    }
  } catch (error) {
    return await exitWithError(
      root,
      `Error downloading files: ${errorMessage(error)}`,
    )
  }
}
