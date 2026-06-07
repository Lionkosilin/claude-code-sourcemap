# Source Feature Line Index

## Purpose
Provide a generated per-file index of important feature anchors and line numbers for every `.ts` and `.tsx` file under `restored-src/src`.

## Source Facts
- Indexed source files: 1973.
- Files with detected feature anchors: 1973.
- Detected feature anchors: 21027.
- The generator is `docs/04-file-index/generate-source-feature-line-index.mjs`.
- A `Depth` value of 0 usually means a top-level declaration; higher values indicate nested features such as class methods, object methods, callbacks, or type members.

## Index Files
- [extension-systems.md](extension-systems.md): 39 files.
- [types-constants-native-other.md](types-constants-native-other.md): 155 files.
- [runtime-support.md](runtime-support.md): 92 files.
- [core.md](core.md): 18 files.
- [commands.md](commands.md): 195 files.
- [components.md](components.md): 389 files.
- [hooks-ink-ui.md](hooks-ink-ui.md): 203 files.
- [services.md](services.md): 130 files.
- [tools.md](tools.md): 188 files.
- [utils.md](utils.md): 564 files.

## Highest-Density Files
- `bootstrap/state.ts`: 231 anchors.
- `utils/sessionStorage.ts`: 193 anchors.
- `native-ts/yoga-layout/index.ts`: 183 anchors.
- `utils/messages.ts`: 174 anchors.
- `services/mcp/client.ts`: 148 anchors.
- `screens/REPL.tsx`: 145 anchors.
- `entrypoints/sdk/coreSchemas.ts`: 136 anchors.
- `utils/attachments.ts`: 119 anchors.
- `utils/bash/bashParser.ts`: 108 anchors.
- `utils/Cursor.ts`: 108 anchors.
- `services/tips/tipRegistry.ts`: 102 anchors.
- `utils/hooks.ts`: 99 anchors.
- `cli/print.ts`: 93 anchors.
- `utils/auth.ts`: 92 anchors.
- `ink/screen.ts`: 87 anchors.

## Method
The generator scans source text for exported declarations, type declarations, function declarations, function-valued constants, class/object methods, accessors, and interface/type method signatures. It is designed for source navigation and reverse-engineering handoff, not compiler-grade semantic analysis.

## Risks
- Some nested callbacks and unusual TypeScript syntax may be missed.
- Some object or method anchors may be broader than a single product feature.
- Always inspect the referenced source line and nearby code before editing behavior.

