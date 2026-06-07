import { isBareMode } from '../utils/envUtils.js'
import { profileCheckpoint } from '../utils/startupProfiler.js'
import { startDeferredPrefetches } from './deferredPrefetches.js'
import { logSessionTelemetry } from './telemetry.js'

export type HeadlessPrintRunner =
  typeof import('../cli/print.js')['runHeadless']

export async function prepareHeadlessPrintRuntime(): Promise<HeadlessPrintRunner> {
  if (!isBareMode()) {
    startDeferredPrefetches()
    void import('../utils/backgroundHousekeeping.js').then(m =>
      m.startBackgroundHousekeeping(),
    )
    if ("external" === 'ant') {
      void import('../utils/sdkHeapDumpMonitor.js').then(m =>
        m.startSdkMemoryMonitor(),
      )
    }
  }

  logSessionTelemetry()
  profileCheckpoint('before_print_import')
  const { runHeadless } = await import('src/cli/print.js')
  profileCheckpoint('after_print_import')
  return runHeadless
}
