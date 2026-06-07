import { feature } from 'bun:bundle'
import {
  clearSkillCaches,
  getDynamicSkills,
} from './skills/loadSkillsDir.js'
import {
  clearPluginCommandCache,
  clearPluginSkillsCache,
} from './utils/plugins/loadPluginCommands.js'
import { meetsAvailabilityRequirement } from './commands/registry/availability.js'
import { COMMANDS } from './commands/registry/builtInCommands.js'
import { loadAllCommands } from './commands/registry/dynamicLoading.js'
import { createSkillToolCommandSelectors } from './commands/registry/skillSelectors.js'
import { type Command, isCommandEnabled } from './types/command.js'

/* eslint-disable @typescript-eslint/no-require-imports */
const clearSkillIndexCache = feature('EXPERIMENTAL_SKILL_SEARCH')
  ? (
      require('./services/skillSearch/localSearch.js') as typeof import('./services/skillSearch/localSearch.js')
    ).clearSkillIndexCache
  : null
/* eslint-enable @typescript-eslint/no-require-imports */

// Re-export types from the centralized location
export type {
  Command,
  CommandBase,
  CommandResultDisplay,
  LocalCommandResult,
  LocalJSXCommandContext,
  PromptCommand,
  ResumeEntrypoint,
} from './types/command.js'
export { getCommandName, isCommandEnabled } from './types/command.js'
export { meetsAvailabilityRequirement } from './commands/registry/availability.js'
export {
  builtInCommandNames,
  INTERNAL_ONLY_COMMANDS,
} from './commands/registry/builtInCommands.js'
export {
  findCommand,
  formatDescriptionWithSource,
  getCommand,
  hasCommand,
} from './commands/registry/lookup.js'
export {
  BRIDGE_SAFE_COMMANDS,
  filterCommandsForRemoteMode,
  isBridgeSafeCommand,
  REMOTE_SAFE_COMMANDS,
} from './commands/registry/remoteFiltering.js'
export { getMcpSkillCommands } from './commands/registry/skillSelectors.js'

/**
 * Returns commands available to the current user. The expensive loading is
 * memoized, but availability and isEnabled checks run fresh every call so
 * auth changes (e.g. /login) take effect immediately.
 */
export async function getCommands(cwd: string): Promise<Command[]> {
  const allCommands = await loadAllCommands(cwd, COMMANDS)

  // Get dynamic skills discovered during file operations
  const dynamicSkills = getDynamicSkills()

  // Build base commands without dynamic skills
  const baseCommands = allCommands.filter(
    _ => meetsAvailabilityRequirement(_) && isCommandEnabled(_),
  )

  if (dynamicSkills.length === 0) {
    return baseCommands
  }

  // Dedupe dynamic skills - only add if not already present
  const baseCommandNames = new Set(baseCommands.map(c => c.name))
  const uniqueDynamicSkills = dynamicSkills.filter(
    s =>
      !baseCommandNames.has(s.name) &&
      meetsAvailabilityRequirement(s) &&
      isCommandEnabled(s),
  )

  if (uniqueDynamicSkills.length === 0) {
    return baseCommands
  }

  // Insert dynamic skills after plugin skills but before built-in commands
  const builtInNames = new Set(COMMANDS().map(c => c.name))
  const insertIndex = baseCommands.findIndex(c => builtInNames.has(c.name))

  if (insertIndex === -1) {
    return [...baseCommands, ...uniqueDynamicSkills]
  }

  return [
    ...baseCommands.slice(0, insertIndex),
    ...uniqueDynamicSkills,
    ...baseCommands.slice(insertIndex),
  ]
}

const skillToolCommandSelectors = createSkillToolCommandSelectors(getCommands)

export const getSkillToolCommands =
  skillToolCommandSelectors.getSkillToolCommands
export const getSlashCommandToolSkills =
  skillToolCommandSelectors.getSlashCommandToolSkills

/**
 * Clears only the memoization caches for commands, WITHOUT clearing skill caches.
 * Use this when dynamic skills are added to invalidate cached command lists.
 */
export function clearCommandMemoizationCaches(): void {
  loadAllCommands.cache?.clear?.()
  getSkillToolCommands.cache?.clear?.()
  getSlashCommandToolSkills.cache?.clear?.()
  // getSkillIndex in skillSearch/localSearch.ts is a separate memoization layer
  // built ON TOP of getSkillToolCommands/getCommands. Clearing only the inner
  // caches is a no-op for the outer — lodash memoize returns the cached result
  // without ever reaching the cleared inners. Must clear it explicitly.
  clearSkillIndexCache?.()
}

export function clearCommandsCache(): void {
  clearCommandMemoizationCaches()
  clearPluginCommandCache()
  clearPluginSkillsCache()
  clearSkillCaches()
}
