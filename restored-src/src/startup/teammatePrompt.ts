import { isAgentSwarmsEnabled } from '../utils/agentSwarmsEnabled.js'

export type TeammatePromptOptions = {
  agentId?: string
  agentName?: string
  teamName?: string
}

export function appendTeammatePromptAddendum(
  appendSystemPrompt: string | undefined,
  teammateOpts: TeammatePromptOptions | undefined,
  getAddendum: () => string,
): string | undefined {
  if (!isAgentSwarmsEnabled() || !teammateOpts?.agentId || !teammateOpts?.agentName || !teammateOpts?.teamName) {
    return appendSystemPrompt
  }

  const addendum = getAddendum()
  return appendSystemPrompt ? `${appendSystemPrompt}\n\n${addendum}` : addendum
}
