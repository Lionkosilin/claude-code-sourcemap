# Main Dynamic MCP Config Split Context - 2026-06-07

## Purpose
Record the context for extracting initial `--mcp-config` parsing from `restored-src/src/main.tsx`.

## Source Facts
- The bounded block starts after `preparePermissionMode(...)` in `restored-src/src/main.tsx`.
- The block initializes `dynamicMcpConfig` as `Record<string, ScopedMcpServerConfig>`.
- The block only processes CLI-provided `mcpConfig` entries, trimming empty strings before parsing.
- Each entry is first parsed as JSON with `safeParseJSON(...)`; invalid JSON is treated as a file path through `resolve(...)` and `parseMcpConfigFromFilePath(...)`.
- Parse errors are accumulated, logged with `logForDebugging(...)`, printed to stderr, and terminate with `process.exit(1)`.
- Non-SDK server names are checked against reserved Claude in Chrome names, and under `feature('CHICAGO_MCP')` against Computer Use MCP names.
- Parsed configs are scoped as `scope: 'dynamic'`, filtered through `filterMcpServersByPolicy(...)`, and blocked servers produce a warning.
- Later code in `restored-src/src/main.tsx` still mutates `dynamicMcpConfig` for Claude in Chrome and Chicago MCP.

## Constraints
- Preserve the CLI `process.stderr.write(...)` and `process.exit(1)` behavior.
- Preserve the `feature('CHICAGO_MCP')` gated dynamic import for Computer Use MCP reserved-name checks.
- Do not move Claude in Chrome setup, enterprise MCP checks, Chicago MCP setup, or downstream MCP resolution.
- Do not change `package/`, `package 2/`, or sourcemap artifacts.

## Primary Goal
Move only initial `--mcp-config` parsing and policy filtering into a focused startup helper, returning the initial `dynamicMcpConfig` object to `restored-src/src/main.tsx`.

## Risks
- Moving later `dynamicMcpConfig` mutations would change enterprise-policy ordering and increase behavior risk.
- Eagerly importing Computer Use MCP helpers would change the existing feature-gated dynamic import boundary.
- Dropping `type: 'sdk'` entries would break the SDK path documented in the source comments.

## Open Questions
- Whether downstream MCP config promise construction should become its own startup helper remains unconfirmed.
