import { profileCheckpoint } from '../utils/startupProfiler.js'
import type {
  McpSdkServerConfig,
  ScopedMcpServerConfig,
} from '../services/mcp/types.js'
import { logForDebugging } from 'src/utils/debug.js'

export type AssembledMcpConfigs = {
  allMcpConfigs: Record<string, ScopedMcpServerConfig>
  regularMcpConfigs: Record<string, ScopedMcpServerConfig>
  sdkMcpConfigs: Record<string, McpSdkServerConfig>
}

export async function assembleResolvedMcpConfigs({
  mcpConfigPromise,
  mcpConfigStart,
  getMcpConfigResolvedMs,
  dynamicMcpConfig,
}: {
  mcpConfigPromise: Promise<{ servers: Record<string, ScopedMcpServerConfig> }>
  mcpConfigStart: number
  getMcpConfigResolvedMs: () => number | undefined
  dynamicMcpConfig: Record<string, ScopedMcpServerConfig>
}): Promise<AssembledMcpConfigs> {
  // Resolve MCP configs (started early, overlaps with setup/trust dialog work)
  const {
    servers: existingMcpConfigs,
  } = await mcpConfigPromise
  logForDebugging(`[STARTUP] MCP configs resolved in ${getMcpConfigResolvedMs()}ms (awaited at +${Date.now() - mcpConfigStart}ms)`)

  // CLI flag (--mcp-config) should override file-based configs, matching settings precedence
  const allMcpConfigs = {
    ...existingMcpConfigs,
    ...dynamicMcpConfig,
  }

  // Separate SDK configs from regular MCP configs
  const sdkMcpConfigs: Record<string, McpSdkServerConfig> = {}
  const regularMcpConfigs: Record<string, ScopedMcpServerConfig> = {}
  for (const [name, config] of Object.entries(allMcpConfigs)) {
    const typedConfig = config as ScopedMcpServerConfig | McpSdkServerConfig
    if (typedConfig.type === 'sdk') {
      sdkMcpConfigs[name] = typedConfig as McpSdkServerConfig
    } else {
      regularMcpConfigs[name] = typedConfig as ScopedMcpServerConfig
    }
  }
  profileCheckpoint('action_mcp_configs_loaded')

  return {
    allMcpConfigs,
    regularMcpConfigs,
    sdkMcpConfigs,
  }
}
