import {
  type AgentDefinition,
  type AgentDefinitionsResult,
  getActiveAgentsFromList,
  parseAgentsFromJson,
} from '../tools/AgentTool/loadAgentsDir.js'
import { safeParseJSON } from '../utils/json.js'
import { logError } from '../utils/log.js'

export function mergeCliAgents({
  agentsJson,
  agentDefinitionsResult,
}: {
  agentsJson: string | undefined
  agentDefinitionsResult: AgentDefinitionsResult
}): AgentDefinitionsResult {
  // Parse CLI agents if provided via --agents flag
  let cliAgents: AgentDefinition[] = []
  if (agentsJson) {
    try {
      const parsedAgents = safeParseJSON(agentsJson)
      if (parsedAgents) {
        cliAgents = parseAgentsFromJson(parsedAgents, 'flagSettings')
      }
    } catch (error) {
      logError(error)
    }
  }

  // Merge CLI agents with existing ones
  const allAgents = [...agentDefinitionsResult.allAgents, ...cliAgents]
  return {
    ...agentDefinitionsResult,
    allAgents,
    activeAgents: getActiveAgentsFromList(allAgents),
  }
}
