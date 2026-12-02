import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { TextLink } from '../TextLink'
import { Banner } from './Banner'

const meta = {
  title: 'Components/Banner',
  component: Banner,
  // Docs: Banner.mdx (español) y Banner.en.mdx (inglés); autodocs duplicaría la página.
  parameters: { layout: 'fullscreen' },
  args: {
    status: 'info',
    children: 'Mantenimiento programado el domingo de 02:00 a 04:00.',
    action: (
      <TextLink size="S" href="#">
        Más información
      </TextLink>
    ),
  },
  argTypes: {
    status: {
      control: 'select',
      options: ['info', 'warning', 'danger', 'brand'],
      description: 'Status. danger/warning use role="alert", info/brand role="status".',
    },
    children: { control: 'text', description: 'One-line message.' },
    action: { control: false, description: 'Optional link after the message, usually a TextLink size S.' },
  },
} satisfies Meta<typeof Banner>

export default meta
type Story = StoryObj<typeof meta>

export const Info: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('status')).toHaveTextContent('Mantenimiento programado')
    await expect(canvas.getByRole('link', { name: 'Más información' })).toBeInTheDocument()
  },
}

export const Warning: Story = {
  args: { status: 'warning', children: 'Tu método de pago caduca este mes.', action: <TextLink size="S" href="#">Actualizar</TextLink> },
}

export const Danger: Story = {
  args: { status: 'danger', children: 'Tu cuenta está suspendida por un pago pendiente.', action: <TextLink size="S" href="#">Pagar ahora</TextLink> },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('alert')).toBeInTheDocument()
  },
}

export const Brand: Story = {
  args: { status: 'brand', children: 'Nueva rutina de noche disponible.', action: <TextLink size="S" href="#">Probarla</TextLink> },
}

export const WithoutAction: Story = { args: { action: undefined } }

export const LongText: Story = {
  args: {
    status: 'warning',
    children:
      'Estamos actualizando el servicio y durante las próximas horas algunas funciones, como guardar rutinas o sincronizar el progreso, pueden ir más lentas de lo normal.',
  },
}
