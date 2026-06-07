import { logForDebugging } from '../utils/debug.js'

export function shouldSkipAfterGracefulShutdown(): boolean {
  if (process.exitCode === undefined) return false

  logForDebugging('Graceful shutdown initiated, skipping further initialization')
  return true
}
