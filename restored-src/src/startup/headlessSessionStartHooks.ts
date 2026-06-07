import { processSessionStartHooks } from '../utils/sessionStart.js'

export type HeadlessSessionStartHooksPromise = ReturnType<
  typeof processSessionStartHooks
>

export function startHeadlessSessionStartHooks({
  continueOption,
  resume,
  teleport,
  setupTrigger,
}: {
  continueOption: boolean | undefined
  resume: string | boolean | undefined
  teleport: string | true | null | undefined
  setupTrigger: 'init' | 'maintenance' | undefined
}): HeadlessSessionStartHooksPromise | undefined {
  if (continueOption || resume || teleport || setupTrigger) {
    return undefined
  }

  const sessionStartHooksPromise = processSessionStartHooks('startup')
  // Suppress transient unhandledRejection if this rejects before
  // loadInitialMessages awaits it. Downstream await still observes the
  // rejection — this just prevents the spurious global handler fire.
  sessionStartHooksPromise.catch(() => {})
  return sessionStartHooksPromise
}
