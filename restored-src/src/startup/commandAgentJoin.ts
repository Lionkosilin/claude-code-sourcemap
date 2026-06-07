import { getCommands } from '../commands.js'
import type { Command } from '../types/command.js'
import {
  type AgentDefinitionsResult,
  getAgentDefinitionsWithOverrides,
} from '../tools/AgentTool/loadAgentsDir.js'
import { getCwd } from '../utils/cwd.js'
import { logForDebugging } from '../utils/debug.js'
import { profileCheckpoint } from '../utils/startupProfiler.js'

export type JoinedCommandsAndAgents = {
  commands: Command[]
  agentDefinitionsResult: AgentDefinitionsResult
  currentCwd: string
}

export async function joinCommandsAndAgents({
  preSetupCwd,
  worktreeEnabled,
  commandsPromise,
  agentDefsPromise,
}: {
  preSetupCwd: string
  worktreeEnabled: boolean
  commandsPromise: Promise<Command[]> | null
  agentDefsPromise: Promise<AgentDefinitionsResult> | null
}): Promise<JoinedCommandsAndAgents> {
  // Reuse preSetupCwd unless setup() chdir'd (worktreeEnabled). Saves a
  // getCwd() syscall in the common path.
  const currentCwd = worktreeEnabled ? getCwd() : preSetupCwd
  logForDebugging('[STARTUP] Loading commands and agents...')
  const commandsStart = Date.now()
  // Join the promises kicked before setup() (or start fresh if
  // worktreeEnabled gated the early kick). Both memoized by cwd.
  const [commands, agentDefinitionsResult] = await Promise.all([
    commandsPromise ?? getCommands(currentCwd),
    agentDefsPromise ?? getAgentDefinitionsWithOverrides(currentCwd),
  ])
  logForDebugging(
    `[STARTUP] Commands and agents loaded in ${Date.now() - commandsStart}ms`,
  )
  profileCheckpoint('action_commands_loaded')

  return {
    commands,
    agentDefinitionsResult,
    currentCwd,
  }
}
