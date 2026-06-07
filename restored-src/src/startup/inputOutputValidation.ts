import { writeToStderr } from '../utils/process.js'

export function validateInputOutputOptions({
  inputFormat,
  outputFormat,
  sdkUrl,
  replayUserMessages,
  effectiveIncludePartialMessages,
  sessionPersistence,
  isNonInteractiveSession,
}: {
  inputFormat: string | undefined
  outputFormat: string | undefined
  sdkUrl: string | undefined
  replayUserMessages: boolean | undefined
  effectiveIncludePartialMessages: boolean
  sessionPersistence: boolean | undefined
  isNonInteractiveSession: boolean
}): void {
  if (inputFormat && inputFormat !== 'text' && inputFormat !== 'stream-json') {
    // biome-ignore lint/suspicious/noConsole:: intentional console output
    console.error(`Error: Invalid input format "${inputFormat}".`)
    process.exit(1)
  }
  if (inputFormat === 'stream-json' && outputFormat !== 'stream-json') {
    // biome-ignore lint/suspicious/noConsole:: intentional console output
    console.error(`Error: --input-format=stream-json requires output-format=stream-json.`)
    process.exit(1)
  }

  // Validate sdkUrl is only used with appropriate formats (formats are auto-set above)
  if (sdkUrl) {
    if (inputFormat !== 'stream-json' || outputFormat !== 'stream-json') {
      // biome-ignore lint/suspicious/noConsole:: intentional console output
      console.error(`Error: --sdk-url requires both --input-format=stream-json and --output-format=stream-json.`)
      process.exit(1)
    }
  }

  // Validate replayUserMessages is only used with stream-json formats
  if (replayUserMessages) {
    if (inputFormat !== 'stream-json' || outputFormat !== 'stream-json') {
      // biome-ignore lint/suspicious/noConsole:: intentional console output
      console.error(`Error: --replay-user-messages requires both --input-format=stream-json and --output-format=stream-json.`)
      process.exit(1)
    }
  }

  // Validate includePartialMessages is only used with print mode and stream-json output
  if (effectiveIncludePartialMessages) {
    if (!isNonInteractiveSession || outputFormat !== 'stream-json') {
      writeToStderr(`Error: --include-partial-messages requires --print and --output-format=stream-json.`)
      process.exit(1)
    }
  }

  // Validate --no-session-persistence is only used with print mode
  if (sessionPersistence === false && !isNonInteractiveSession) {
    writeToStderr(`Error: --no-session-persistence can only be used with --print mode.`)
    process.exit(1)
  }
}
