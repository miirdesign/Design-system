import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'
import { EditIcon, LockIcon, MailIcon, ShareIcon } from '../../icons'
import { Button } from '../Button'
import { BottomSheet, BottomSheetAction, type BottomSheetProps } from './BottomSheet'

type DemoProps = Omit<BottomSheetProps, 'open' | 'onClose'> & { initiallyOpen?: boolean; onAction?: (name: string) => void }

function BottomSheetDemo({ initiallyOpen = false, onAction, children, ...props }: DemoProps) {
  const [open, setOpen] = useState(initiallyOpen)
  const act = (name: string) => () => {
    onAction?.(name)
    setOpen(false)
  }
  return (
    <>
      <Button onClick={() => setOpen(true)}>Opciones</Button>
      <BottomSheet {...props} open={open} onClose={() => setOpen(false)}>
        {children ?? (
          <>
            <BottomSheetAction icon={<ShareIcon />} onClick={act('share')}>Compartir</BottomSheetAction>
            <BottomSheetAction icon={<EditIcon />} onClick={act('edit')}>Editar</BottomSheetAction>
            <BottomSheetAction icon={<MailIcon />} onClick={act('send')}>Enviar por correo</BottomSheetAction>
            <BottomSheetAction icon={<LockIcon />} disabled>Restringir acceso</BottomSheetAction>
          </>
        )}
      </BottomSheet>
    </>
  )
}

const meta = {
  title: 'Components/BottomSheet',
  component: BottomSheetDemo,
  // Docs: BottomSheet.mdx (español) y BottomSheet.en.mdx (inglés); autodocs duplicaría la página.
  args: { title: 'Opciones', cancelLabel: 'Cancelar', closeLabel: 'Cerrar', onAction: fn() },
  argTypes: {
    title: { control: 'text', description: 'Heading; names the dialog.' },
    cancelLabel: { control: 'text', description: 'Text of the cancel button; empty hides it.' },
    closeOnBackdrop: { control: 'boolean', description: 'Close on a click on the backdrop.' },
    closeLabel: { control: 'text', description: 'Accessible name of the close button (localise it).' },
    children: { control: false },
  },
} satisfies Meta<typeof BottomSheetDemo>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { initiallyOpen: true },
  // The disabled row keeps the disabled colour on purpose (WCAG 1.4.3 exempts inactive controls).
  parameters: { a11y: { config: { rules: [{ id: 'color-contrast', enabled: false }] } } },
}

export const OpenAndClose: Story = {
  play: async ({ canvasElement, args }) => {
    const c = within(canvasElement)
    const trigger = c.getByRole('button', { name: 'Opciones' })
    await userEvent.click(trigger)
    const dialog = await c.findByRole('dialog', { name: 'Opciones' })
    await waitFor(() => expect(dialog.contains(document.activeElement)).toBe(true))
    const share = within(dialog).getByRole('button', { name: 'Compartir' })
    await expect(share.getBoundingClientRect().height).toBeGreaterThanOrEqual(48)
    await expect(within(dialog).getByRole('button', { name: 'Restringir acceso' })).toBeDisabled()
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(dialog).not.toHaveAttribute('open'))
    await waitFor(() => expect(trigger).toHaveFocus())
    await userEvent.click(trigger)
    await userEvent.click(within(dialog).getByRole('button', { name: 'Cancelar' }))
    await waitFor(() => expect(dialog).not.toHaveAttribute('open'))
    await userEvent.click(trigger)
    await userEvent.click(within(dialog).getByRole('button', { name: 'Compartir' }))
    await expect(args.onAction).toHaveBeenCalledWith('share')
    await waitFor(() => expect(dialog).not.toHaveAttribute('open'))
  },
}

export const WithContent: Story = {
  args: {
    initiallyOpen: true,
    title: 'Información',
    cancelLabel: undefined,
    children: <p style={{ margin: 0 }}>Texto breve con información adicional sobre el elemento seleccionado.</p>,
  },
}
