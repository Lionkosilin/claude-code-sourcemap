import { feature } from 'bun:bundle'
import type { ToolPermissionContext } from '../Tool.js'
import { assertMinVersion } from '../utils/autoUpdater.js'
import { logForDebugging } from '../utils/debug.js'
import {
  type DangerousPermissionInfo,
  initializeToolPermissionContext,
  removeDangerousPermissions,
  stripDangerousPermissionsForAutoMode,
} from '../utils/permissions/permissionSetup.js'
import type { PermissionMode } from '../types/permissions.js'

export type PreparedToolPermissionContext = {
  toolPermissionContext: ToolPermissionContext
  overlyBroadBashPermissions: DangerousPermissionInfo[]
}

export async function prepareToolPermissionContext({
  allowedTools,
  disallowedTools,
  baseTools,
  permissionMode,
  allowDangerouslySkipPermissions,
  addDir,
}: {
  allowedTools: string[]
  disallowedTools: string[]
  baseTools: string[]
  permissionMode: PermissionMode
  allowDangerouslySkipPermissions: boolean
  addDir: string[]
}): Promise<PreparedToolPermissionContext> {
  // This await replaces blocking existsSync/statSync calls that were already in
  // the startup path. Wall-clock time is unchanged; we just yield to the event
  // loop during the fs I/O instead of blocking it. See #19661.
  const initResult = await initializeToolPermissionContext({
    allowedToolsCli: allowedTools,
    disallowedToolsCli: disallowedTools,
    baseToolsCli: baseTools,
    permissionMode,
    allowDangerouslySkipPermissions,
    addDirs: addDir,
  })
  let toolPermissionContext = initResult.toolPermissionContext
  const {
    warnings,
    dangerousPermissions,
    overlyBroadBashPermissions,
  } = initResult

  // Handle overly broad shell allow rules for ant users (Bash(*), PowerShell(*))
  if ("external" === 'ant' && overlyBroadBashPermissions.length > 0) {
    for (const permission of overlyBroadBashPermissions) {
      logForDebugging(`Ignoring overly broad shell permission ${permission.ruleDisplay} from ${permission.sourceDisplay}`)
    }
    toolPermissionContext = removeDangerousPermissions(toolPermissionContext, overlyBroadBashPermissions)
  }
  if (feature('TRANSCRIPT_CLASSIFIER') && dangerousPermissions.length > 0) {
    toolPermissionContext = stripDangerousPermissionsForAutoMode(toolPermissionContext)
  }

  // Print any warnings from initialization
  warnings.forEach(warning => {
    // biome-ignore lint/suspicious/noConsole:: intentional console output
    console.error(warning)
  })
  void assertMinVersion()

  return {
    toolPermissionContext,
    overlyBroadBashPermissions,
  }
}
