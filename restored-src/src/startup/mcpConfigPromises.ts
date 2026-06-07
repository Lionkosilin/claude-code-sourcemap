import {
  fetchClaudeAIMcpConfigsIfEligible,
} from '../services/mcp/claudeai.js'
import {
  doesEnterpriseMcpConfigExist,
  filterMcpServersByPolicy,
  getClaudeCodeMcpConfigs,
} from '../services/mcp/config.js'
import type { ScopedMcpServerConfig } from '../services/mcp/types.js'
import { logForDebugging } from '../utils/debug.js'
import { isBareMode } from '../utils/envUtils.js'
import { plural } from '../utils/stringUtils.js'

export type PreparedMcpConfigPromises = {
  claudeaiConfigPromise: Promise<Record<string, ScopedMcpServerConfig>>
  mcpConfigPromise: Promise<{ servers: Record<string, ScopedMcpServerConfig> }>
  mcpConfigStart: number
  getMcpConfigResolvedMs: () => number | undefined
}

export function prepareMcpConfigPromises({
  isNonInteractiveSession,
  strictMcpConfig,
  dynamicMcpConfig,
}: {
  isNonInteractiveSession: boolean
  strictMcpConfig: boolean
  dynamicMcpConfig: Record<string, ScopedMcpServerConfig>
}): PreparedMcpConfigPromises {
  // claude.ai config fetch: -p mode only (interactive uses useManageMCPConnections
  // two-phase loading). Kicked off here to overlap with setup(); awaited
  // before runHeadless so single-turn -p sees connectors. Skipped under
  // enterprise/strict MCP to preserve policy boundaries.
  const claudeaiConfigPromise: Promise<Record<string, ScopedMcpServerConfig>> =
    isNonInteractiveSession &&
    !strictMcpConfig &&
    !doesEnterpriseMcpConfigExist() &&
    // --bare / SIMPLE: skip claude.ai proxy servers (datadog, Gmail,
    // Slack, BigQuery, PubMed — 6-14s each to connect). Scripted calls
    // that need MCP pass --mcp-config explicitly.
    !isBareMode()
      ? fetchClaudeAIMcpConfigsIfEligible().then(configs => {
          const {
            allowed,
            blocked,
          } = filterMcpServersByPolicy(configs)
          if (blocked.length > 0) {
            process.stderr.write(`Warning: claude.ai MCP ${plural(blocked.length, 'server')} blocked by enterprise policy: ${blocked.join(', ')}\n`)
          }
          return allowed
        })
      : Promise.resolve({})

  // Kick off MCP config loading early (safe - just reads files, no execution).
  // Both interactive and -p use getClaudeCodeMcpConfigs (local file reads only).
  // The local promise is awaited later (before prefetchAllMcpResources) to
  // overlap config I/O with setup(), commands loading, and trust dialog.
  logForDebugging('[STARTUP] Loading MCP configs...')
  const mcpConfigStart = Date.now()
  let mcpConfigResolvedMs: number | undefined
  // --bare skips auto-discovered MCP (.mcp.json, user settings, plugins) —
  // only explicit --mcp-config works. dynamicMcpConfig is spread onto
  // allMcpConfigs downstream so it survives this skip.
  const mcpConfigPromise = (strictMcpConfig || isBareMode()
    ? Promise.resolve({
        servers: {} as Record<string, ScopedMcpServerConfig>,
      })
    : getClaudeCodeMcpConfigs(dynamicMcpConfig)).then(result => {
    mcpConfigResolvedMs = Date.now() - mcpConfigStart
    return result
  })

  return {
    claudeaiConfigPromise,
    mcpConfigPromise,
    mcpConfigStart,
    getMcpConfigResolvedMs: () => mcpConfigResolvedMs,
  }
}
