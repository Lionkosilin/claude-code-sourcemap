import { feature } from 'bun:bundle'
import type { ToolPermissionContext, Tools } from '../Tool.js'
import { getTools } from '../tools.js'
import { isEnvTruthy } from '../utils/envUtils.js'
import { profileCheckpoint } from '../utils/startupProfiler.js'

type GetInputPrompt = (
  prompt: string,
  inputFormat: 'text' | 'stream-json',
) => Promise<string | AsyncIterable<string>>

export type PreparedPromptAndTools = {
  inputPrompt: string | AsyncIterable<string>
  tools: Tools
}

export async function preparePromptAndTools({
  prompt,
  inputFormat,
  options,
  toolPermissionContext,
  getInputPrompt,
  maybeActivateProactive,
}: {
  prompt: string | undefined
  inputFormat: string | undefined
  options: unknown
  toolPermissionContext: ToolPermissionContext
  getInputPrompt: GetInputPrompt
  maybeActivateProactive: (options: unknown) => void
}): Promise<PreparedPromptAndTools> {
  const effectivePrompt = prompt || ''
  const inputPrompt = await getInputPrompt(
    effectivePrompt,
    (inputFormat ?? 'text') as 'text' | 'stream-json',
  )
  profileCheckpoint('action_after_input_prompt')

  // Activate proactive mode BEFORE getTools() so SleepTool.isEnabled()
  // (which returns isProactiveActive()) passes and Sleep is included.
  // The later REPL-path maybeActivateProactive() calls are idempotent.
  maybeActivateProactive(options)
  let tools = getTools(toolPermissionContext)

  // Apply coordinator mode tool filtering for headless path
  // (mirrors useMergedTools.ts filtering for REPL/interactive path)
  if (
    feature('COORDINATOR_MODE') &&
    isEnvTruthy(process.env.CLAUDE_CODE_COORDINATOR_MODE)
  ) {
    const { applyCoordinatorToolFilter } = await import('../utils/toolPool.js')
    tools = applyCoordinatorToolFilter(tools)
  }
  profileCheckpoint('action_tools_loaded')

  return {
    inputPrompt,
    tools,
  }
}
