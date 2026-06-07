import { processSessionStartHooks } from '../utils/sessionStart.js'

export type InteractiveSessionStartHooksPromise = ReturnType<
  typeof processSessionStartHooks
>

export function startInteractiveSessionStartHooks({
  initOnly,
  init,
  maintenance,
  isNonInteractiveSession,
  continueOption,
  resume,
  agentType,
  model,
}: {
  initOnly: boolean | undefined
  init: boolean | undefined
  maintenance: boolean | undefined
  isNonInteractiveSession: boolean
  continueOption: boolean | undefined
  resume: string | boolean | undefined
  agentType: string | undefined
  model: string | undefined
}): InteractiveSessionStartHooksPromise | null {
  // Start hooks early so they run in parallel with MCP connections.
  // Skip for initOnly/init/maintenance (handled separately), non-interactive
  // (handled via setupTrigger), and resume/continue (conversationRecovery.ts
  // fires 'resume' instead — without this guard, hooks fire TWICE on /resume
  // and the second systemMessage clobbers the first. gh-30825)
  if (
    initOnly ||
    init ||
    maintenance ||
    isNonInteractiveSession ||
    continueOption ||
    resume
  ) {
    return null
  }

  return processSessionStartHooks('startup', {
    agentType,
    model,
  })
}
