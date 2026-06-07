# Main Channel Flags Split Context - 2026-06-07

## Purpose
Record the context for extracting channel flag parsing from `restored-src/src/main.tsx`.

## Source Facts
- The bounded block starts after Chicago/Computer Use MCP setup and after `setAdditionalDirectoriesForClaudeMd(addDir)`.
- The block is guarded by `feature('KAIROS') || feature('KAIROS_CHANNELS')`.
- The block parses `--channels` and `--dangerously-load-development-channels` values into `ChannelEntry` objects.
- Valid plugin entries use `plugin:<name>@<marketplace>`.
- Valid server entries use `server:<name>`.
- Invalid entries print a red tagged-format error to stderr and terminate with `process.exit(1)`.
- Parsed regular channel entries are written through `setAllowedChannels(...)`.
- Development channel entries are parsed only for interactive sessions and returned later as `devChannels`.
- The block logs `tengu_mcp_channel_flags` telemetry when regular or development channel entries are present.
- Later `showSetupScreens(...)` receives `devChannels`.

## Constraints
- Preserve feature gate behavior.
- Preserve validation error text and `process.exit(1)` behavior.
- Preserve `setAllowedChannels(...)` side effect for regular `--channels`.
- Preserve interactive-only handling for development channels.
- Preserve telemetry fields and plugin-id logging behavior.
- Do not move `showSetupScreens(...)` or channel confirmation behavior in this split.

## Primary Goal
Move channel flag parsing into a focused startup helper returning `devChannels`.

## Risks
- Logging server-kind names would change privacy behavior.
- Setting development channels immediately would bypass the later confirmation dialog.
- Parsing channel flags outside the feature gate can expose hidden flags in disabled builds.

## Open Questions
- Whether later `showSetupScreens(...)` setup-screen orchestration should be extracted remains unconfirmed.
