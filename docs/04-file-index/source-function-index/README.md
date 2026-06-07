# Source Function Index

## Purpose
Provide a generated per-file index of top-level declarations and line numbers for every `.ts` and `.tsx` file under `restored-src/src`.

## Source Facts
- Indexed source files: 1973.
- Files with detected top-level declarations: 1964.
- Detected top-level declarations: 12652.
- The generator is `docs/04-file-index/generate-source-function-index.mjs`.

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

## Method
The generator scans source text for top-level TypeScript and TSX declarations such as functions, classes, interfaces, types, enums, exported constants, and top-level arrow-function constants. It is optimized for navigation, not full semantic analysis.

## Risks
- Nested class methods and nested helper declarations are not listed.
- Unusual formatting can hide declarations from the text scanner.
- Always inspect the referenced source file before editing an interface.

