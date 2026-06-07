import chalk from 'chalk'
import { readFileSync } from 'fs'
import { resolve } from 'path'
import { errorMessage, getErrnoCode } from '../utils/errors.js'

export type PreparedPromptOptions = {
  systemPrompt: string | undefined
  appendSystemPrompt: string | undefined
}

export function preparePromptOptions(options: {
  model?: string
  systemPrompt?: string
  systemPromptFile?: string
  appendSystemPrompt?: string
  appendSystemPromptFile?: string
}, fallbackModel: string | undefined): PreparedPromptOptions {
  // Validate that fallback model is different from main model
  if (fallbackModel && options.model && fallbackModel === options.model) {
    process.stderr.write(chalk.red('Error: Fallback model cannot be the same as the main model. Please specify a different model for --fallback-model.\n'))
    process.exit(1)
  }

  // Handle system prompt options
  let systemPrompt = options.systemPrompt
  if (options.systemPromptFile) {
    if (options.systemPrompt) {
      process.stderr.write(chalk.red('Error: Cannot use both --system-prompt and --system-prompt-file. Please use only one.\n'))
      process.exit(1)
    }
    try {
      const filePath = resolve(options.systemPromptFile)
      systemPrompt = readFileSync(filePath, 'utf8')
    } catch (error) {
      const code = getErrnoCode(error)
      if (code === 'ENOENT') {
        process.stderr.write(chalk.red(`Error: System prompt file not found: ${resolve(options.systemPromptFile)}\n`))
        process.exit(1)
      }
      process.stderr.write(chalk.red(`Error reading system prompt file: ${errorMessage(error)}\n`))
      process.exit(1)
    }
  }

  // Handle append system prompt options
  let appendSystemPrompt = options.appendSystemPrompt
  if (options.appendSystemPromptFile) {
    if (options.appendSystemPrompt) {
      process.stderr.write(chalk.red('Error: Cannot use both --append-system-prompt and --append-system-prompt-file. Please use only one.\n'))
      process.exit(1)
    }
    try {
      const filePath = resolve(options.appendSystemPromptFile)
      appendSystemPrompt = readFileSync(filePath, 'utf8')
    } catch (error) {
      const code = getErrnoCode(error)
      if (code === 'ENOENT') {
        process.stderr.write(chalk.red(`Error: Append system prompt file not found: ${resolve(options.appendSystemPromptFile)}\n`))
        process.exit(1)
      }
      process.stderr.write(chalk.red(`Error reading append system prompt file: ${errorMessage(error)}\n`))
      process.exit(1)
    }
  }

  return {
    systemPrompt,
    appendSystemPrompt,
  }
}
