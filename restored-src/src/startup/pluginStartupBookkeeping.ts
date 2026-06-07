import { cleanupOrphanedPluginVersionsInBackground } from '../utils/plugins/cacheUtils.js'
import { initializeVersionedPlugins } from '../utils/plugins/installedPluginsManager.js'
import { getGlobExclusionsForPluginCache } from '../utils/plugins/orphanedPluginFilter.js'
import { isBareMode } from '../utils/envUtils.js'
import { profileCheckpoint } from '../utils/startupProfiler.js'

export async function runPluginStartupBookkeeping({
  isNonInteractiveSession,
}: {
  isNonInteractiveSession: boolean
}): Promise<void> {
  // --bare / SIMPLE skips plugin install/upgrade bookkeeping.
  if (isBareMode()) return

  if (isNonInteractiveSession) {
    // In headless mode, await to ensure plugin sync completes before CLI exits.
    await initializeVersionedPlugins()
    profileCheckpoint('action_after_plugins_init')
    void cleanupOrphanedPluginVersionsInBackground().then(() =>
      getGlobExclusionsForPluginCache(),
    )
    return
  }

  // In interactive mode, fire-and-forget; this does not affect the current session.
  void initializeVersionedPlugins().then(async () => {
    profileCheckpoint('action_after_plugins_init')
    await cleanupOrphanedPluginVersionsInBackground()
    void getGlobExclusionsForPluginCache()
  })
}
