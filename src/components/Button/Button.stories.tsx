import type { Decorator, Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import { expectTouchTarget as expectHit, TOUCH_MIN } from '../../test-utils/hit-area'
import { Button } from './Button'

const PlusIcon = (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
    <path d="M8 3v10M3 8h10" />
  </svg>
)

const ArrowIcon = (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
)

// The expanded hit area extends past the control, so give it room inside the viewport.
const withRoom: Decorator = (Story) => (
  <div style={{ padding: 'var(--space-4)' }}>
    <Story />
  </div>
)

const meta = {
  title: 'Components/Button',
  component: Button,
  // Docs: <Name>.mdx (español) y <Name>.en.mdx (inglés); autodocs duplicaría la página.
  args: { children: 'Botón', onClick: fn() },
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'ghost', 'danger'],
      description: 'Visual style (Figma Type). Use a single primary per view.',
    },
    size: {
      control: 'inline-radio',
      options: ['sm', 'md', 'lg'],
      description: 'Control height: sm 32, md 40, lg 48.',
    },
    loading: {
      control: 'boolean',
      description: 'Shows a spinner, sets aria-busy and ignores clicks. The label is kept.',
    },
    disabled: { control: 'boolean', description: 'Native disabled state.' },
    fullWidth: { control: 'boolean', description: 'Fills the width of the container.' },
    leftIcon: { control: false, description: 'Decorative icon before the label.' },
    rightIcon: { control: false, description: 'Decorative icon after the label.' },
    children: { control: 'text', description: 'Label. Icon-only buttons need an aria-label.' },
    onClick: { action: 'clicked', description: 'Click handler.' },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Primary: Story = { args: { variant: 'primary' } }
export const Secondary: Story = { args: { variant: 'secondary' } }
export const Ghost: Story = { args: { variant: 'ghost' } }
export const Danger: Story = { args: { variant: 'danger', children: 'Eliminar' } }

export const Small: Story = {
  decorators: [withRoom],
  args: { size: 'sm' },
  play: async ({ canvasElement }) => expectHit(within(canvasElement).getByRole('button'), TOUCH_MIN),
}
export const Medium: Story = {
  decorators: [withRoom],
  args: { size: 'md' },
  play: async ({ canvasElement }) => expectHit(within(canvasElement).getByRole('button'), TOUCH_MIN),
}
export const Large: Story = {
  decorators: [withRoom],
  args: { size: 'lg' },
  play: async ({ canvasElement }) => expectHit(within(canvasElement).getByRole('button'), TOUCH_MIN),
}

export const Disabled: Story = {
  args: { disabled: true },
  // Filled variants use --color-bg-disabled (the token, not a hard-coded colour).
  play: async ({ canvasElement }) => {
    const probe = document.createElement('i')
    probe.style.background = 'var(--color-bg-disabled)'
    document.body.appendChild(probe)
    const expected = getComputedStyle(probe).backgroundColor
    probe.remove()
    await expect(getComputedStyle(within(canvasElement).getByRole('button')).backgroundColor).toBe(expected)
  },
}
export const DisabledSecondary: Story = { args: { variant: 'secondary', disabled: true } }
export const DisabledGhost: Story = {
  args: { variant: 'ghost', disabled: true },
  // Convention (same as Carbon and Figma): ghost has no container when disabled.
  play: async ({ canvasElement }) => {
    const cs = getComputedStyle(within(canvasElement).getByRole('button'))
    await expect(cs.backgroundColor).toBe('rgba(0, 0, 0, 0)')
    await expect(cs.borderTopColor).toBe('rgba(0, 0, 0, 0)')
  },
}
export const DisabledDanger: Story = { args: { variant: 'danger', disabled: true } }

export const Loading: Story = {
  decorators: [withRoom],
  args: { loading: true },
  play: async ({ canvasElement }) => expectHit(within(canvasElement).getByRole('button'), TOUCH_MIN),
}
export const LoadingSecondary: Story = { args: { variant: 'secondary', loading: true } }

export const WithLeftIcon: Story = { args: { leftIcon: PlusIcon, children: 'Añadir elemento' } }
export const WithRightIcon: Story = { args: { rightIcon: ArrowIcon, children: 'Continuar' } }
export const WithBothIcons: Story = {
  args: { leftIcon: PlusIcon, rightIcon: ArrowIcon, size: 'lg', children: 'Añadir y continuar' },
}
export const IconOnly: Story = {
  args: { leftIcon: PlusIcon, children: undefined, 'aria-label': 'Añadir elemento' },
}

export const FullWidth: Story = {
  args: { fullWidth: true },
  decorators: [
    (Story) => (
      <div style={{ width: '20rem' }}>
        <Story />
      </div>
    ),
  ],
}

export const LongText: Story = {
  args: { children: 'Una etiqueta de botón bastante más larga' },
}

export const Focus: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.tab()
    await expect(within(canvasElement).getByRole('button')).toHaveFocus()
  },
}

export const Clickable: Story = {
  play: async ({ canvasElement, args }) => {
    const button = within(canvasElement).getByRole('button')
    await userEvent.click(button)
    await expect(args.onClick).toHaveBeenCalledTimes(1)
  },
}

export const KeyboardActivation: Story = {
  play: async ({ canvasElement, args }) => {
    await userEvent.tab()
    await userEvent.keyboard('{Enter}')
    await userEvent.keyboard(' ')
    await expect(within(canvasElement).getByRole('button')).toHaveFocus()
    await expect(args.onClick).toHaveBeenCalledTimes(2)
  },
}

export const DisabledNotClickable: Story = {
  args: { disabled: true },
  play: async ({ canvasElement, args }) => {
    const button = within(canvasElement).getByRole('button')
    await userEvent.click(button)
    await expect(button).toBeDisabled()
    await expect(args.onClick).not.toHaveBeenCalled()
  },
}

export const LoadingNotClickable: Story = {
  args: { loading: true },
  play: async ({ canvasElement, args }) => {
    const button = within(canvasElement).getByRole('button')
    await userEvent.click(button)
    await expect(button).toHaveAttribute('aria-busy', 'true')
    await expect(args.onClick).not.toHaveBeenCalled()
  },
}
