# Source Anchor Index

## Purpose
Provide a generated reverse lookup from retained important anchor names to source files and line numbers.

## Source Facts
- Anchor occurrences indexed: 12910.
- Unique anchor names indexed: 10035.
- Anchor names with multiple occurrences: 728.
- Source files represented: 1973.
- The generator is `docs/04-file-index/generate-source-anchor-index.mjs`.
- Source facts are derived from `docs/04-file-index/source-file-inventory/manifest.json` retained important anchors.

## Index Files
- [underscore.md](underscore.md): 444 anchors, 65 unique names.
- [a.md](a.md): 535 anchors, 417 unique names.
- [b.md](b.md): 314 anchors, 290 unique names.
- [c.md](c.md): 1172 anchors, 972 unique names.
- [d.md](d.md): 626 anchors, 416 unique names.
- [e.md](e.md): 467 anchors, 410 unique names.
- [f.md](f.md): 498 anchors, 457 unique names.
- [g.md](g.md): 1300 anchors, 1185 unique names.
- [h.md](h.md): 330 anchors, 280 unique names.
- [i.md](i.md): 974 anchors, 732 unique names.
- [j.md](j.md): 26 anchors, 24 unique names.
- [k.md](k.md): 59 anchors, 52 unique names.
- [l.md](l.md): 413 anchors, 302 unique names.
- [m.md](m.md): 572 anchors, 525 unique names.
- [n.md](n.md): 153 anchors, 143 unique names.
- [o.md](o.md): 515 anchors, 219 unique names.
- [p.md](p.md): 1044 anchors, 681 unique names.
- [q.md](q.md): 43 anchors, 41 unique names.
- [r.md](r.md): 801 anchors, 655 unique names.
- [s.md](s.md): 1164 anchors, 998 unique names.
- [t.md](t.md): 549 anchors, 495 unique names.
- [u.md](u.md): 550 anchors, 371 unique names.
- [v.md](v.md): 157 anchors, 127 unique names.
- [w.md](w.md): 183 anchors, 157 unique names.
- [x.md](x.md): 8 anchors, 8 unique names.
- [y.md](y.md): 7 anchors, 7 unique names.
- [z.md](z.md): 6 anchors, 6 unique names.

## Highest-Collision Names
- `Props`: 283 occurrences.
- `_temp`: 157 occurrences.
- `default`: 118 occurrences.
- `useEffect`: 105 occurrences.
- `_temp2`: 81 occurrences.
- `load`: 76 occurrences.
- `call`: 75 occurrences.
- `inputSchema`: 63 occurrences.
- `AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS`: 57 occurrences.
- `_temp3`: 53 occurrences.
- `outputSchema`: 49 occurrences.
- `isEnabled`: 46 occurrences.
- `InputSchema`: 41 occurrences.
- `Output`: 38 occurrences.
- `OutputSchema`: 35 occurrences.
- `onDone`: 33 occurrences.
- `description`: 32 occurrences.
- `_temp4`: 31 occurrences.
- `onCancel`: 31 occurrences.
- `renderToolUseMessage`: 31 occurrences.

## Method
The generator indexes retained important anchors from the source-file inventory. Names are not semantically resolved; duplicate names across scopes and files are expected.

## Risks
- This is a navigation index, not a compiler binding graph.
- Generated temporary names such as `_temp` can appear many times.
- Always inspect the referenced source file and surrounding lines before editing behavior.

