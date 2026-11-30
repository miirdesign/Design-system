import type { Decorator, Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import { expectTouchTarget } from '../../test-utils/hit-area'
import { IconButton } from './IconButton'

const PlusIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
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
  tags: ['autodocs'],
  args: { icon: PlusIcon, 'aria-label': 'Add item', onClick: fn() },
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
  play: async ({ canvasElement }) => expectTouchTarget(within(canvasElement).getByRole('button', { name: 'Add item' })),
}
export const SizeMedium: Story = {
  decorators: [withRoom],
  args: { size: 'md' },
  play: async ({ canvasElement }) => expectTouchTarget(within(canvasElement).getByRole('button', { name: 'Add item' })),
}
export const Disabled: Story = { args: { disabled: true } }
export const SecondaryDisabled: Story = { args: { variant: 'secondary', disabled: true } }
export const GhostDisabled: Story = { args: { variant: 'ghost', disabled: true } }

export const Focus: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.tab()
    await expect(within(canvasElement).getByRole('button', { name: 'Add item' })).toHaveFocus()
  },
}

export const Clickable: Story = {
  play: async ({ canvasElement, args }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Add item' }))
    await expect(args.onClick).toHaveBeenCalledTimes(1)
  },
}

export const DisabledNotClickable: Story = {
  args: { disabled: true },
  play: async ({ canvasElement, args }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Add item' }))
    await expect(args.onClick).not.toHaveBeenCalled()
  },
}
