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
