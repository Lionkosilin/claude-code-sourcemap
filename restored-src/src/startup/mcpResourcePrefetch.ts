import uniqBy from 'lodash-es/uniqBy.js'
import { prefetchAllMcpResources } from '../services/mcp/client.js'
import type { ScopedMcpServerConfig } from '../services/mcp/types.js'

type McpResourcePrefetchResult = Awaited<ReturnType<typeof prefetchAllMcpResources>>

const EMPTY_MCP_PREFETCH_RESULT: McpResourcePrefetchResult = {
  clients: [],
  tools: [],
  commands: [],
}

export function createMcpResourcePrefetchPromise({
  isNonInteractiveSession,
  regularMcpConfigs,
  claudeaiConfigPromise,
}: {
  isNonInteractiveSession: boolean
  regularMcpConfigs: Record<string, ScopedMcpServerConfig>
  claudeaiConfigPromise: Promise<Record<string, ScopedMcpServerConfig>>
}): Promise<McpResourcePrefetchResult> {
  // Prefetch MCP resources after trust dialog (this is where execution happens).
  // Interactive mode only: print mode defers connects until headlessStore exists
  // and pushes per-server (below), so ToolSearch's pending-client handling works
  // and one slow server doesn't block the batch.
  const localMcpPromise = isNonInteractiveSession
    ? Promise.resolve(EMPTY_MCP_PREFETCH_RESULT)
    : prefetchAllMcpResources(regularMcpConfigs)
  const claudeaiMcpPromise = isNonInteractiveSession
    ? Promise.resolve(EMPTY_MCP_PREFETCH_RESULT)
    : claudeaiConfigPromise.then(configs =>
        Object.keys(configs).length > 0
          ? prefetchAllMcpResources(configs)
          : EMPTY_MCP_PREFETCH_RESULT,
      )

  // Merge with dedup by name: each prefetchAllMcpResources call independently
  // adds helper tools (ListMcpResourcesTool, ReadMcpResourceTool) via
  // local dedup flags, so merging two calls can yield duplicates. print.ts
  // already uniqBy's the final tool pool, but dedup here keeps appState clean.
  return Promise.all([localMcpPromise, claudeaiMcpPromise]).then(([local, claudeai]) => ({
    clients: [...local.clients, ...claudeai.clients],
    tools: uniqBy([...local.tools, ...claudeai.tools], 'name'),
    commands: uniqBy([...local.commands, ...claudeai.commands], 'name'),
  }))
}
