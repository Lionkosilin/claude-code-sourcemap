import { feature } from 'bun:bundle'
import type { PermissionMode } from '../types/permissions.js'
import { setSessionBypassPermissionsMode } from '../bootstrap/state.js'
import {
  initialPermissionModeFromCLI,
  isDefaultPermissionModeAuto,
} from '../utils/permissions/permissionSetup.js'

export type PreparedPermissionMode = {
  permissionMode: PermissionMode
  permissionModeNotification?: string
}

export function preparePermissionMode(options: {
  enableAutoMode?: boolean
}, permissionModeCli: string | undefined, dangerouslySkipPermissions: boolean | undefined, setAutoModeFlagCli?: (passed: boolean) => void): PreparedPermissionMode {
  const {
    mode: permissionMode,
    notification: permissionModeNotification,
  } = initialPermissionModeFromCLI({
    permissionModeCli,
    dangerouslySkipPermissions,
  })

  // Store session bypass permissions mode for trust dialog check
  setSessionBypassPermissionsMode(permissionMode === 'bypassPermissions')
  if (feature('TRANSCRIPT_CLASSIFIER')) {
    // autoModeFlagCli is the "did the user intend auto this session" signal.
    // Set when: --enable-auto-mode, --permission-mode auto, resolved mode
    // is auto, OR settings defaultMode is auto but the gate denied it
    // (permissionMode resolved to default with no explicit CLI override).
    // Used by verifyAutoModeGateAccess to decide whether to notify on
    // auto-unavailable, and by tengu_auto_mode_config opt-in carousel.
    if (options.enableAutoMode || permissionModeCli === 'auto' || permissionMode === 'auto' || !permissionModeCli && isDefaultPermissionModeAuto()) {
      setAutoModeFlagCli?.(true)
    }
  }

  return {
    permissionMode,
    permissionModeNotification,
  }
}
