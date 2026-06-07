type CommanderOptionLike = {
  long?: string
  short?: string
}

/**
 * Commander supports compareOptions at runtime but @commander-js/extra-typings
 * does not expose it in the type definitions, so Object.assign adds it while
 * preserving the typed sort flags.
 */
export function createSortedHelpConfig(): {
  sortSubcommands: true
  sortOptions: true
} {
  const getOptionSortKey = (opt: CommanderOptionLike): string =>
    opt.long?.replace(/^--/, '') ?? opt.short?.replace(/^-/, '') ?? ''

  return Object.assign({
    sortSubcommands: true,
    sortOptions: true,
  } as const, {
    compareOptions: (a: CommanderOptionLike, b: CommanderOptionLike) =>
      getOptionSortKey(a).localeCompare(getOptionSortKey(b)),
  })
}
