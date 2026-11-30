import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import { Button } from '../Button'
import { Tooltip } from './Tooltip'

const meta = {
  title: 'Components/Tooltip',
  component: Tooltip,
  // Docs: <Name>.mdx (español) y <Name>.en.mdx (inglés); autodocs duplicaría la página.
  args: {
    content: 'Texto de ayuda',
    placement: 'top',
    children: <Button variant="secondary">Pasa el ratón o enfoca</Button>,
  },
  argTypes: {
    content: { description: 'Short, non-essential text. No interactive content.', control: 'text' },
    placement: {
      description: 'Side of the trigger where the tooltip appears (arrow points to the trigger).',
      control: 'inline-radio',
      options: ['top', 'bottom', 'left', 'right'],
    },
    openDelay: { description: 'Hover delay in ms (focus opens immediately).', control: 'number' },
    children: { description: 'Trigger element; receives aria-describedby while open.', control: false },
  },
  decorators: [
    (Story) => (
      <div style={{ padding: '80px 160px', display: 'flex', justifyContent: 'center' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Tooltip>

export default meta
type Story = StoryObj<typeof meta>

export const Top: Story = { args: { placement: 'top' } }
export const Bottom: Story = { args: { placement: 'bottom' } }
export const Left: Story = { args: { placement: 'left' } }
export const Right: Story = { args: { placement: 'right' } }

export const Dark: Story = {
  args: { placement: 'top' },
  globals: { theme: 'dark' },
}

export const LongText: Story = {
  args: {
    content:
      'Una pista más larga que ocupa varias líneas porque el tooltip tiene un ancho máximo, para que siga siendo legible.',
  },
}

export const Hover: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const trigger = canvas.getByRole('button')
    await userEvent.hover(trigger)
    const tip = await canvas.findByRole('tooltip')
    await expect(trigger).toHaveAttribute('aria-describedby', tip.id)
    // Hoverable: pointer moves onto the tooltip, it stays.
    await userEvent.hover(tip)
    await expect(canvas.getByRole('tooltip')).toBeInTheDocument()
    await userEvent.unhover(tip)
    await waitFor(() => expect(canvas.queryByRole('tooltip')).toBeNull())
    await expect(trigger).not.toHaveAttribute('aria-describedby')
  },
}

export const KeyboardFocus: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.tab()
    const trigger = canvas.getByRole('button')
    await expect(trigger).toHaveFocus()
    const tip = await canvas.findByRole('tooltip')
    await expect(trigger).toHaveAttribute('aria-describedby', tip.id)
    await userEvent.tab()
    await waitFor(() => expect(canvas.queryByRole('tooltip')).toBeNull())
  },
}

export const EscapeDismiss: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.tab()
    await canvas.findByRole('tooltip')
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(canvas.queryByRole('tooltip')).toBeNull())
    await expect(canvas.getByRole('button')).toHaveFocus()
  },
}
