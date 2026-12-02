import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import { Button } from '../Button'
import { Popover } from './Popover'

const meta = {
  title: 'Components/Popover',
  component: Popover,
  // Docs: Popover.mdx (español) y Popover.en.mdx (inglés); autodocs duplicaría la página.
  parameters: { layout: 'padded' },
  args: {
    trigger: <Button variant="secondary">¿Cómo se usa?</Button>,
    title: 'Rutina diaria',
    children: 'Aplica el sérum después de limpiar la piel y antes de la crema, por la mañana y por la noche.',
    closeLabel: 'Cerrar',
    onOpenChange: fn(),
  },
  argTypes: {
    title: { control: 'text', description: 'Heading; names the dialog.' },
    children: { control: 'text', description: 'Body content.' },
    actions: { control: false, description: 'Buttons at the bottom right.' },
    placement: { control: 'inline-radio', options: ['bottom', 'top'], description: 'Opens below or above the trigger.' },
    align: { control: 'inline-radio', options: ['start', 'end'], description: 'Aligns with the start or end edge of the trigger.' },
    open: { control: 'boolean', description: 'Controlled open state.' },
    defaultOpen: { control: 'boolean', description: 'Initial state when uncontrolled.' },
    showClose: { control: 'boolean', description: 'Shows the close button.' },
    closeLabel: { control: 'text', description: 'Accessible name of the close button (localise it).' },
    onOpenChange: { action: 'openChange', description: 'Called when it asks to open or close.' },
  },
  decorators: [
    (Story) => (
      <div style={{ minHeight: 280, paddingBlock: 8 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Popover>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { args: { defaultOpen: true } }

export const WithActions: Story = {
  args: {
    defaultOpen: true,
    actions: (
      <>
        <Button variant="secondary" size="sm">
          Saltar
        </Button>
        <Button size="sm">Entendido</Button>
      </>
    ),
  },
}

export const Top: Story = {
  args: { defaultOpen: true, placement: 'top' },
  decorators: [
    (Story) => (
      <div style={{ paddingTop: 200 }}>
        <Story />
      </div>
    ),
  ],
}

export const OpenAndClose: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    const trigger = canvas.getByRole('button', { name: '¿Cómo se usa?' })
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
    await userEvent.click(trigger)
    const dialog = canvas.getByRole('dialog', { name: 'Rutina diaria' })
    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await expect(trigger).toHaveAttribute('aria-controls', dialog.id)
    await expect(dialog).toHaveFocus()
    await userEvent.keyboard('{Escape}')
    await expect(canvas.queryByRole('dialog')).not.toBeInTheDocument()
    await expect(trigger).toHaveFocus()
    await userEvent.click(trigger)
    await userEvent.click(canvas.getByRole('button', { name: 'Cerrar' }))
    await expect(canvas.queryByRole('dialog')).not.toBeInTheDocument()
    await expect(trigger).toHaveFocus()
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(false)
  },
}

export const ClickOutside: Story = {
  args: { defaultOpen: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('dialog')).toBeInTheDocument()
    await userEvent.click(canvasElement)
    await expect(canvas.queryByRole('dialog')).not.toBeInTheDocument()
  },
}
