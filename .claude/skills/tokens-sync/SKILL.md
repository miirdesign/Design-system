---
name: tokens-sync
description: Procedure to sync design tokens from Figma variables into src/tokens. Use when tokens change in Figma or on first setup.
---

# Tokens sync

## Steps

1. Read the Figma file URL from `figma/FILE.md`; extract the `fileKey`.
2. With the Figma MCP: `create_session`, then `get_variable_defs`. Use `search_design_system` for text, effect and grid styles not covered by variables.
3. Save the raw result in `figma/tokens.raw.json`.
4. Regenerate `src/tokens/tokens.css`:
   - Group by prefix: `--color-*`, `--font-*`, `--space-*`, `--radius-*`, `--shadow-*`.
   - Modes go in `[data-theme="<mode>"]` blocks.
5. Regenerate `src/tokens/tokens.ts` with the same values, typed.
6. Diff against the previous version and write the report.

## Naming

Figma `color/primary/500` becomes `--color-primary-500`. Slashes become hyphens, everything lowercase.

## Checklist

- [ ] No token lost silently (removed ones are listed)
- [ ] Renames flagged as breaking
- [ ] Components still compile: `pnpm exec tsc -b`
- [ ] Storybook builds: `pnpm build-storybook`
