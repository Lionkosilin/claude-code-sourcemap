# Main Chicago MCP Setup Split Context - 2026-06-07

## Purpose
Record the context for extracting Chicago/Computer Use MCP setup from `restored-src/src/main.tsx`.

## Source Facts
- The bounded block starts after enterprise MCP compatibility validation in `restored-src/src/main.tsx`.
- The block is guarded by `feature('CHICAGO_MCP')`, `getPlatform() === 'macos'`, and `!getIsNonInteractiveSession()`.
- The block dynamically imports `src/utils/computerUse/gates.js` and calls `getChicagoEnabled()`.
- When enabled, the block dynamically imports `src/utils/computerUse/setup.js`, calls `setupComputerUseMCP()`, merges returned MCP config into `dynamicMcpConfig`, and appends returned allowed tools.
- Failures are logged with `logForDebugging(...)` and `errorMessage(...)`; they do not terminate startup.
- Source comments say this block is intentionally placed after enterprise MCP validation.

## Constraints
- Preserve ordering after enterprise MCP validation.
- Preserve macOS and interactive-session guards before heavy dynamic imports.
- Preserve silent failure behavior.
- Preserve `allowedTools.push(...)` side effects.
- Do not move Claude in Chrome setup or enterprise MCP validation in this split.
- Do not change `package/`, `package 2/`, or sourcemap artifacts.

## Primary Goal
Move only Chicago/Computer Use MCP setup into a focused startup helper that returns updated `dynamicMcpConfig`.

## Risks
- Moving the block before enterprise MCP validation can reintroduce the source-commented enterprise config exit behavior.
- Eagerly importing Computer Use setup modules can change startup cost and feature-gating behavior.

## Open Questions
- Whether channel flag parsing should be the next root action helper remains unconfirmed.
