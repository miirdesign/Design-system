import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'
import { Button } from '../Button'
import { Modal, type ModalProps } from './Modal'

type DemoProps = Omit<ModalProps, 'open' | 'onClose' | 'actions'> & { initiallyOpen?: boolean; onConfirm?: () => void }

function ModalDemo({ initiallyOpen = false, onConfirm, ...props }: DemoProps) {
  const [open, setOpen] = useState(initiallyOpen)
  return (
    <>
      <Button variant="danger" onClick={() => setOpen(true)}>Eliminar</Button>
      <Modal
        {...props}
        open={open}
        onClose={() => setOpen(false)}
        actions={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>Cancelar</Button>
            <Button
              variant="danger"
              onClick={() => {
                onConfirm?.()
                setOpen(false)
              }}
            >
              Eliminar
            </Button>
          </>
        }
      />
    </>
  )
}

const meta = {
  title: 'Components/Modal',
  component: ModalDemo,
  // Docs: Modal.mdx (español) y Modal.en.mdx (inglés); autodocs duplicaría la página.
  args: {
    title: '¿Eliminar el elemento?',
    children: 'Esta acción no se puede deshacer. Se eliminarán también los datos asociados.',
    closeLabel: 'Cerrar',
    closeOnBackdrop: false,
    onConfirm: fn(),
  },
  argTypes: {
    title: { control: 'text' },
    children: { control: 'text' },
    closeOnBackdrop: { control: 'boolean' },
    showClose: { control: 'boolean' },
    closeLabel: { control: 'text' },
  },
} satisfies Meta<typeof ModalDemo>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { args: { initiallyOpen: true } }

export const OpenAndConfirm: Story = {
  play: async ({ canvasElement, args }) => {
    const c = within(canvasElement)
    const trigger = c.getByRole('button', { name: 'Eliminar' })
    await userEvent.click(trigger)
    const dialog = await c.findByRole('dialog', { name: '¿Eliminar el elemento?' })
    await expect(dialog).toHaveAccessibleDescription(/no se puede deshacer/)
    await waitFor(() => expect(dialog.contains(document.activeElement)).toBe(true))
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(dialog).not.toHaveAttribute('open'))
    await waitFor(() => expect(trigger).toHaveFocus())
    await userEvent.click(trigger)
    await userEvent.click(within(dialog).getByRole('button', { name: 'Eliminar' }))
    await expect(args.onConfirm).toHaveBeenCalledOnce()
    await waitFor(() => expect(dialog).not.toHaveAttribute('open'))
  },
}
