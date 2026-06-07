import { feature } from 'bun:bundle'
import { getCommands } from '../commands.js'
import { initBuiltinPlugins } from '../plugins/bundled/index.js'
import { initBundledSkills } from '../skills/bundled/index.js'
import {
  type AgentDefinitionsResult,
  getAgentDefinitionsWithOverrides,
} from '../tools/AgentTool/loadAgentsDir.js'
import type { Command } from '../types/command.js'
import type { PermissionMode } from '../types/permissions.js'
import { getCwd } from '../utils/cwd.js'
import { logForDebugging } from '../utils/debug.js'
import { validateUuid } from '../utils/uuid.js'
import { profileCheckpoint } from '../utils/startupProfiler.js'

export type PreparedSetupBootstrap = {
  preSetupCwd: string
  commandsPromise: Promise<Command[]> | null
  agentDefsPromise: Promise<AgentDefinitionsResult> | null
}

export async function prepareSetupBootstrap({
  options,
  permissionMode,
  allowDangerouslySkipPermissions,
  worktreeEnabled,
  worktreeName,
  tmuxEnabled,
  sessionId,
  worktreePRNumber,
}: {
  options: unknown
  permissionMode: PermissionMode
  allowDangerouslySkipPermissions: boolean
  worktreeEnabled: boolean
  worktreeName: string | undefined
  tmuxEnabled: boolean
  sessionId: string | undefined
  worktreePRNumber: number | undefined
}): Promise<PreparedSetupBootstrap> {
  // IMPORTANT: setup() must be called before any other code that depends on the cwd or worktree setup
  profileCheckpoint('action_before_setup')
  logForDebugging('[STARTUP] Running setup()...')
  const setupStart = Date.now()
  const { setup } = await import('../setup.js')
  const messagingSocketPath = feature('UDS_INBOX')
    ? (options as {
        messagingSocketPath?: string
      }).messagingSocketPath
    : undefined
  // Parallelize setup() with commands+agents loading. setup()'s ~28ms is
  // mostly startUdsMessaging (socket bind, ~20ms) — not disk-bound, so it
  // doesn't contend with getCommands' file reads. Gated on !worktreeEnabled
  // since --worktree makes setup() process.chdir() (setup.ts:203), and
  // commands/agents need the post-chdir cwd.
  const preSetupCwd = getCwd()
  // Register bundled skills/plugins before kicking getCommands() — they're
  // pure in-memory array pushes (<1ms, zero I/O) that getBundledSkills()
  // reads synchronously. Previously ran inside setup() after ~20ms of
  // await points, so the parallel getCommands() memoized an empty list.
  if (process.env.CLAUDE_CODE_ENTRYPOINT !== 'local-agent') {
    initBuiltinPlugins()
    initBundledSkills()
  }
  const setupPromise = setup(
    preSetupCwd,
    permissionMode,
    allowDangerouslySkipPermissions,
    worktreeEnabled,
    worktreeName,
    tmuxEnabled,
    sessionId ? validateUuid(sessionId) : undefined,
    worktreePRNumber,
    messagingSocketPath,
  )
  const commandsPromise = worktreeEnabled ? null : getCommands(preSetupCwd)
  const agentDefsPromise = worktreeEnabled
    ? null
    : getAgentDefinitionsWithOverrides(preSetupCwd)
  // Suppress transient unhandledRejection if these reject during the
  // ~28ms setupPromise await before Promise.all joins them below.
  commandsPromise?.catch(() => {})
  agentDefsPromise?.catch(() => {})
  await setupPromise
  logForDebugging(`[STARTUP] setup() completed in ${Date.now() - setupStart}ms`)
  profileCheckpoint('action_after_setup')

  return {
    preSetupCwd,
    commandsPromise,
    agentDefsPromise,
  }
}
