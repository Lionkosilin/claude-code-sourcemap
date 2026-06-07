# Main Enterprise MCP Validation Split Technical Checklist - 2026-06-07

## Task
Extract enterprise MCP compatibility validation from `restored-src/src/main.tsx`.

## Checklist
- ✅ Confirm source block starts after `strictMcpConfig` derivation.
- ✅ Confirm source block ends before Chicago MCP setup.
- ✅ Confirm later `strictMcpConfig` usage remains in `restored-src/src/main.tsx`.
- ✅ Confirm `doesEnterpriseMcpConfigExist` remains needed later in `restored-src/src/main.tsx`.
- ✅ Create a new startup helper for enterprise MCP compatibility validation.
- ✅ Replace inline validation block in `restored-src/src/main.tsx` with helper call.
- ✅ Regenerate source function, feature line, file inventory, and Commander indexes.
- ✅ Add focused file index for the new helper.
- ✅ Verify export parity, generated line anchors, focused indexes, docs paths, placeholder scan, and package artifact equality.
- ✅ Update handoff, audit, and refactor docs with the new split.

## Source Facts
- `doesEnterpriseMcpConfigExist` is exported by `restored-src/src/services/mcp/config.ts`.
- `areMcpConfigsAllowedWithEnterpriseMcpConfig` is exported by `restored-src/src/services/mcp/config.ts`.
- `ScopedMcpServerConfig` is exported from `restored-src/src/services/mcp/types.ts`.
- `restored-src/src/main.tsx` uses `doesEnterpriseMcpConfigExist()` later when building `claudeaiConfigPromise`.

## Implementation Notes
- The helper should accept `strictMcpConfig: boolean` and `dynamicMcpConfig: Record<string, ScopedMcpServerConfig>`.
- The helper should not return a value; it either passes validation or terminates with `process.exit(1)`.
- Keep `strictMcpConfig` derivation in `restored-src/src/main.tsx`.

## Verification Evidence
- ✅ Added `restored-src/src/startup/enterpriseMcpValidation.ts`.
- ✅ `restored-src/src/main.tsx` calls `validateEnterpriseMcpConfigCompatibility(strictMcpConfig, dynamicMcpConfig)` after deriving `strictMcpConfig`.
- ✅ `restored-src/src/main.tsx` still owns later uses of `strictMcpConfig`.
- ✅ `restored-src/src/main.tsx` still imports and calls `doesEnterpriseMcpConfigExist()` later for `claudeaiConfigPromise`.
- ✅ `restored-src/src/main.tsx` no longer imports `areMcpConfigsAllowedWithEnterpriseMcpConfig`.
- ✅ Added focused index `docs/04-file-index/enterprise-mcp-validation-index.md`.
- ✅ Source-function index covers 1935 source files with 12570 rows.
- ✅ Source-feature-line index covers 1935 source files with 18128 rows.
- ✅ Source-file inventory covers 1935 source files with 11815 important-anchor rows and 513599 total source lines.
- ✅ `docs/04-file-index/main-commander-index.md` reports 0 command rows, 0 root option rows, and 1 action row.
- ✅ Export parity against `package/cli.js.map`: `../src/main.tsx` remains 2/2 exports and `../src/commands.ts` remains 26/26 exports.
- ✅ Generated line-anchor validation checked 42421 rows with 0 errors.
- ✅ Focused moved-index validation checked 23 focused indexes, including `docs/04-file-index/enterprise-mcp-validation-index.md`, with 0 errors.
- ✅ Docs path validation checked 3715 Markdown path references with 0 errors.
- ✅ placeholder scan found only intentional recovered source symbol names: `TODO_WRITE_TOOL_NAME` and `TODO_REMINDER_CONFIG`.
- ✅ `package/cli.js`, `package/cli.js.map`, and `package/package.json` remain byte-identical to their `package 2` counterparts.
