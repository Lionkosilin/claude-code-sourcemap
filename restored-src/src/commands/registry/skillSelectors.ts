import { feature } from 'bun:bundle'
import memoize from 'lodash-es/memoize.js'
import type { Command } from '../../types/command.js'
import { logForDebugging } from '../../utils/debug.js'
import { toError } from '../../utils/errors.js'
import { logError } from '../../utils/log.js'

type MemoizedCommandSelector = ((cwd: string) => Promise<Command[]>) & {
  cache?: {
    clear?: () => void
  }
}

/**
 * Filter AppState.mcp.commands to MCP-provided skills (prompt-type,
 * model-invocable, loaded from MCP). These live outside getCommands() so
 * callers that need MCP skills in their skill index thread them through
 * separately.
 */
export function getMcpSkillCommands(
  mcpCommands: readonly Command[],
): readonly Command[] {
  if (feature('MCP_SKILLS')) {
    return mcpCommands.filter(
      cmd =>
        cmd.type === 'prompt' &&
        cmd.loadedFrom === 'mcp' &&
        !cmd.disableModelInvocation,
    )
  }
  return []
}

export function createSkillToolCommandSelectors(
  getCommands: (cwd: string) => Promise<Command[]>,
): {
  getSkillToolCommands: MemoizedCommandSelector
  getSlashCommandToolSkills: MemoizedCommandSelector
} {
  // SkillTool shows ALL prompt-based commands that the model can invoke.
  // This includes both skills (from /skills/) and commands (from /commands/).
  const getSkillToolCommands = memoize(
    async (cwd: string): Promise<Command[]> => {
      const allCommands = await getCommands(cwd)
      return allCommands.filter(
        cmd =>
          cmd.type === 'prompt' &&
          !cmd.disableModelInvocation &&
          cmd.source !== 'builtin' &&
          // Always include skills from /skills/ dirs, bundled skills, and legacy /commands/ entries
          // (they all get an auto-derived description from the first line if frontmatter is missing).
          // Plugin/MCP commands still require an explicit description to appear in the listing.
          (cmd.loadedFrom === 'bundled' ||
            cmd.loadedFrom === 'skills' ||
            cmd.loadedFrom === 'commands_DEPRECATED' ||
            cmd.hasUserSpecifiedDescription ||
            cmd.whenToUse),
      )
    },
  ) as MemoizedCommandSelector

  // Filters commands to include only skills. Skills are commands that provide
  // specialized capabilities for the model to use. They are identified by
  // loadedFrom being 'skills', 'plugin', or 'bundled', or having disableModelInvocation set.
  const getSlashCommandToolSkills = memoize(
    async (cwd: string): Promise<Command[]> => {
      try {
        const allCommands = await getCommands(cwd)
        return allCommands.filter(
          cmd =>
            cmd.type === 'prompt' &&
            cmd.source !== 'builtin' &&
            (cmd.hasUserSpecifiedDescription || cmd.whenToUse) &&
            (cmd.loadedFrom === 'skills' ||
              cmd.loadedFrom === 'plugin' ||
              cmd.loadedFrom === 'bundled' ||
              cmd.disableModelInvocation),
        )
      } catch (error) {
        logError(toError(error))
        // Return empty array rather than throwing - skills are non-critical
        // This prevents skill loading failures from breaking the entire system
        logForDebugging('Returning empty skills array due to load failure')
        return []
      }
    },
  ) as MemoizedCommandSelector

  return {
    getSkillToolCommands,
    getSlashCommandToolSkills,
  }
}
