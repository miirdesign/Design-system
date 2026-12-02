import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import { Button } from '../Button'
import { Checkbox } from '../Checkbox'
import { Drawer, type DrawerProps } from './Drawer'

type DemoProps = Omit<DrawerProps, 'open' | 'onClose'> & { initiallyOpen?: boolean }

function DrawerDemo({ initiallyOpen = false, actions, ...props }: DemoProps) {
  const [open, setOpen] = useState(initiallyOpen)
  return (
    <>
      <Button onClick={() => setOpen(true)}>Filtros</Button>
      <Drawer
        {...props}
        open={open}
        onClose={() => setOpen(false)}
        actions={
          actions ?? (
            <>
              <Button variant="secondary" onClick={() => setOpen(false)}>
                Borrar todo
              </Button>
              <Button onClick={() => setOpen(false)}>Ver resultados</Button>
            </>
          )
        }
      />
    </>
  )
}

const content = (
  <div style={{ display: 'grid', gap: 'var(--space-3)' }}>
    <p style={{ margin: 0 }}>Elige el tipo de piel para filtrar los productos.</p>
    <Checkbox label="Piel seca" />
    <Checkbox label="Piel grasa" />
    <Checkbox label="Piel mixta" />
    <Checkbox label="Piel sensible" />
  </div>
)

const meta = {
  title: 'Components/Drawer',
  component: DrawerDemo,
  // Docs: Drawer.mdx (español) y Drawer.en.mdx (inglés); autodocs duplicaría la página.
  args: { title: 'Filtros', children: content, closeLabel: 'Cerrar', side: 'right' },
  argTypes: {
    title: { control: 'text', description: 'Heading; names the dialog.' },
    children: { control: false, description: 'Content; the body scrolls when it does not fit.' },
    actions: { control: false, description: 'Footer buttons.' },
    side: { control: 'inline-radio', options: ['right', 'left'], description: 'Edge it slides in from.' },
    closeOnBackdrop: { control: 'boolean', description: 'Close on a click on the backdrop.' },
    closeLabel: { control: 'text', description: 'Accessible name of the close button (localise it).' },
  },
} satisfies Meta<typeof DrawerDemo>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { args: { initiallyOpen: true } }

export const Left: Story = { args: { initiallyOpen: true, side: 'left' } }

export const WithoutActions: Story = { args: { initiallyOpen: true, actions: null } }

export const OpenAndClose: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const trigger = canvas.getByRole('button', { name: 'Filtros' })
    await userEvent.click(trigger)
    const dialog = await canvas.findByRole('dialog', { name: 'Filtros' })
    await expect(dialog).toHaveAttribute('open')
    await waitFor(() => expect(dialog.contains(document.activeElement)).toBe(true))
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(dialog).not.toHaveAttribute('open'))
    await waitFor(() => expect(trigger).toHaveFocus())
    await userEvent.click(trigger)
    await userEvent.click(within(dialog).getByRole('button', { name: 'Cerrar' }))
    await waitFor(() => expect(dialog).not.toHaveAttribute('open'))
  },
}
