import { feature } from 'bun:bundle'
import { type AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS, logEvent } from 'src/services/analytics/index.js'
import { logForDebugging } from 'src/utils/debug.js'
import { setChromeFlagOverride } from '../bootstrap/state.js'
import type { ScopedMcpServerConfig } from '../services/mcp/types.js'
import { isClaudeAISubscriber } from '../utils/auth.js'
import {
  CLAUDE_IN_CHROME_SKILL_HINT,
  CLAUDE_IN_CHROME_SKILL_HINT_WITH_WEBBROWSER,
} from '../utils/claudeInChrome/prompt.js'
import {
  setupClaudeInChrome,
  shouldAutoEnableClaudeInChrome,
  shouldEnableClaudeInChrome,
} from '../utils/claudeInChrome/setup.js'
import { logError } from '../utils/log.js'
import { getPlatform } from '../utils/platform.js'

export type PreparedClaudeInChromeSetup = {
  dynamicMcpConfig: Record<string, ScopedMcpServerConfig>
  appendSystemPrompt: string | undefined
  enableClaudeInChrome: boolean
}

export function prepareClaudeInChromeSetup(
  options: {
    chrome?: boolean
  },
  dynamicMcpConfig: Record<string, ScopedMcpServerConfig>,
  allowedTools: string[],
  appendSystemPrompt: string | undefined,
): PreparedClaudeInChromeSetup {
  // Store the explicit CLI flag so teammates can inherit it
  setChromeFlagOverride(options.chrome)
  const enableClaudeInChrome =
    shouldEnableClaudeInChrome(options.chrome) &&
    ("external" === 'ant' || isClaudeAISubscriber())
  const autoEnableClaudeInChrome =
    !enableClaudeInChrome && shouldAutoEnableClaudeInChrome()

  if (enableClaudeInChrome) {
    const platform = getPlatform()
    try {
      logEvent('tengu_claude_in_chrome_setup', {
        platform: platform as AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS,
      })
      const {
        mcpConfig: chromeMcpConfig,
        allowedTools: chromeMcpTools,
        systemPrompt: chromeSystemPrompt,
      } = setupClaudeInChrome()
      dynamicMcpConfig = {
        ...dynamicMcpConfig,
        ...chromeMcpConfig,
      }
      allowedTools.push(...chromeMcpTools)
      if (chromeSystemPrompt) {
        appendSystemPrompt = appendSystemPrompt
          ? `${chromeSystemPrompt}\n\n${appendSystemPrompt}`
          : chromeSystemPrompt
      }
    } catch (error) {
      logEvent('tengu_claude_in_chrome_setup_failed', {
        platform: platform as AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS,
      })
      logForDebugging(`[Claude in Chrome] Error: ${error}`)
      logError(error)
      // biome-ignore lint/suspicious/noConsole:: intentional console output
      console.error(`Error: Failed to run with Claude in Chrome.`)
      process.exit(1)
    }
  } else if (autoEnableClaudeInChrome) {
    try {
      const { mcpConfig: chromeMcpConfig } = setupClaudeInChrome()
      dynamicMcpConfig = {
        ...dynamicMcpConfig,
        ...chromeMcpConfig,
      }
      const hint =
        feature('WEB_BROWSER_TOOL') &&
        typeof Bun !== 'undefined' &&
        'WebView' in Bun
          ? CLAUDE_IN_CHROME_SKILL_HINT_WITH_WEBBROWSER
          : CLAUDE_IN_CHROME_SKILL_HINT
      appendSystemPrompt = appendSystemPrompt
        ? `${appendSystemPrompt}\n\n${hint}`
        : hint
    } catch (error) {
      // Silently skip any errors for the auto-enable
      logForDebugging(`[Claude in Chrome] Error (auto-enable): ${error}`)
    }
  }

  return {
    dynamicMcpConfig,
    appendSystemPrompt,
    enableClaudeInChrome,
  }
}
