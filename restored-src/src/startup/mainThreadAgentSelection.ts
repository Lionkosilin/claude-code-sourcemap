import { type AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS, logEvent } from '../services/analytics/index.js'
import { setMainThreadAgentType } from '../bootstrap/state.js'
import {
  type AgentDefinition,
  type AgentDefinitionsResult,
  isBuiltInAgent,
} from '../tools/AgentTool/loadAgentsDir.js'
import { logForDebugging } from '../utils/debug.js'
import { saveAgentSetting } from '../utils/sessionStorage.js'
import { getInitialSettings } from '../utils/settings/settings.js'

export type MainThreadAgentSelection = {
  agentSetting: string | undefined
  mainThreadAgentDefinition: AgentDefinition | undefined
  systemPrompt: string | undefined
}

export function selectMainThreadAgent({
  agentDefinitions,
  agentCli,
  isNonInteractiveSession,
  systemPrompt,
}: {
  agentDefinitions: AgentDefinitionsResult
  agentCli: string | undefined
  isNonInteractiveSession: boolean
  systemPrompt: string | undefined
}): MainThreadAgentSelection {
  // Look up main thread agent from CLI flag or settings
  const agentSetting = agentCli ?? getInitialSettings().agent
  let mainThreadAgentDefinition: AgentDefinition | undefined
  if (agentSetting) {
    mainThreadAgentDefinition = agentDefinitions.activeAgents.find(
      agent => agent.agentType === agentSetting,
    )
    if (!mainThreadAgentDefinition) {
      logForDebugging(
        `Warning: agent "${agentSetting}" not found. ` +
          `Available agents: ${agentDefinitions.activeAgents.map(a => a.agentType).join(', ')}. ` +
          `Using default behavior.`,
      )
    }
  }

  // Store the main thread agent type in bootstrap state so hooks can access it
  setMainThreadAgentType(mainThreadAgentDefinition?.agentType)

  // Log agent flag usage - only log agent name for built-in agents to avoid leaking custom agent names
  if (mainThreadAgentDefinition) {
    logEvent('tengu_agent_flag', {
      agentType: isBuiltInAgent(mainThreadAgentDefinition)
        ? mainThreadAgentDefinition.agentType as AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS
        : 'custom' as AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS,
      ...(agentCli && {
        source: 'cli' as AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS,
      }),
    })
  }

  // Persist agent setting to session transcript for resume view display and restoration
  if (mainThreadAgentDefinition?.agentType) {
    saveAgentSetting(mainThreadAgentDefinition.agentType)
  }

  // Apply the agent's system prompt for non-interactive sessions
  // (interactive mode uses buildEffectiveSystemPrompt instead)
  if (
    isNonInteractiveSession &&
    mainThreadAgentDefinition &&
    !systemPrompt &&
    !isBuiltInAgent(mainThreadAgentDefinition)
  ) {
    const agentSystemPrompt = mainThreadAgentDefinition.getSystemPrompt()
    if (agentSystemPrompt) {
      systemPrompt = agentSystemPrompt
    }
  }

  return {
    agentSetting,
    mainThreadAgentDefinition,
    systemPrompt,
  }
}
