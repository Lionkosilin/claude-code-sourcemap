# Publish Claude CLI GitHub Technical Plan - 2026-06-07

- ✅ Inspect workspace structure and current Git state.
- ✅ Confirm this directory is not already a Git repository.
- ✅ Read existing README and package metadata before rewriting.
- ✅ Check available GitHub publishing interfaces.
- ✅ Determine whether a GitHub repo can be created from available credentials/tools.
- ✅ Decide whether to track or ignore duplicate/system files such as `.DS_Store` and `package 2/`.
- ✅ Rewrite `README.md` with reverse-engineering focus.
- ✅ Add minimal publication ignore rules if needed.
- ✅ Run existing source-index validation.
- ✅ Initialize Git repository and create initial commit.
- ✅ Create new GitHub repository: `Lionkosilin/claude-code-sourcemap`.
- ✅ Push committed project files to GitHub.
- ✅ Verify remote repository state after push.

## Verification Notes

- ✅ `node docs/04-file-index/validate-source-indexes.mjs` completed with `errors: 0`.
- ✅ Initial commit: `c7bb79a` (`Initial Claude CLI sourcemap research archive`).
- ✅ Remote URL: `https://github.com/Lionkosilin/claude-code-sourcemap.git`.
- ✅ Push completed for `main -> main`.
- ✅ `git ls-remote --heads origin main` returned `c7bb79a2b1ba9131d9770b46b0408ed056461434` before the final task-log update commit.
- ❓ GitHub warned that `package/cli.js.map` is 57 MB, above the 50 MB recommended maximum. It remains below GitHub's hard file-size limit and was accepted.
