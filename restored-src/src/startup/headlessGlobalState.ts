import {
  setSdkBetas,
  setSessionPersistenceDisabled,
} from '../bootstrap/state.js'
import { filterAllowedSdkBetas } from '../utils/betas.js'

export function prepareHeadlessGlobalState({
  sessionPersistence,
  betas,
}: {
  sessionPersistence: boolean | undefined
  betas: string[] | undefined
}): void {
  // Set global state for session persistence
  if (sessionPersistence === false) {
    setSessionPersistenceDisabled(true)
  }

  // Store SDK betas in global state for context window calculation
  // Only store allowed betas (filters by allowlist and subscriber status)
  setSdkBetas(filterAllowedSdkBetas(betas))
}
