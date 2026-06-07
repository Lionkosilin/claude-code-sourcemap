import { feature } from 'bun:bundle'
import type { ToolPermissionContext } from '../Tool.js'
import type { AppStateStore } from '../state/AppStateStore.js'
import {
  checkAndDisableBypassPermissions,
  verifyAutoModeGateAccess,
} from '../utils/permissions/permissionSetup.js'

export function kickOffHeadlessPermissionChecks({
  toolPermissionContext,
  allowDangerouslySkipPermissions,
  headlessStore,
}: {
  toolPermissionContext: ToolPermissionContext
  allowDangerouslySkipPermissions: boolean
  headlessStore: AppStateStore
}): void {
  // Runs in parallel to the code below, to avoid blocking the main loop.
  if (
    toolPermissionContext.mode === 'bypassPermissions' ||
    allowDangerouslySkipPermissions
  ) {
    void checkAndDisableBypassPermissions(toolPermissionContext)
  }

  // Gated on TRANSCRIPT_CLASSIFIER so the GrowthBook kill switch runs for external builds too.
  if (feature('TRANSCRIPT_CLASSIFIER')) {
    void verifyAutoModeGateAccess(
      toolPermissionContext,
      headlessStore.getState().fastMode,
    ).then(({ updateContext }) => {
      headlessStore.setState(prev => {
        const nextCtx = updateContext(prev.toolPermissionContext)
        if (nextCtx === prev.toolPermissionContext) return prev
        return {
          ...prev,
          toolPermissionContext: nextCtx,
        }
      })
    })
  }
}
