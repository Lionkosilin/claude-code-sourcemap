import { feature } from 'bun:bundle'
import { logEvent } from '../services/analytics/index.js'
import { getCwd } from '../utils/cwd.js'
import { buildDeepLinkBanner } from '../utils/deepLink/banner.js'
import { createSystemMessage } from '../utils/messages.js'

type InitialMessage = ReturnType<typeof createSystemMessage>

export function prepareFreshSessionInitialMessages({
  deepLinkOrigin,
  prefill,
  deepLinkRepo,
  deepLinkLastFetch,
  hookMessages,
}: {
  deepLinkOrigin: string | undefined
  prefill: string | undefined
  deepLinkRepo: string | undefined
  deepLinkLastFetch: number | undefined
  hookMessages: InitialMessage[]
}): InitialMessage[] | undefined {
  // If launched via a deep link, show a provenance banner so the user
  // knows the session originated externally. Linux xdg-open and browsers
  // with "always allow" set dispatch the link with no OS-level confirmation,
  // so this is the only signal the user gets that the prompt — and the
  // working directory / CLAUDE.md it implies — came from an external source
  // rather than something they typed.
  let deepLinkBanner: InitialMessage | null = null
  if (feature('LODESTONE')) {
    if (deepLinkOrigin) {
      logEvent('tengu_deep_link_opened', {
        has_prefill: Boolean(prefill),
        has_repo: Boolean(deepLinkRepo),
      })
      deepLinkBanner = createSystemMessage(
        buildDeepLinkBanner({
          cwd: getCwd(),
          prefillLength: prefill?.length,
          repo: deepLinkRepo,
          lastFetch:
            deepLinkLastFetch !== undefined
              ? new Date(deepLinkLastFetch)
              : undefined,
        }),
        'warning',
      )
    } else if (prefill) {
      deepLinkBanner = createSystemMessage(
        'Launched with a pre-filled prompt — review it before pressing Enter.',
        'warning',
      )
    }
  }

  return deepLinkBanner
    ? [deepLinkBanner, ...hookMessages]
    : hookMessages.length > 0
      ? hookMessages
      : undefined
}
