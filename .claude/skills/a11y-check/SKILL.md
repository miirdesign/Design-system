---
name: a11y-check
description: Accessibility checklist (WCAG 2.2 AA) for design system components. Use when reviewing a component or story for accessibility.
---

# Accessibility check

## Checklist

**Semantics**
- [ ] Uses the correct native element (`button`, `a`, `input`, `dialog`) before reaching for ARIA
- [ ] Every control has an accessible name (label, `aria-label` or `aria-labelledby`)

**Keyboard and focus**
- [ ] Fully operable with keyboard (Tab, Shift+Tab, Enter, Space, Esc, arrows where relevant)
- [ ] Visible focus indicator with sufficient contrast
- [ ] Focus is managed for overlays (trap, return focus on close)

**Visual**
- [ ] Text contrast at least 4.5:1 (3:1 for large text and UI boundaries)
- [ ] Information is not conveyed by color alone
- [ ] Touch target at least 48x48 CSS px (project rule; WCAG 2.2 AA minimum is 24px, AAA 44px), verified with `expectTouchTarget`
- [ ] Respects `prefers-reduced-motion`

**States**
- [ ] Disabled, error and loading states are announced (`aria-disabled`, `aria-invalid`, `aria-busy`, live regions)

## Tooling

Storybook addon-a11y (axe) runs on every story: `pnpm exec vitest run`. Automated checks catch only part of the issues; the manual checklist above still applies.
