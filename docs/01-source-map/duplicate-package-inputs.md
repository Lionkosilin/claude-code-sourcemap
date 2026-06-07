# Duplicate Package Inputs

## Purpose
Document the relationship between `package` and `package 2`.

## Source Facts
- Local comparison showed `package/cli.js` and `package 2/cli.js` have identical content.
- Local comparison showed `package/cli.js.map` and `package 2/cli.js.map` have identical content.
- Local comparison showed `package/package.json` and `package 2/package.json` have identical content.
- Both directories contain package metadata and vendor binaries.

## Key Files
- `package/cli.js`
- `package 2/cli.js`
- `package/cli.js.map`
- `package 2/cli.js.map`
- `package/package.json`
- `package 2/package.json`

## Main Interfaces
Both package directories expose the same binary mapping through package metadata.

## Runtime Flow
The extraction script currently reads only `package/cli.js.map`. Since the matching files in `package 2` are identical, `package 2` is redundant for current source restoration.

## Dependencies
This conclusion depends on byte comparison of the relevant files.

## Risks
- Future package comparisons should re-run byte checks if either directory changes.
- File paths containing spaces require careful quoting in shell commands.

## Refactor Notes
Use `package` as the canonical package input unless a future task proves `package 2` diverged.

## Open Questions
- Why the duplicate directory exists in the workspace is not established.

