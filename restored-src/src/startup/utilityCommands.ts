import type { Command } from '@commander-js/extra-typings'
import { getBaseRenderOptions } from '../utils/renderOptions.js'

export function registerUtilityCommands(program: Command): void {
  // Setup token command
  program.command('setup-token').description('Set up a long-lived authentication token (requires Claude subscription)').action(async () => {
    const [{
      setupTokenHandler,
    }, {
      createRoot,
    }] = await Promise.all([import('../cli/handlers/util.js'), import('../ink.js')])
    const root = await createRoot(getBaseRenderOptions(false))
    await setupTokenHandler(root)
  })

  // Agents command - list configured agents
  program.command('agents').description('List configured agents').option('--setting-sources <sources>', 'Comma-separated list of setting sources to load (user, project, local).').action(async () => {
    const {
      agentsHandler,
    } = await import('../cli/handlers/agents.js')
    await agentsHandler()
    process.exit(0)
  })
}
