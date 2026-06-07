# claude-code-sourcemap

[![linux.do](https://img.shields.io/badge/linux.do-huo0-blue?logo=linux&logoColor=white)](https://linux.do)

> [!WARNING]
> This repository is unofficial. It is reconstructed from the public npm package and source map of `@anthropic-ai/claude-code` for security research, interoperability research, and architecture study only.
>
> 本仓库为非官方研究整理版，基于公开 npm 发布包及其 source map 进行还原和分析，仅用于技术研究、架构学习与互操作性分析。源码版权归 Anthropic 所有；本仓库不代表 Anthropic 官方源码仓库，也不应被视为可发布或可商用的上游源码。

## 项目定位

这是一个围绕 Claude CLI / Claude Code npm 包展开的逆向工程研究仓库。核心目标不是重新实现一个 CLI，而是尽可能保留可验证的证据链：从公开发布包中的 `cli.js.map` 提取 `sourcesContent`，恢复 TypeScript/TSX 文件树，再基于恢复结果建立架构文档、关键文件索引、命令/工具系统索引和后续拆分计划。

当前分析对象：

- npm 包：`@anthropic-ai/claude-code`
- 版本：`2.1.88`
- CLI 入口声明：`package/package.json` 中的 `"claude": "cli.js"`
- 主要原始输入：`package/cli.js` 与 `package/cli.js.map`
- 恢复脚本：`extract-sources.js`

## 逆向工程方法

本项目采用 source map 优先的还原方式，而不是从压缩包文本中猜测模块边界。

1. 保留 npm 发布包原始产物：`package/cli.js`、`package/cli.js.map`、`package/package.json`、`package/bun.lock`、`package/sdk-tools.d.ts` 及 vendored runtime 文件。
2. 使用 `extract-sources.js` 读取 `cli.js.map` 中的 `sources` 与 `sourcesContent`。
3. 将 source map 中携带的源码内容恢复到 `restored-src/`。
4. 对恢复后的 `restored-src/src` 建立多层索引：目录索引、文件清单、函数/特征行号索引、重要锚点反查索引。
5. 基于可定位的源码与索引撰写架构和子系统文档，避免只凭命名或行为猜测。

这条路径的优点是可追溯：每个恢复文件都能回到发布包中的 source map 证据。限制也很明确：它不能证明 Anthropic 内部仓库的真实目录结构、构建配置、feature flag 矩阵或未发布源码。

## 已取得成果

- 从公开 npm 包 source map 恢复出完整研究用源码树。
- `package/cli.js.map` 包含 4,756 个 `sources` 与 4,756 个 `sourcesContent` 条目。
- 当前 `restored-src/src` 索引覆盖 1,973 个 `.ts` / `.tsx` 文件。
- 生成的文件清单统计到 515,283 行恢复源码。
- 生成 21,027 个候选 feature anchors，并保留 12,910 个重要锚点用于快速定位。
- 建立 Claude CLI 启动路径、命令系统、工具系统、权限模型、MCP / plugin / skill 动态能力、远程会话、遥测与配置系统等文档。
- 对高风险集中入口进行了拆分记录和验证记录，尤其是 `main.tsx`、`commands.ts`、`tools.ts` 相关路径。

## 关键目录

```text
.
├── package/                 # npm 发布包原始输入与 vendored runtime 文件
├── restored-src/            # 从 source map 恢复的源码树
├── docs/
│   ├── 01-source-map/       # source map 与包输入说明
│   ├── 02-architecture/     # 高层架构与运行流
│   ├── 03-core-systems/     # 核心子系统分析
│   ├── 04-file-index/       # 自动生成的源码索引
│   ├── 05-refactor-plans/   # 拆分与重构计划
│   └── 06-agent-handoff/    # 当前状态、交接与验证清单
├── extract-sources.js       # source map 提取脚本
└── README.md
```

## 重点发现

### 启动与入口

恢复结果显示 CLI 启动并不是单一入口直接进入 REPL。`restored-src/src/entrypoints/cli.tsx` 先处理若干 fast path 和特殊模式，完整路径再进入 `restored-src/src/main.tsx`，初始化设置、认证、遥测、权限、MCP、插件、技能、命令、工具和会话状态。

参考文档：

- `docs/02-architecture/startup-and-entrypoints.md`
- `docs/04-file-index/main-commander-index.md`

### 命令系统

Claude CLI 的 slash command 体系由静态命令、动态命令、插件命令、MCP 命令和技能选择相关逻辑共同组成。仓库中已经为命令注册、动态加载、远程过滤、built-in definitions 和 skill selector 相关路径建立拆分与验证记录。

参考文档：

- `docs/03-core-systems/command-system.md`
- `docs/04-file-index/main-commander-index.md`

### 工具系统

工具系统围绕模型可调用能力组织：基础工具、权限过滤、MCP 工具、运行时合并和工具池组装。恢复源码中 `ToolUseContext`、`ToolPermissionContext`、工具 registry 和各工具实现可以帮助分析 Claude CLI 如何把本地文件、shell、搜索、编辑等能力暴露给模型。

参考文档：

- `docs/03-core-systems/tool-system.md`
- `restored-src/src/Tool.ts`
- `restored-src/src/tools/`

### MCP、插件与技能

恢复结果显示 Claude CLI 具备动态能力加载机制：MCP servers、plugins、skills、bundled capabilities、缓存路径和 enterprise policy 共同影响会话中可见的命令、工具和资源。

参考文档：

- `docs/03-core-systems/mcp-plugin-skill-system.md`
- `restored-src/src/services/mcp/`
- `restored-src/src/utils/plugins/`
- `restored-src/src/skills/`

### 权限与安全边界

权限系统并不是简单的命令开关，而是影响工具暴露、deny rules、上下文构造和交互式确认路径。相关类型和实现集中在 `restored-src/src/types/permissions.ts`、`restored-src/src/Tool.ts`、工具 registry 以及权限 UI/组件路径中。

参考文档：

- `docs/03-core-systems/permission-and-security.md`
- `restored-src/src/types/permissions.ts`

## 快速阅读路径

建议按以下顺序阅读：

1. `docs/01-source-map/package-sources.md`
2. `docs/02-architecture/high-level-architecture.md`
3. `docs/04-file-index/important-files-index.md`
4. `docs/03-core-systems/tool-system.md`
5. `docs/03-core-systems/command-system.md`
6. `docs/03-core-systems/mcp-plugin-skill-system.md`
7. `docs/06-agent-handoff/current-state.md`

需要定位具体函数或文件时，优先使用：

- `docs/04-file-index/source-file-inventory/README.md`
- `docs/04-file-index/source-directory-index/README.md`
- `docs/04-file-index/source-anchor-index/README.md`
- `docs/04-file-index/source-function-index/README.md`
- `docs/04-file-index/source-feature-line-index/README.md`

## 重新提取源码

```bash
node extract-sources.js
```

脚本会读取 `package/cli.js.map` 并根据 source map 内容写入 `restored-src/`。重新运行前请确认你希望覆盖当前恢复结果。

## 验证索引

```bash
node docs/04-file-index/validate-source-indexes.mjs
```

该脚本用于检查生成索引的覆盖率、README 统计和行号锚点一致性。

## 边界与声明

- 本仓库不是 Anthropic 官方仓库。
- 本仓库不声称还原了 Anthropic 内部源码仓库的真实历史、提交结构或构建系统。
- `restored-src/` 是基于公开 source map 的研究用恢复结果。
- `package/` 中的 npm 发布包内容及恢复出的源码版权归原权利人所有。
- 请勿将本仓库用于商业分发、绕过授权、规避安全策略或任何违反上游许可和法律法规的用途。

如有权利方认为本仓库内容不应公开，请联系删除或调整。
