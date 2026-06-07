import {
  shouldEnableThinkingByDefault,
  type ThinkingConfig,
} from '../utils/thinking.js'

export function prepareThinkingRuntime({
  thinking,
  maxThinkingTokens: optionMaxThinkingTokens,
}: {
  thinking?: string
  maxThinkingTokens?: number
}): {
  thinkingEnabled: boolean | undefined
  thinkingConfig: ThinkingConfig
} {
  let thinkingEnabled = shouldEnableThinkingByDefault()
  let thinkingConfig: ThinkingConfig =
    thinkingEnabled !== false
      ? {
        type: 'adaptive',
      }
      : {
        type: 'disabled',
      }

  if (thinking === 'adaptive' || thinking === 'enabled') {
    thinkingEnabled = true
    thinkingConfig = {
      type: 'adaptive',
    }
  } else if (thinking === 'disabled') {
    thinkingEnabled = false
    thinkingConfig = {
      type: 'disabled',
    }
  } else {
    const maxThinkingTokens = process.env.MAX_THINKING_TOKENS
      ? parseInt(process.env.MAX_THINKING_TOKENS, 10)
      : optionMaxThinkingTokens
    if (maxThinkingTokens !== undefined) {
      if (maxThinkingTokens > 0) {
        thinkingEnabled = true
        thinkingConfig = {
          type: 'enabled',
          budgetTokens: maxThinkingTokens,
        }
      } else if (maxThinkingTokens === 0) {
        thinkingEnabled = false
        thinkingConfig = {
          type: 'disabled',
        }
      }
    }
  }

  return {
    thinkingEnabled,
    thinkingConfig,
  }
}
