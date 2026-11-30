---
name: release
description: Steps to version, document and publish the design system and its Storybook. Use when preparing a release or setting up CI.
---

# Release

## CI (every pull request)

`pnpm install --frozen-lockfile` → `pnpm lint` → `pnpm exec tsc -b` → `pnpm exec vitest run` → `pnpm build-storybook`.

## Storybook hosting

Published to GitHub Pages by GitHub Actions on every push to `main`: `pnpm build-storybook`, then `actions/upload-pages-artifact` with `storybook-static` and `actions/deploy-pages`. No token is needed; the repository's Pages source must be set to "GitHub Actions".

## Versioning

Changesets: each change adds a `.changeset/*.md` file (patch / minor / major). On release, run `pnpm changeset version`, review the changelog, commit.

## Before publishing

- [ ] All checks pass
- [ ] Breaking changes (token renames, removed props) are marked major
- [ ] The user has confirmed the release explicitly
