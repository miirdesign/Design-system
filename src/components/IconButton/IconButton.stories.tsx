import type { Decorator, Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import { expectTouchTarget, TOUCH_TARGET } from '../../test-utils/hit-area'
import { IconButton } from './IconButton'

const PlusIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
    <path d="M12 5v14M5 12h14" />
  </svg>
)

// The expanded hit area extends past the control, so give it room inside the viewport.
const withRoom: Decorator = (Story) => (
  <div style={{ padding: 'var(--space-4)' }}>
    <Story />
  </div>
)

const meta = {
  title: 'Components/IconButton',
  component: IconButton,
  // Docs: <Name>.mdx (español) y <Name>.en.mdx (inglés); autodocs duplicaría la página.
  args: { icon: PlusIcon, 'aria-label': 'Añadir elemento', onClick: fn() },
  argTypes: {
    'aria-label': { description: 'Required accessible name (the button has no visible text).', control: 'text' },
    icon: { description: 'Icon node (decorative, hidden from assistive tech).', control: false },
    variant: {
      description: 'Visual style.',
      control: 'inline-radio',
      options: ['primary', 'secondary', 'ghost'],
    },
    size: { description: 'Control size: sm = 32px, md = 40px.', control: 'inline-radio', options: ['sm', 'md'] },
    disabled: { description: 'Disables the button.', control: 'boolean' },
    onClick: { description: 'Click handler.', action: 'clicked' },
    className: { description: 'Extra class name for the root element.', control: 'text' },
  },
} satisfies Meta<typeof IconButton>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Primary: Story = { args: { variant: 'primary' } }
export const Secondary: Story = { args: { variant: 'secondary' } }
export const Ghost: Story = { args: { variant: 'ghost' } }
export const SizeSmall: Story = {
  decorators: [withRoom],
  args: { size: 'sm' },
  play: async ({ canvasElement }) => expectTouchTarget(within(canvasElement).getByRole('button', { name: 'Añadir elemento' })),
}
export const IconIs24px: Story = {
  decorators: [withRoom],
  play: async ({ canvasElement }) => {
    // Icon is 24px in both sizes, hit area is 48px.
    const btn = within(canvasElement).getByRole('button', { name: 'Añadir elemento' })
    const svg = btn.querySelector('svg') as SVGElement
    const r = svg.getBoundingClientRect()
    await expect(r.width).toBe(24)
    await expect(r.height).toBe(24)
    expectTouchTarget(btn, TOUCH_TARGET)
  },
}
export const IconIs24pxMedium: Story = {
  decorators: [withRoom],
  args: { size: 'md' },
  play: async ({ canvasElement }) => {
    const btn = within(canvasElement).getByRole('button', { name: 'Añadir elemento' })
    const r = (btn.querySelector('svg') as SVGElement).getBoundingClientRect()
    await expect([r.width, r.height]).toEqual([24, 24])
  },
}
export const SizeMedium: Story = {
  decorators: [withRoom],
  args: { size: 'md' },
  play: async ({ canvasElement }) => expectTouchTarget(within(canvasElement).getByRole('button', { name: 'Añadir elemento' })),
}
export const Disabled: Story = { args: { disabled: true } }
export const SecondaryDisabled: Story = {
  args: { variant: 'secondary', disabled: true },
  play: async ({ canvasElement }) => {
    // Outline variant: no fill when disabled.
    await expect(getComputedStyle(within(canvasElement).getByRole('button', { name: 'Añadir elemento' })).backgroundColor).toBe('rgba(0, 0, 0, 0)')
  },
}
export const GhostDisabled: Story = {
  args: { variant: 'ghost', disabled: true },
  play: async ({ canvasElement }) => {
    const cs = getComputedStyle(within(canvasElement).getByRole('button', { name: 'Añadir elemento' }))
    await expect(cs.backgroundColor).toBe('rgba(0, 0, 0, 0)')
    await expect(cs.borderTopColor).toBe('rgba(0, 0, 0, 0)')
  },
}

export const Focus: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.tab()
    await expect(within(canvasElement).getByRole('button', { name: 'Añadir elemento' })).toHaveFocus()
  },
}

export const Clickable: Story = {
  play: async ({ canvasElement, args }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Añadir elemento' }))
    await expect(args.onClick).toHaveBeenCalledTimes(1)
  },
}

export const DisabledNotClickable: Story = {
  args: { disabled: true },
  play: async ({ canvasElement, args }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Añadir elemento' }))
    await expect(args.onClick).not.toHaveBeenCalled()
  },
}
