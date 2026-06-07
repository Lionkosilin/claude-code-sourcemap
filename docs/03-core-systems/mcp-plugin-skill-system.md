# MCP Plugin Skill System

## Purpose
Explain dynamic capability loading through MCP servers, plugins, and skills.

## Source Facts
- `restored-src/src/services/mcp/client.ts` exports `getMcpToolsCommandsAndResources` and `prefetchAllMcpResources`.
- `restored-src/src/services/mcp/types.ts` defines `MCPServerConnection`.
- `restored-src/src/utils/plugins/pluginLoader.ts` exports `loadAllPlugins` and `loadAllPluginsCacheOnly`.
- `restored-src/src/utils/plugins/loadPluginCommands.ts` exports `getPluginCommands`.
- `restored-src/src/skills/loadSkillsDir.ts` exports `getDynamicSkills`.
- `restored-src/src/plugins/bundled/index.ts` exports `initBuiltinPlugins`.
- `restored-src/src/skills/bundled/index.ts` exports `initBundledSkills`.

## Key Files
- `restored-src/src/services/mcp/client.ts`: MCP client, tools, resources, and commands.
- `restored-src/src/services/mcp/config.ts`: MCP configuration loading and filtering.
- `restored-src/src/utils/plugins/pluginLoader.ts`: plugin discovery and loading.
- `restored-src/src/utils/plugins/loadPluginCommands.ts`: plugin command integration.
- `restored-src/src/skills/loadSkillsDir.ts`: dynamic skills.

## Main Interfaces
- `MCPServerConnection`.
- `getMcpToolsCommandsAndResources(...)`.
- `prefetchAllMcpResources(...)`.
- `loadAllPlugins()`.
- `loadAllPluginsCacheOnly()`.
- `getPluginCommands()`.
- `getDynamicSkills()`.

## Runtime Flow
Startup initializes bundled plugins and skills, loads configured plugins, reads skill directories, connects to MCP servers, and merges dynamically discovered tools/commands/resources into the session. Command and tool registries consume these dynamic capabilities.

## Dependencies
Dynamic capabilities depend on settings, plugin cache state, marketplace policy, MCP server configs, auth state, and runtime feature flags.

## Risks
- Plugin loading has cache-only and refresh paths with different side effects.
- MCP tools and commands are dynamic and may change during a session.
- Enterprise policy can filter MCP configs and plugin behavior.

## Refactor Notes
Separate discovery, cache refresh, policy filtering, and registry merge steps in documentation before changing source.

## Open Questions
- External MCP server behavior cannot be fully verified without connecting to configured servers.

