import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'
import { expectTouchTarget } from '../../test-utils/hit-area'
import { Button } from '../Button'
import { Toast, ToastRegion } from './Toast'

const meta = {
  title: 'Components/Toast',
  component: Toast,
  // Docs: Toast.mdx (español) y Toast.en.mdx (inglés); autodocs duplicaría la página.
  args: { children: 'Archivo eliminado.', closeLabel: 'Cerrar', onClose: fn() },
  argTypes: {
    status: { control: 'inline-radio', options: ['default', 'success', 'danger'] },
    actionLabel: { control: 'text' },
    duration: { control: 'number' },
  },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}><Story /></div>],
} satisfies Meta<typeof Toast>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement, args }) => {
    const c = within(canvasElement)
    await expect(c.getByRole('status')).toHaveTextContent('Archivo eliminado.')
    const close = c.getByRole('button', { name: 'Cerrar' })
    expectTouchTarget(close)
    await userEvent.click(close)
    await expect(args.onClose).toHaveBeenCalledOnce()
  },
}

export const WithAction: Story = {
  args: { actionLabel: 'Deshacer', onAction: fn() },
  play: async ({ canvasElement, args }) => {
    const action = within(canvasElement).getByRole('button', { name: 'Deshacer' })
    expectTouchTarget(action)
    await userEvent.click(action)
    await expect(args.onAction).toHaveBeenCalledOnce()
  },
}

export const Success: Story = { args: { status: 'success', children: 'Cambios guardados.' } }

export const Danger: Story = {
  args: { status: 'danger', children: 'No se ha podido enviar.', actionLabel: 'Reintentar', onAction: fn() },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('alert')).toHaveTextContent('No se ha podido enviar.')
  },
}

export const LongMessage: Story = {
  args: { children: 'El documento se ha movido a la carpeta compartida y ahora lo pueden ver todas las personas del equipo.', actionLabel: 'Ver', onAction: fn() },
}

export const AutoHide: Story = {
  args: { duration: 300 },
  play: async ({ canvasElement, args }) => {
    const toast = within(canvasElement).getByRole('status')
    // Paused while hovered: WCAG 2.2.2.
    await userEvent.hover(toast)
    await new Promise((r) => setTimeout(r, 500))
    await expect(args.onClose).not.toHaveBeenCalled()
    await userEvent.unhover(toast)
    await waitFor(() => expect(args.onClose).toHaveBeenCalledOnce())
  },
}

function RegionDemo() {
  const [toasts, setToasts] = useState<number[]>([])
  return (
    <>
      <Button onClick={() => setToasts((t) => [...t, Date.now()])}>Mostrar aviso</Button>
      <ToastRegion aria-label="Notificaciones">
        {toasts.map((id) => (
          <Toast key={id} closeLabel="Cerrar" onClose={() => setToasts((t) => t.filter((x) => x !== id))}>
            Archivo eliminado.
          </Toast>
        ))}
      </ToastRegion>
    </>
  )
}

export const Region: Story = {
  render: () => <RegionDemo />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    const region = c.getByRole('region', { name: 'Notificaciones' })
    await userEvent.click(c.getByRole('button', { name: 'Mostrar aviso' }))
    await expect(within(region).getByRole('status')).toHaveTextContent('Archivo eliminado.')
    await userEvent.click(within(region).getByRole('button', { name: 'Cerrar' }))
    await expect(within(region).queryByRole('status')).not.toBeInTheDocument()
  },
}
