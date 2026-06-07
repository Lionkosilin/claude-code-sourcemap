# Publish Claude CLI GitHub Context - 2026-06-07

## Current State

- Workspace: `/Users/mst/Desktop/claude-code-sourcemap-main`.
- The directory is not currently a Git repository.
- The project contains an unofficial reconstruction of `@anthropic-ai/claude-code` version `2.1.88` from the npm package source map.
- Existing top-level README is brief and already states the unofficial/research-only nature of the repository.
- The repository contains reconstructed sources in `restored-src/`, analysis documentation in `docs/`, and original package artifacts in `package/`.
- A duplicate-looking `package 2/` directory is present and needs to be treated conservatively unless proven safe to omit.

## Constraints

- Follow the project instruction to inspect actual files before writing.
- Keep changes scoped to publishing readiness: README, ignore rules, task docs, Git initialization, commit, remote creation, and push.
- Do not remove or rewrite project content unless required for publication.
- GitHub publication is explicitly requested by the user, so remote GitHub writes are in scope.
- Local `gh` is not installed; GitHub connector currently exposes repository content operations but not repository creation.

## Primary Goal

Create a new GitHub repository for this project, write a README focused on the Claude CLI reverse-engineering process and findings, initialize local Git history, commit the project files, and push them to GitHub.
