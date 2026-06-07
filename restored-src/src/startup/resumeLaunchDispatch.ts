import { getOriginalCwd } from '../bootstrap/state.js'
import { launchResumeChooser } from '../dialogLaunchers.js'
import { launchRepl } from '../replLauncher.js'
import { getWorktreePaths } from '../utils/getWorktreePaths.js'
import type { ProcessedResume } from '../utils/sessionRestore.js'

type LaunchRoot = Parameters<typeof launchRepl>[0]
type LaunchAppProps = Parameters<typeof launchResumeChooser>[1]
type LaunchReplProps = Parameters<typeof launchRepl>[2]
type LaunchResumeChooserProps = Parameters<typeof launchResumeChooser>[3]
type RenderAndRun = Parameters<typeof launchRepl>[3]

type ResumeLaunchData = ProcessedResume

export function prepareResumeLaunchData({
  processedResume,
  messages,
  mainThreadAgentDefinition,
  initialState,
}: {
  processedResume: ProcessedResume | undefined
  messages: ProcessedResume['messages'] | null
  mainThreadAgentDefinition: ProcessedResume['restoredAgentDef']
  initialState: ProcessedResume['initialState']
}): ResumeLaunchData | undefined {
  return processedResume ?? (Array.isArray(messages)
    ? {
      messages,
      fileHistorySnapshots: undefined,
      agentName: undefined,
      agentColor: undefined,
      restoredAgentDef: mainThreadAgentDefinition,
      initialState,
      contentReplacements: undefined,
    }
    : undefined)
}

export async function launchResumeDataOrChooser({
  root,
  appProps,
  sessionConfig,
  processedResume,
  messages,
  mainThreadAgentDefinition,
  initialState,
  initialSearchQuery,
  forkSession,
  filterByPr,
  activateProactive,
  activateBrief,
  renderAndRun,
}: {
  root: LaunchRoot
  appProps: LaunchAppProps
  sessionConfig: LaunchReplProps & LaunchResumeChooserProps
  processedResume: ProcessedResume | undefined
  messages: ProcessedResume['messages'] | null
  mainThreadAgentDefinition: ProcessedResume['restoredAgentDef']
  initialState: ProcessedResume['initialState']
  initialSearchQuery: LaunchResumeChooserProps['initialSearchQuery']
  forkSession: LaunchResumeChooserProps['forkSession']
  filterByPr: LaunchResumeChooserProps['filterByPr']
  activateProactive: () => void
  activateBrief: () => void
  renderAndRun: RenderAndRun
}): Promise<void> {
  const resumeData = prepareResumeLaunchData({
    processedResume,
    messages,
    mainThreadAgentDefinition,
    initialState,
  })

  if (resumeData) {
    activateProactive()
    activateBrief()
    await launchRepl(
      root,
      {
        ...appProps,
        initialState: resumeData.initialState,
      },
      {
        ...sessionConfig,
        mainThreadAgentDefinition:
          resumeData.restoredAgentDef ?? mainThreadAgentDefinition,
        initialMessages: resumeData.messages,
        initialFileHistorySnapshots: resumeData.fileHistorySnapshots,
        initialContentReplacements: resumeData.contentReplacements,
        initialAgentName: resumeData.agentName,
        initialAgentColor: resumeData.agentColor,
      },
      renderAndRun,
    )
    return
  }

  // Show interactive selector (includes same-repo worktrees).
  // ResumeConversation loads logs internally to ensure proper GC after selection.
  await launchResumeChooser(
    root,
    appProps,
    getWorktreePaths(getOriginalCwd()),
    {
      ...sessionConfig,
      initialSearchQuery,
      forkSession,
      filterByPr,
    },
  )
}
