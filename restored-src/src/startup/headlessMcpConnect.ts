import pickBy from 'lodash-es/pickBy.js'
import uniqBy from 'lodash-es/uniqBy.js'
import {
  clearServerCache,
  getMcpToolsCommandsAndResources,
} from '../services/mcp/client.js'
import {
  dedupClaudeAiMcpServers,
  getMcpServerSignature,
} from '../services/mcp/config.js'
import type { ScopedMcpServerConfig } from '../services/mcp/types.js'
import {
  excludeCommandsByServer,
  excludeResourcesByServer,
} from '../services/mcp/utils.js'
import type { AppStateStore } from '../state/AppStateStore.js'
import { logForDebugging } from '../utils/debug.js'
import { profileCheckpoint } from '../utils/startupProfiler.js'

const CLAUDE_AI_MCP_TIMEOUT_MS = 5_000

export async function connectHeadlessMcpServers({
  headlessStore,
  regularMcpConfigs,
  claudeaiConfigPromise,
}: {
  headlessStore: AppStateStore
  regularMcpConfigs: Record<string, ScopedMcpServerConfig>
  claudeaiConfigPromise: Promise<Record<string, ScopedMcpServerConfig>>
}): Promise<void> {
  const connectMcpBatch = (
    configs: Record<string, ScopedMcpServerConfig>,
    label: string,
  ): Promise<void> => {
    if (Object.keys(configs).length === 0) return Promise.resolve()
    headlessStore.setState(prev => ({
      ...prev,
      mcp: {
        ...prev.mcp,
        clients: [
          ...prev.mcp.clients,
          ...Object.entries(configs).map(([name, config]) => ({
            name,
            type: 'pending' as const,
            config,
          })),
        ],
      },
    }))
    return getMcpToolsCommandsAndResources(({ client, tools, commands }) => {
      headlessStore.setState(prev => ({
        ...prev,
        mcp: {
          ...prev.mcp,
          clients: prev.mcp.clients.some(c => c.name === client.name)
            ? prev.mcp.clients.map(c => (c.name === client.name ? client : c))
            : [...prev.mcp.clients, client],
          tools: uniqBy([...prev.mcp.tools, ...tools], 'name'),
          commands: uniqBy([...prev.mcp.commands, ...commands], 'name'),
        },
      }))
    }, configs).catch(err =>
      logForDebugging(`[MCP] ${label} connect error: ${err}`),
    )
  }

  profileCheckpoint('before_connectMcp')
  await connectMcpBatch(regularMcpConfigs, 'regular')
  profileCheckpoint('after_connectMcp')

  const claudeaiConnect = claudeaiConfigPromise.then(claudeaiConfigs => {
    if (Object.keys(claudeaiConfigs).length > 0) {
      const claudeaiSigs = new Set<string>()
      for (const config of Object.values(claudeaiConfigs)) {
        const sig = getMcpServerSignature(config)
        if (sig) claudeaiSigs.add(sig)
      }
      const suppressed = new Set<string>()
      for (const [name, config] of Object.entries(regularMcpConfigs)) {
        if (!name.startsWith('plugin:')) continue
        const sig = getMcpServerSignature(config)
        if (sig && claudeaiSigs.has(sig)) suppressed.add(name)
      }
      if (suppressed.size > 0) {
        logForDebugging(
          `[MCP] Lazy dedup: suppressing ${suppressed.size} plugin server(s) that duplicate claude.ai connectors: ${[...suppressed].join(', ')}`,
        )
        for (const c of headlessStore.getState().mcp.clients) {
          if (!suppressed.has(c.name) || c.type !== 'connected') continue
          c.client.onclose = undefined
          void clearServerCache(c.name, c.config).catch(() => {})
        }
        headlessStore.setState(prev => {
          let { clients, tools, commands, resources } = prev.mcp
          clients = clients.filter(c => !suppressed.has(c.name))
          tools = tools.filter(
            t => !t.mcpInfo || !suppressed.has(t.mcpInfo.serverName),
          )
          for (const name of suppressed) {
            commands = excludeCommandsByServer(commands, name)
            resources = excludeResourcesByServer(resources, name)
          }
          return {
            ...prev,
            mcp: {
              ...prev.mcp,
              clients,
              tools,
              commands,
              resources,
            },
          }
        })
      }
    }

    const nonPluginConfigs = pickBy(
      regularMcpConfigs,
      (_, n) => !n.startsWith('plugin:'),
    ) as Record<string, ScopedMcpServerConfig>
    const { servers: dedupedClaudeAi } = dedupClaudeAiMcpServers(
      claudeaiConfigs,
      nonPluginConfigs,
    )
    return connectMcpBatch(dedupedClaudeAi, 'claudeai')
  })
  let claudeaiTimer: ReturnType<typeof setTimeout> | undefined
  const claudeaiTimedOut = await Promise.race([
    claudeaiConnect.then(() => false),
    new Promise<boolean>(resolve => {
      claudeaiTimer = setTimeout(
        r => r(true),
        CLAUDE_AI_MCP_TIMEOUT_MS,
        resolve,
      )
    }),
  ])
  if (claudeaiTimer) clearTimeout(claudeaiTimer)
  if (claudeaiTimedOut) {
    logForDebugging(
      `[MCP] claude.ai connectors not ready after ${CLAUDE_AI_MCP_TIMEOUT_MS}ms — proceeding; background connection continues`,
    )
  }
  profileCheckpoint('after_connectMcp_claudeai')
}
