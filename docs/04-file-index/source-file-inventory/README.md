# Source File Inventory

## Purpose
Provide a generated per-file inventory for every `.ts` and `.tsx` file under `restored-src/src`, including file role inference, important line anchors, public surface, and internal dependency groups.

## Source Facts
- Indexed source files: 1973.
- Total source lines: 515283.
- Files with detected feature anchors: 1973.
- Files with detected public surface: 1969.
- Detected feature anchors before compaction: 21027.
- Important anchors retained in this inventory: 12910.
- The generator is `docs/04-file-index/generate-source-file-inventory.mjs`.
- File roles are marked as inference because they are derived from local source text and paths.

## Inventory Files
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
The generator scans local source text for imports, exports, top-level declarations, nested methods, and type members. It then keeps a compact set of important anchors per file, prioritizing public and top-level entries.

## Risks
- Role descriptions are heuristic and must be checked against source before behavior changes.
- Some source-map recovery gaps can leave import specifiers without corresponding recovered files.
- The inventory is optimized for agent navigation, not full semantic analysis.

