import { feature } from 'bun:bundle'
import { getIsNonInteractiveSession } from '../bootstrap/state.js'
import type { ScopedMcpServerConfig } from '../services/mcp/types.js'
import { logForDebugging } from '../utils/debug.js'
import { errorMessage } from '../utils/errors.js'
import { getPlatform } from '../utils/platform.js'

export async function prepareChicagoMcpSetup(
  dynamicMcpConfig: Record<string, ScopedMcpServerConfig>,
  allowedTools: string[],
): Promise<Record<string, ScopedMcpServerConfig>> {
  // chicago MCP: guarded Computer Use (app allowlist + frontmost gate +
  // SCContentFilter screenshots). Ant-only, GrowthBook-gated — failures
  // are silent (this is dogfooding). Platform + interactive checks inline
  // so non-macOS / print-mode ants skip the heavy @ant/computer-use-mcp
  // import entirely. gates.js is light (type-only package import).
  //
  // Placed AFTER the enterprise-MCP-config check: that check rejects any
  // dynamicMcpConfig entry with `type !== 'sdk'`, and our config is
  // `type: 'stdio'`. An enterprise-config ant with the GB gate on would
  // otherwise process.exit(1). Chrome has the same latent issue but has
  // shipped without incident; chicago places itself correctly.
  if (!(feature('CHICAGO_MCP') && getPlatform() === 'macos' && !getIsNonInteractiveSession())) {
    return dynamicMcpConfig
  }

  try {
    const { getChicagoEnabled } = await import('src/utils/computerUse/gates.js')
    if (getChicagoEnabled()) {
      const { setupComputerUseMCP } = await import('src/utils/computerUse/setup.js')
      const { mcpConfig, allowedTools: cuTools } = setupComputerUseMCP()
      dynamicMcpConfig = {
        ...dynamicMcpConfig,
        ...mcpConfig,
      }
      allowedTools.push(...cuTools)
    }
  } catch (error) {
    logForDebugging(`[Computer Use MCP] Setup failed: ${errorMessage(error)}`)
  }

  return dynamicMcpConfig
}
