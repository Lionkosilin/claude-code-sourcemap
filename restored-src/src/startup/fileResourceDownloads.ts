import chalk from 'chalk'
import { getOauthConfig } from '../constants/oauth.js'
import { type DownloadResult, downloadSessionFiles, type FilesApiConfig, parseFileSpecs } from '../services/api/filesApi.js'
import { getSessionId } from '../bootstrap/state.js'
import { getSessionIngressAuthToken } from '../utils/sessionIngressAuth.js'

export type FileDownloadPromise = Promise<DownloadResult[]> | undefined

export function startFileResourceDownloads(options: {
  file?: string[]
}): FileDownloadPromise {
  const fileSpecs = options.file
  if (!fileSpecs || fileSpecs.length === 0) return undefined

  // Get session ingress token (provided by EnvManager via CLAUDE_CODE_SESSION_ACCESS_TOKEN)
  const sessionToken = getSessionIngressAuthToken()
  if (!sessionToken) {
    process.stderr.write(chalk.red('Error: Session token required for file downloads. CLAUDE_CODE_SESSION_ACCESS_TOKEN must be set.\n'))
    process.exit(1)
  }

  // Resolve session ID: prefer remote session ID, fall back to internal session ID
  const fileSessionId = process.env.CLAUDE_CODE_REMOTE_SESSION_ID || getSessionId()
  const files = parseFileSpecs(fileSpecs)
  if (files.length === 0) return undefined

  // Use ANTHROPIC_BASE_URL if set (by EnvManager), otherwise use OAuth config.
  // This ensures consistency with session ingress API in all environments.
  const config: FilesApiConfig = {
    baseUrl: process.env.ANTHROPIC_BASE_URL || getOauthConfig().BASE_API_URL,
    oauthToken: sessionToken,
    sessionId: fileSessionId,
  }

  // Start download without blocking startup - await before REPL renders.
  return downloadSessionFiles(files, config)
}
