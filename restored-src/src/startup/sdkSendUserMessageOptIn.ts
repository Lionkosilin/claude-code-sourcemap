import { feature } from 'bun:bundle'
import { setUserMsgOptIn } from '../bootstrap/state.js'
import { parseToolListFromCLI } from '../utils/permissions/permissionSetup.js'

export function prepareSdkSendUserMessageOptIn(baseTools: string[]): void {
  // SDK opt-in for SendUserMessage via --tools. All sessions require
  // explicit opt-in; listing it in --tools signals intent. Runs BEFORE
  // initializeToolPermissionContext so getToolsForDefaultPreset() sees
  // the tool as enabled when computing the base-tools disallow filter.
  // Conditional require avoids leaking the tool-name string into
  // external builds.
  if ((feature('KAIROS') || feature('KAIROS_BRIEF')) && baseTools.length > 0) {
    /* eslint-disable @typescript-eslint/no-require-imports */
    const {
      BRIEF_TOOL_NAME,
      LEGACY_BRIEF_TOOL_NAME,
    } = require('../tools/BriefTool/prompt.js') as typeof import('../tools/BriefTool/prompt.js')
    const {
      isBriefEntitled,
    } = require('../tools/BriefTool/BriefTool.js') as typeof import('../tools/BriefTool/BriefTool.js')
    /* eslint-enable @typescript-eslint/no-require-imports */
    const parsed = parseToolListFromCLI(baseTools)
    if ((parsed.includes(BRIEF_TOOL_NAME) || parsed.includes(LEGACY_BRIEF_TOOL_NAME)) && isBriefEntitled()) {
      setUserMsgOptIn(true)
    }
  }
}
