# Design System

React + TypeScript + Vite + Storybook. Source of truth: Figma.

## Commands

```bash
pnpm install
pnpm storybook          # dev server on :6006
pnpm build-storybook    # static build
pnpm lint
pnpm exec tsc -b
pnpm exec vitest run    # stories as tests
```

## Structure

- `src/tokens/` design tokens (synced from Figma)
- `src/components/` one folder per component
- `figma/` Figma file reference and raw token export
- `.claude/agents/` figma-tokens, component-builder, stories-docs, a11y-reviewer, qa-tester, release-ci
- `.claude/skills/` new-component, tokens-sync, write-story, a11y-check, release

## Tests

`pnpm exec vitest run` runs every story as a test in Chromium, with accessibility checks (axe) set to fail. If Playwright cannot download its browser, point it at a system Chrome: `CHROMIUM_PATH=/usr/bin/google-chrome pnpm exec vitest run`.
