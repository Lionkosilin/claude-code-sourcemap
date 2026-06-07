# Main Claude In Chrome Setup Split Context - 2026-06-07

## Purpose
Record the context for extracting Claude in Chrome setup from `restored-src/src/main.tsx`.

## Source Facts
- The bounded block starts after initial dynamic MCP config preparation in `restored-src/src/main.tsx`.
- The block reads `options.chrome` and stores the explicit flag through `setChromeFlagOverride(...)`.
- The block computes `enableClaudeInChrome` from `shouldEnableClaudeInChrome(...)` plus the ant-or-Claude.ai-subscriber check.
- The block computes `autoEnableClaudeInChrome` from `shouldAutoEnableClaudeInChrome()`.
- Explicit enable setup logs success/failure analytics, calls `setupClaudeInChrome()`, merges returned MCP config, pushes returned allowed tools, and prepends the returned Chrome system prompt.
- Explicit enable setup failures log diagnostics, print `Error: Failed to run with Claude in Chrome.`, and terminate with `process.exit(1)`.
- Auto-enable setup silently skips failures, merges returned MCP config, and appends a skill hint to `appendSystemPrompt`.
- Later enterprise MCP validation must still run after Claude in Chrome setup and before Chicago MCP setup.

## Constraints
- Preserve `dynamicMcpConfig` merge order before enterprise MCP validation.
- Preserve `allowedTools.push(...)` side effects.
- Preserve explicit-enable failure logging and exit behavior.
- Preserve silent auto-enable failure behavior.
- Do not move enterprise MCP validation or Chicago MCP setup in this split.
- Do not change `package/`, `package 2/`, or sourcemap artifacts.

## Primary Goal
Move only Claude in Chrome setup into a focused startup helper that returns updated `dynamicMcpConfig`, `appendSystemPrompt`, and `enableClaudeInChrome`.

## Risks
- Moving this block after enterprise MCP validation would change policy handling for Chrome MCP config.
- Dropping the explicit `setChromeFlagOverride(...)` call would affect teammate inheritance.
- Reordering prompt concatenation would change model-visible instructions.

## Open Questions
- Whether a later setup-screen orchestration helper should consume `enableClaudeInChrome` and `devChannels` together remains unconfirmed.
