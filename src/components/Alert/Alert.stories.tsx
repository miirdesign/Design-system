import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import { TextLink } from '../TextLink'
import { Alert } from './Alert'

const description = 'Descripción breve que explica qué ha pasado y qué hacer.'

const meta = {
  title: 'Components/Alert',
  component: Alert,
  // Docs: <Name>.mdx (español) y <Name>.en.mdx (inglés); autodocs duplicaría la página.
  args: { title: 'Título del aviso', children: description, status: 'info', dismissLabel: 'Cerrar' },
  argTypes: {
    status: {
      control: 'select',
      options: ['info', 'success', 'warning', 'danger'],
      description: 'Status. danger/warning use role="alert", info/success role="status".',
    },
    title: { control: 'text', description: 'Bold heading.' },
    children: { control: 'text', description: 'Description text.' },
    action: { control: false, description: 'Link below the description (Figma: Link), usually a TextLink size S.' },
    dismissible: { control: 'boolean', description: 'Shows the close button.' },
    onDismiss: { action: 'dismissed', description: 'Called when the close button is pressed.' },
    dismissLabel: { control: 'text', description: 'Accessible name of the close button (localise it).' },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 480 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Alert>

export default meta
type Story = StoryObj<typeof meta>

export const Info: Story = { args: { status: 'info', dismissible: true } }
export const Success: Story = { args: { status: 'success', dismissible: true } }
export const Warning: Story = { args: { status: 'warning', dismissible: true } }
export const Danger: Story = { args: { status: 'danger', dismissible: true } }
export const WithLink: Story = {
  args: {
    status: 'warning',
    title: 'Tu suscripción caduca en 3 días',
    children: 'Renuévala para no perder el acceso a tus datos.',
    action: <TextLink size="S" href="#">Renovar suscripción</TextLink>,
    dismissible: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('link', { name: 'Renovar suscripción' })).toBeInTheDocument()
  },
}

export const WithoutClose: Story = { args: { status: 'info', dismissible: false } }
export const TitleOnly: Story = { args: { status: 'success', children: undefined } }
export const LongText: Story = {
  args: {
    status: 'warning',
    title: 'Tu suscripción caduca pronto y algunas funciones dejarán de funcionar',
    children: `${description} ${description} ${description}`,
    dismissible: true,
  },
}

export const Dismissible: Story = {
  args: { status: 'danger', dismissible: true, onDismiss: fn() },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('alert')).toBeInTheDocument()
    await userEvent.click(canvas.getByRole('button', { name: 'Cerrar' }))
    await expect(args.onDismiss).toHaveBeenCalledTimes(1)
    await expect(canvas.queryByRole('alert')).not.toBeInTheDocument()
  },
}
