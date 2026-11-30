---
name: write-story
description: Conventions for writing Storybook stories and docs for components in this design system. Use when creating or editing *.stories.tsx or *.mdx files.
---

# Write stories

## Conventions

- Format: CSF3, TypeScript, `satisfies Meta<typeof Component>`.
- `title: 'Components/<Name>'`, `tags: ['autodocs']`.
- `argTypes` documents every prop with description and control type.
- One story per variant and state: Default, each variant, each size, Disabled, Loading/Error when applicable, long text.
- Interactive behavior gets a `play` function using `storybook/test` (`userEvent`, `expect`, `within`).

## Template

```tsx
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import { Button } from './Button'

const meta = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  args: { children: 'Button', onClick: fn() },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = { args: { variant: 'primary' } }
export const Disabled: Story = { args: { disabled: true } }

export const Clickable: Story = {
  play: async ({ canvasElement, args }) => {
    await userEvent.click(within(canvasElement).getByRole('button'))
    await expect(args.onClick).toHaveBeenCalled()
  },
}
```

## Docs (MDX)

Only when autodocs is not enough: when to use, when not to use, accessibility notes, do/don't examples.
