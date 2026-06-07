import { refreshGrowthBookAfterAuthChange } from '../services/analytics/growthbook.js'
import { refreshPolicyLimits } from '../services/policyLimits/index.js'
import { refreshRemoteManagedSettings } from '../services/remoteManagedSettings/index.js'
import { resetUserCache } from '../utils/user.js'

export function processPostOnboardingAuthRefresh({
  prompt,
  onboardingShown,
}: {
  prompt: string | undefined
  onboardingShown: boolean
}): string | undefined {
  let updatedPrompt = prompt

  // Skip executing /login if we just completed onboarding for it.
  if (onboardingShown && prompt?.trim().toLowerCase() === '/login') {
    updatedPrompt = ''
  }

  if (!onboardingShown) {
    return updatedPrompt
  }

  // Refresh auth-dependent services now that the user has logged in during onboarding.
  // Keep in sync with the post-login logic in src/commands/login/login.tsx.
  void refreshRemoteManagedSettings()
  void refreshPolicyLimits()
  // Clear user data cache BEFORE GrowthBook refresh so it picks up fresh credentials.
  resetUserCache()
  // Refresh GrowthBook after login to get updated feature flags (e.g., for claude.ai MCPs).
  refreshGrowthBookAfterAuthChange()
  // Clear any stale trusted device token then enroll for Remote Control.
  // Both self-gate on tengu_sessions_elevated_auth_enforcement internally:
  // enrollTrustedDevice() via checkGate_CACHED_OR_BLOCKING (awaits the
  // GrowthBook reinit above), clearTrustedDeviceToken() via the sync cached
  // check (acceptable since clear is idempotent).
  void import('../bridge/trustedDevice.js').then(m => {
    m.clearTrustedDeviceToken()
    return m.enrollTrustedDevice()
  })

  return updatedPrompt
}
