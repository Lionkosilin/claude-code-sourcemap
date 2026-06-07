import chalk from 'chalk'
import { logEvent } from '../services/analytics/index.js'

export function prepareRootActionPrompt(prompt: string | undefined, options: {
  bare?: boolean
}): string | undefined {
  // --bare = one-switch minimal mode. Sets SIMPLE so all the existing
  // gates fire (CLAUDE.md, skills, hooks inside executeHooks, agent
  // dir-walk). Must be set before setup() / any of the gated work runs.
  if (options.bare) {
    process.env.CLAUDE_CODE_SIMPLE = '1'
  }

  // Ignore "code" as a prompt - treat it the same as no prompt
  if (prompt === 'code') {
    logEvent('tengu_code_prompt_ignored', {})
    // biome-ignore lint/suspicious/noConsole:: intentional console output
    console.warn(chalk.yellow('Tip: You can launch Claude Code with just `claude`'))
    return undefined
  }

  // Log event for any single-word prompt
  if (prompt && typeof prompt === 'string' && !/\s/.test(prompt) && prompt.length > 0) {
    logEvent('tengu_single_word_prompt', {
      length: prompt.length,
    })
  }

  return prompt
}
