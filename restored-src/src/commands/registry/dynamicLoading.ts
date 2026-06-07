import { feature } from 'bun:bundle'
import memoize from 'lodash-es/memoize.js'
import { getBuiltinPluginSkillCommands } from '../../plugins/builtinPlugins.js'
import { getBundledSkills } from '../../skills/bundledSkills.js'
import { getSkillDirCommands } from '../../skills/loadSkillsDir.js'
import type { Command } from '../../types/command.js'
import { logForDebugging } from '../../utils/debug.js'
import { toError } from '../../utils/errors.js'
import { logError } from '../../utils/log.js'
import { getPluginCommands, getPluginSkills } from '../../utils/plugins/loadPluginCommands.js'

async function getSkills(cwd: string): Promise<{
  skillDirCommands: Command[]
  pluginSkills: Command[]
  bundledSkills: Command[]
  builtinPluginSkills: Command[]
}> {
  try {
    const [skillDirCommands, pluginSkills] = await Promise.all([
      getSkillDirCommands(cwd).catch(err => {
        logError(toError(err))
        logForDebugging(
          'Skill directory commands failed to load, continuing without them',
        )
        return []
      }),
      getPluginSkills().catch(err => {
        logError(toError(err))
        logForDebugging('Plugin skills failed to load, continuing without them')
        return []
      }),
    ])
    // Bundled skills are registered synchronously at startup
    const bundledSkills = getBundledSkills()
    // Built-in plugin skills come from enabled built-in plugins
    const builtinPluginSkills = getBuiltinPluginSkillCommands()
    logForDebugging(
      `getSkills returning: ${skillDirCommands.length} skill dir commands, ${pluginSkills.length} plugin skills, ${bundledSkills.length} bundled skills, ${builtinPluginSkills.length} builtin plugin skills`,
    )
    return {
      skillDirCommands,
      pluginSkills,
      bundledSkills,
      builtinPluginSkills,
    }
  } catch (err) {
    // This should never happen since we catch at the Promise level, but defensive
    logError(toError(err))
    logForDebugging('Unexpected error in getSkills, returning empty')
    return {
      skillDirCommands: [],
      pluginSkills: [],
      bundledSkills: [],
      builtinPluginSkills: [],
    }
  }
}

/* eslint-disable @typescript-eslint/no-require-imports */
const getWorkflowCommands = feature('WORKFLOW_SCRIPTS')
  ? (
      require('../../tools/WorkflowTool/createWorkflowCommand.js') as typeof import('../../tools/WorkflowTool/createWorkflowCommand.js')
    ).getWorkflowCommands
  : null
/* eslint-enable @typescript-eslint/no-require-imports */

/**
 * Loads all command sources (skills, plugins, workflows). Memoized by cwd
 * because loading is expensive (disk I/O, dynamic imports).
 */
export const loadAllCommands = memoize(
  async (
    cwd: string,
    getBuiltInCommands: () => Command[],
  ): Promise<Command[]> => {
    const [
      { skillDirCommands, pluginSkills, bundledSkills, builtinPluginSkills },
      pluginCommands,
      workflowCommands,
    ] = await Promise.all([
      getSkills(cwd),
      getPluginCommands(),
      getWorkflowCommands ? getWorkflowCommands(cwd) : Promise.resolve([]),
    ])

    return [
      ...bundledSkills,
      ...builtinPluginSkills,
      ...skillDirCommands,
      ...workflowCommands,
      ...pluginCommands,
      ...pluginSkills,
      ...getBuiltInCommands(),
    ]
  },
)
