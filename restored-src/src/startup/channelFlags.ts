import { feature } from 'bun:bundle'
import chalk from 'chalk'
import { type AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS, logEvent } from 'src/services/analytics/index.js'
import {
  type ChannelEntry,
  setAllowedChannels,
} from '../bootstrap/state.js'

function parseChannelEntries(raw: string[], flag: string): ChannelEntry[] {
  const entries: ChannelEntry[] = []
  const bad: string[] = []
  for (const c of raw) {
    if (c.startsWith('plugin:')) {
      const rest = c.slice(7)
      const at = rest.indexOf('@')
      if (at <= 0 || at === rest.length - 1) {
        bad.push(c)
      } else {
        entries.push({
          kind: 'plugin',
          name: rest.slice(0, at),
          marketplace: rest.slice(at + 1),
        })
      }
    } else if (c.startsWith('server:') && c.length > 7) {
      entries.push({
        kind: 'server',
        name: c.slice(7),
      })
    } else {
      bad.push(c)
    }
  }
  if (bad.length > 0) {
    process.stderr.write(
      chalk.red(
        `${flag} entries must be tagged: ${bad.join(', ')}\n` +
          `  plugin:<name>@<marketplace>  — plugin-provided channel (allowlist enforced)\n` +
          `  server:<name>                — manually configured MCP server\n`,
      ),
    )
    process.exit(1)
  }
  return entries
}

function joinPluginIds(
  entries: ChannelEntry[],
): AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS | undefined {
  const ids = entries.flatMap(e =>
    e.kind === 'plugin' ? [`${e.name}@${e.marketplace}`] : [],
  )
  return ids.length > 0
    ? (ids.sort().join(',') as AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS)
    : undefined
}

export function prepareChannelFlags(
  options: {
    channels?: string[]
    dangerouslyLoadDevelopmentChannels?: string[]
  },
  isNonInteractiveSession: boolean,
): ChannelEntry[] | undefined {
  // Channel server allowlist from --channels flag — servers whose
  // inbound push notifications should register this session. The option
  // is added inside a feature() block so TS doesn't know about it
  // on the options type — same pattern as --assistant at main.tsx:1824.
  // devChannels is deferred: showSetupScreens shows a confirmation dialog
  // and only appends to allowedChannels on accept.
  let devChannels: ChannelEntry[] | undefined
  if (feature('KAIROS') || feature('KAIROS_CHANNELS')) {
    const rawChannels = options.channels
    const rawDev = options.dangerouslyLoadDevelopmentChannels
    // Always parse + set. ChannelsNotice reads getAllowedChannels() and
    // renders the appropriate branch (disabled/noAuth/policyBlocked/
    // listening) in the startup screen. gateChannelServer() enforces.
    // --channels works in both interactive and print/SDK modes; dev-channels
    // stays interactive-only (requires a confirmation dialog).
    let channelEntries: ChannelEntry[] = []
    if (rawChannels && rawChannels.length > 0) {
      channelEntries = parseChannelEntries(rawChannels, '--channels')
      setAllowedChannels(channelEntries)
    }
    if (!isNonInteractiveSession) {
      if (rawDev && rawDev.length > 0) {
        devChannels = parseChannelEntries(
          rawDev,
          '--dangerously-load-development-channels',
        )
      }
    }
    // Flag-usage telemetry. Plugin identifiers are logged (same tier as
    // tengu_plugin_installed — public-registry-style names); server-kind
    // names are not (MCP-server-name tier, opt-in-only elsewhere).
    // Per-server gate outcomes land in tengu_mcp_channel_gate once
    // servers connect. Dev entries go through a confirmation dialog after
    // this — dev_plugins captures what was typed, not what was accepted.
    if (channelEntries.length > 0 || (devChannels?.length ?? 0) > 0) {
      logEvent('tengu_mcp_channel_flags', {
        channels_count: channelEntries.length,
        dev_count: devChannels?.length ?? 0,
        plugins: joinPluginIds(channelEntries),
        dev_plugins: joinPluginIds(devChannels ?? []),
      })
    }
  }
  return devChannels
}
