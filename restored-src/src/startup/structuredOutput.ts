import {
  type AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS,
  logEvent,
} from 'src/services/analytics/index.js'
import type { ToolInputJSONSchema, Tools } from '../Tool.js'
import {
  createSyntheticOutputTool,
  isSyntheticOutputToolEnabled,
} from '../tools/SyntheticOutputTool/SyntheticOutputTool.js'
import { jsonParse } from '../utils/slowOperations.js'

export type PreparedStructuredOutput = {
  jsonSchema: ToolInputJSONSchema | undefined
  tools: Tools
}

export function prepareStructuredOutput({
  isNonInteractiveSession,
  jsonSchemaOption,
  tools,
}: {
  isNonInteractiveSession: boolean
  jsonSchemaOption: string | undefined
  tools: Tools
}): PreparedStructuredOutput {
  let jsonSchema: ToolInputJSONSchema | undefined
  let preparedTools = tools
  if (
    isSyntheticOutputToolEnabled({
      isNonInteractiveSession,
    }) &&
    jsonSchemaOption
  ) {
    jsonSchema = jsonParse(jsonSchemaOption) as ToolInputJSONSchema
  }
  if (jsonSchema) {
    const syntheticOutputResult = createSyntheticOutputTool(jsonSchema)
    if ('tool' in syntheticOutputResult) {
      // Add SyntheticOutputTool to the tools array AFTER getTools() filtering.
      // This tool is excluded from normal filtering (see tools.ts) because it's
      // an implementation detail for structured output, not a user-controlled tool.
      preparedTools = [...preparedTools, syntheticOutputResult.tool]
      logEvent('tengu_structured_output_enabled', {
        schema_property_count: Object.keys(
          (jsonSchema.properties as Record<string, unknown>) || {},
        ).length as AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS,
        has_required_fields: Boolean(
          jsonSchema.required,
        ) as AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS,
      })
    } else {
      logEvent('tengu_structured_output_failure', {
        error:
          'Invalid JSON schema' as AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS,
      })
    }
  }

  return {
    jsonSchema,
    tools: preparedTools,
  }
}
