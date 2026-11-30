---
name: new-component
description: Standard procedure to create a React component in this design system from its Figma definition. Use when asked to build or add a component.
---

# New component

## Steps

1. Identify the component in Figma (URL or node id). Read variants, states, sizes, spacing and tokens used.
2. Create the folder `src/components/<Name>/`:
   - `<Name>.tsx` — component, `forwardRef`, spreads native props, exposes `className`.
   - `<Name>.module.css` — styles using only `var(--token)` values.
   - `index.ts` — `export * from './<Name>'`.
3. Props: a union type per variant axis (`variant`, `size`), plus native element props via `ComponentPropsWithoutRef<'element'>`.
4. Add the export to `src/components/index.ts`.
5. Run `pnpm exec tsc -b` and `pnpm lint`.
6. Hand over to `stories-docs`, then `a11y-reviewer`, then `qa-tester`.

## Template

```tsx
import { forwardRef, type ComponentPropsWithoutRef } from 'react'
import styles from './Button.module.css'

export interface ButtonProps extends ComponentPropsWithoutRef<'button'> {
  variant?: 'primary' | 'secondary'
  size?: 'sm' | 'md' | 'lg'
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', className, ...rest }, ref) => (
    <button
      ref={ref}
      className={[styles.root, styles[variant], styles[size], className].filter(Boolean).join(' ')}
      {...rest}
    />
  ),
)
Button.displayName = 'Button'
```

## Definition of done

No raw colors or sizes, all Figma variants covered, typecheck and lint pass.

## Conventions (learned in wave 1)

- **Disabled state:** background `--color-bg-disabled`, border `--color-border-disabled`, text `--color-text-disabled`, icons `--color-icon-disabled`.
- **Focus:** `:focus-visible` with `--shadow-focus-ring`. Never remove the outline without replacing it.
- **Native first:** use the real element (`button`, `input`, `select`, `textarea`, `a`). Do not set ARIA that the native element already implies (e.g. no `aria-checked` on a native checkbox).
- **Tests:** accessibility checks run in strict mode, so a violation fails the story test. Do not disable an axe rule to pass; report it. Run only your component: `CHROMIUM_PATH=/usr/bin/google-chrome pnpm exec vitest run src/components/<Name>` (omit CHROMIUM_PATH where Playwright's browser is installed).
- **Reuse:** you may import existing components (`../Button`, `../IconButton`, ...) but never edit them.
