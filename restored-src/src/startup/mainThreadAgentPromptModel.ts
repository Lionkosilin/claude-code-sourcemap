import { setMainLoopModelOverride } from '../bootstrap/state.js'
import type { AgentDefinition } from '../tools/AgentTool/loadAgentsDir.js'
import {
  type ModelName,
  parseUserSpecifiedModel,
} from '../utils/model/model.js'

export type PreparedMainThreadAgentPromptModel = {
  inputPrompt: string | AsyncIterable<string>
  effectiveModel: ModelName | undefined
}

export function prepareMainThreadAgentPromptAndModel({
  inputPrompt,
  mainThreadAgentDefinition,
  userSpecifiedModel,
}: {
  inputPrompt: string | AsyncIterable<string>
  mainThreadAgentDefinition: AgentDefinition | undefined
  userSpecifiedModel: ModelName | undefined
}): PreparedMainThreadAgentPromptModel {
  // initialPrompt goes first so its slash command (if any) is processed;
  // user-provided text becomes trailing context.
  // Only concatenate when inputPrompt is a string. When it's an
  // AsyncIterable (SDK stream-json mode), template interpolation would
  // call .toString() producing "[object Object]". The AsyncIterable case
  // is handled in print.ts via structuredIO.prependUserMessage().
  if (mainThreadAgentDefinition?.initialPrompt) {
    if (typeof inputPrompt === 'string') {
      inputPrompt = inputPrompt
        ? `${mainThreadAgentDefinition.initialPrompt}\n\n${inputPrompt}`
        : mainThreadAgentDefinition.initialPrompt
    } else if (!inputPrompt) {
      inputPrompt = mainThreadAgentDefinition.initialPrompt
    }
  }

  // Compute effective model early so hooks can run in parallel with MCP.
  // If user didn't specify a model but agent has one, use the agent's model.
  let effectiveModel = userSpecifiedModel
  if (
    !effectiveModel &&
    mainThreadAgentDefinition?.model &&
    mainThreadAgentDefinition.model !== 'inherit'
  ) {
    effectiveModel = parseUserSpecifiedModel(mainThreadAgentDefinition.model)
  }
  setMainLoopModelOverride(effectiveModel)

  return {
    inputPrompt,
    effectiveModel,
  }
}
