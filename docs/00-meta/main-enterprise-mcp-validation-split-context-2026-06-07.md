# Main Enterprise MCP Validation Split Context - 2026-06-07

## Purpose
Record the context for extracting enterprise MCP compatibility validation from `restored-src/src/main.tsx`.

## Source Facts
- The bounded block starts after Claude in Chrome setup and after `strictMcpConfig` is derived from `options.strictMcpConfig`.
- The block calls `doesEnterpriseMcpConfigExist()` before enforcing enterprise MCP restrictions.
- If an enterprise MCP config exists and `strictMcpConfig` is true, the block writes a red error to stderr and exits.
- If an enterprise MCP config exists and `dynamicMcpConfig` contains non-internal server types, the block writes a red error to stderr and exits.
- The block must run before Chicago MCP setup because the source comment says Chicago MCP is intentionally placed after the enterprise MCP config check.
- Later code still uses `strictMcpConfig` and `doesEnterpriseMcpConfigExist()`.

## Constraints
- Preserve the ordering after Claude in Chrome setup and before Chicago MCP setup.
- Preserve exact stderr text and `process.exit(1)` behavior.
- Do not move `strictMcpConfig` declaration because later MCP config promises still use it.
- Do not remove `doesEnterpriseMcpConfigExist` from `restored-src/src/main.tsx` because later code still calls it.
- Do not change `package/`, `package 2/`, or sourcemap artifacts.

## Primary Goal
Move only enterprise MCP compatibility validation into a focused startup helper.

## Risks
- Moving the check after Chicago MCP setup would change behavior for Chicago MCP under enterprise config.
- Moving `strictMcpConfig` derivation would increase scope because later MCP resolution depends on it.

## Open Questions
- Whether downstream MCP config promise construction should become its own startup helper remains unconfirmed.
