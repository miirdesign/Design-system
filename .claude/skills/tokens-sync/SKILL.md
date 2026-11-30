---
name: tokens-sync
description: Procedure to sync design tokens from Figma variables into src/tokens. Use when tokens change in Figma or on first setup.
---

# Tokens sync

## Steps

1. Read the Figma file URL from `figma/FILE.md`; extract the `fileKey`.
2. With the Figma MCP: `create_session`, then read local data with read-only `use_figma` scripts (load the `figma-use` skill first via `get_figma_skill`). `get_variable_defs` needs a layer selected in the desktop app and fails in headless sessions. Read, one call per inventory: `figma.variables.getLocalVariableCollectionsAsync()` (then each collection, resolving aliases to variable names), `getLocalTextStylesAsync()`, `getLocalEffectStylesAsync()`.
3. Update `figma/tokens.raw.json` (same shape as the existing file).
4. Run `pnpm tokens`. It regenerates `src/tokens/tokens.css` (primitives, semantic colors with Light in `:root` and Dark in `[data-theme='dark']`, spacing, radius, size, motion, layout, typography, shadows), `typography.css` (`.text-*` classes) and `tokens.ts`.
5. Diff against the previous version (`git diff`) and write the report.

## Naming

Figma `color/primary/500` becomes `--color-primary-500`. Slashes become hyphens, everything lowercase.

## Checklist

- [ ] No token lost silently (removed ones are listed)
- [ ] Renames flagged as breaking
- [ ] Components still compile: `pnpm exec tsc -b`
- [ ] Storybook builds: `pnpm build-storybook`
