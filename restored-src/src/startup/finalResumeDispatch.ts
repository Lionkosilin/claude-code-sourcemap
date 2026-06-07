import { launchResumeDataOrChooser } from './resumeLaunchDispatch.js'

type ResumeDispatchOptions = Parameters<typeof launchResumeDataOrChooser>[0]

export async function launchFinalResumeDispatch({
  root,
  getFpsMetrics,
  stats,
  initialState,
  sessionConfig,
  processedResume,
  messages,
  mainThreadAgentDefinition,
  searchTerm,
  forkSession,
  filterByPr,
  activationOptions,
  activateProactive,
  activateBrief,
  renderAndRun,
}: {
  root: ResumeDispatchOptions['root']
  getFpsMetrics: ResumeDispatchOptions['appProps']['getFpsMetrics']
  stats: ResumeDispatchOptions['appProps']['stats']
  initialState: ResumeDispatchOptions['initialState']
  sessionConfig: ResumeDispatchOptions['sessionConfig']
  processedResume: ResumeDispatchOptions['processedResume']
  messages: ResumeDispatchOptions['messages']
  mainThreadAgentDefinition: ResumeDispatchOptions['mainThreadAgentDefinition']
  searchTerm: ResumeDispatchOptions['initialSearchQuery']
  forkSession: ResumeDispatchOptions['forkSession']
  filterByPr: ResumeDispatchOptions['filterByPr']
  activationOptions: unknown
  activateProactive: (options: unknown) => void
  activateBrief: (options: unknown) => void
  renderAndRun: ResumeDispatchOptions['renderAndRun']
}): Promise<void> {
  await launchResumeDataOrChooser({
    root,
    appProps: {
      getFpsMetrics,
      stats,
      initialState,
    },
    sessionConfig,
    processedResume,
    messages,
    mainThreadAgentDefinition,
    initialState,
    initialSearchQuery: searchTerm,
    forkSession,
    filterByPr,
    activateProactive: () => activateProactive(activationOptions),
    activateBrief: () => activateBrief(activationOptions),
    renderAndRun,
  })
}
