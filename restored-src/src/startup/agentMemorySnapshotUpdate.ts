import { feature } from 'bun:bundle'
import { launchSnapshotUpdateDialog } from '../dialogLaunchers.js'
import type { Root } from '../ink.js'
import {
  type AgentDefinition,
  isCustomAgent,
} from '../tools/AgentTool/loadAgentsDir.js'

export async function processPendingAgentMemorySnapshotUpdate({
  root,
  inputPrompt,
  mainThreadAgentDefinition,
}: {
  root: Root
  inputPrompt: string | undefined
  mainThreadAgentDefinition: AgentDefinition | undefined
}): Promise<string | undefined> {
  if (
    !feature('AGENT_MEMORY_SNAPSHOT') ||
    !mainThreadAgentDefinition ||
    !isCustomAgent(mainThreadAgentDefinition) ||
    !mainThreadAgentDefinition.memory ||
    !mainThreadAgentDefinition.pendingSnapshotUpdate
  ) {
    return inputPrompt
  }

  const agentDef = mainThreadAgentDefinition
  const agentType = agentDef.agentType
  const memory = agentDef.memory
  const snapshotTimestamp = agentDef.pendingSnapshotUpdate.snapshotTimestamp
  const choice = await launchSnapshotUpdateDialog(root, {
    agentType,
    scope: memory,
    snapshotTimestamp,
  })

  let updatedInputPrompt = inputPrompt
  if (choice === 'merge') {
    const { buildMergePrompt } = await import(
      '../components/agents/SnapshotUpdateDialog.js'
    )
    const mergePrompt = buildMergePrompt(agentType, memory)
    updatedInputPrompt = inputPrompt ? `${mergePrompt}\n\n${inputPrompt}` : mergePrompt
  }

  agentDef.pendingSnapshotUpdate = undefined
  return updatedInputPrompt
}
