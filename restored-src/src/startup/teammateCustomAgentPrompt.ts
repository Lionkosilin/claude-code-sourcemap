import { type AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS, logEvent } from '../services/analytics/index.js'
import type { AgentDefinition } from '../tools/AgentTool/loadAgentsDir.js'
import { isAgentSwarmsEnabled } from '../utils/agentSwarmsEnabled.js'
import { logForDebugging } from '../utils/debug.js'

export type TeammateCustomAgentPromptOptions = {
  agentId?: string
  agentName?: string
  teamName?: string
  agentType?: string
}

export function appendTeammateCustomAgentPrompt({
  appendSystemPrompt,
  teammateOpts,
  activeAgents,
}: {
  appendSystemPrompt: string | undefined
  teammateOpts: TeammateCustomAgentPromptOptions | undefined
  activeAgents: AgentDefinition[]
}): string | undefined {
  // For tmux teammates with --agent-type, append the custom agent's prompt.
  if (
    !isAgentSwarmsEnabled() ||
    !teammateOpts?.agentId ||
    !teammateOpts?.agentName ||
    !teammateOpts?.teamName ||
    !teammateOpts?.agentType
  ) {
    return appendSystemPrompt
  }

  // Look up the custom agent definition.
  const customAgent = activeAgents.find(
    agent => agent.agentType === teammateOpts.agentType,
  )
  if (!customAgent) {
    logForDebugging(
      `[teammate] Custom agent ${teammateOpts.agentType} not found in available agents`,
    )
    return appendSystemPrompt
  }

  // Get the prompt - need to handle both built-in and custom agents.
  let customPrompt: string | undefined
  if (customAgent.source === 'built-in') {
    // Built-in agents have getSystemPrompt that takes toolUseContext.
    // We can't access full toolUseContext here, so skip for now.
    logForDebugging(
      `[teammate] Built-in agent ${teammateOpts.agentType} - skipping custom prompt (not supported)`,
    )
  } else {
    // Custom agents have getSystemPrompt that takes no args.
    customPrompt = customAgent.getSystemPrompt()
  }

  // Log agent memory loaded event for tmux teammates.
  if (customAgent.memory) {
    logEvent('tengu_agent_memory_loaded', {
      ...("external" === 'ant' && {
        agent_type:
          customAgent.agentType as AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS,
      }),
      scope:
        customAgent.memory as AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS,
      source: 'teammate' as AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS,
    })
  }

  if (!customPrompt) {
    return appendSystemPrompt
  }

  const customInstructions = `\n# Custom Agent Instructions\n${customPrompt}`
  return appendSystemPrompt
    ? `${appendSystemPrompt}\n\n${customInstructions}`
    : customInstructions
}
