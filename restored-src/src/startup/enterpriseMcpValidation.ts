import chalk from 'chalk'
import {
  areMcpConfigsAllowedWithEnterpriseMcpConfig,
  doesEnterpriseMcpConfigExist,
} from 'src/services/mcp/config.js'
import type { ScopedMcpServerConfig } from '../services/mcp/types.js'

export function validateEnterpriseMcpConfigCompatibility(
  strictMcpConfig: boolean,
  dynamicMcpConfig: Record<string, ScopedMcpServerConfig>,
): void {
  // Check if enterprise MCP configuration exists. When it does, only allow dynamic MCP
  // configs that contain special server types (sdk)
  if (!doesEnterpriseMcpConfigExist()) return

  if (strictMcpConfig) {
    process.stderr.write(
      chalk.red('You cannot use --strict-mcp-config when an enterprise MCP config is present'),
    )
    process.exit(1)
  }

  // For --mcp-config, allow if all servers are internal types (sdk)
  if (
    dynamicMcpConfig &&
    !areMcpConfigsAllowedWithEnterpriseMcpConfig(dynamicMcpConfig)
  ) {
    process.stderr.write(
      chalk.red('You cannot dynamically configure MCP servers when an enterprise MCP config is present'),
    )
    process.exit(1)
  }
}
