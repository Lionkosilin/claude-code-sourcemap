import type { Command } from '../types/command.js'

export function prepareHeadlessCommands({
  commands,
  disableSlashCommands,
}: {
  commands: Command[]
  disableSlashCommands: boolean
}): Command[] {
  if (disableSlashCommands) {
    return []
  }

  return commands.filter(
    command =>
      (command.type === 'prompt' && !command.disableNonInteractive) ||
      (command.type === 'local' && command.supportsNonInteractive),
  )
}
