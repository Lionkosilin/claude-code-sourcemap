import type { Root } from 'ink'
import { launchInvalidSettingsDialog } from '../dialogLaunchers.js'
import { gracefulShutdownSync } from '../utils/gracefulShutdown.js'
import { getSettingsWithErrors } from '../utils/settings/settings.js'

export async function showInteractiveSettingsValidationDialog({
  root,
  isNonInteractiveSession,
}: {
  root: Root
  isNonInteractiveSession: boolean
}): Promise<void> {
  // Settings validation is an interactive prompt; print mode must not render it.
  if (isNonInteractiveSession) return

  const { errors } = getSettingsWithErrors()
  const nonMcpErrors = errors.filter(e => !e.mcpErrorMetadata)
  if (nonMcpErrors.length > 0) {
    await launchInvalidSettingsDialog(root, {
      settingsErrors: nonMcpErrors,
      onExit: () => gracefulShutdownSync(1),
    })
  }
}
