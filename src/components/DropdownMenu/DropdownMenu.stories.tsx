import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'
import { EditIcon, MoreVerticalIcon, ShareIcon, TrashIcon, UserIcon } from '../../icons'
import { Button } from '../Button'
import { IconButton } from '../IconButton'
import { DropdownMenu, MenuItem } from './DropdownMenu'

const onSelect = fn()

const meta = {
  title: 'Components/DropdownMenu',
  component: DropdownMenu,
  // Docs: DropdownMenu.mdx (español) y DropdownMenu.en.mdx (inglés); autodocs duplicaría la página.
  args: {
    trigger: <Button variant="secondary">Acciones</Button>,
    children: (
      <>
        <MenuItem icon={<EditIcon />} onSelect={() => onSelect('edit')}>Editar</MenuItem>
        <MenuItem icon={<ShareIcon />} onSelect={() => onSelect('share')}>Compartir</MenuItem>
        <MenuItem icon={<UserIcon />} disabled>Cambiar propietario</MenuItem>
        <MenuItem icon={<TrashIcon />} onSelect={() => onSelect('delete')}>Eliminar</MenuItem>
      </>
    ),
  },
  argTypes: {
    placement: { control: 'inline-radio', options: ['bottom', 'top'] },
    align: { control: 'inline-radio', options: ['start', 'end'] },
    trigger: { control: false },
    children: { control: false },
  },
  decorators: [(Story) => <div style={{ minHeight: 280, padding: 16 }}><Story /></div>],
} satisfies Meta<typeof DropdownMenu>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    const trigger = c.getByRole('button', { name: 'Acciones' })
    await expect(trigger).toHaveAttribute('aria-haspopup', 'menu')
    await userEvent.click(trigger)
    const menu = c.getByRole('menu', { name: 'Acciones' })
    const items = within(menu).getAllByRole('menuitem')
    await waitFor(() => expect(items[0]).toHaveFocus())
    await expect(items[0].getBoundingClientRect().height).toBeGreaterThanOrEqual(48)
    await userEvent.keyboard('{ArrowDown}{ArrowDown}')
    // The disabled item is skipped.
    await expect(within(menu).getByRole('menuitem', { name: 'Eliminar' })).toHaveFocus()
    await userEvent.keyboard('{ArrowDown}')
    await expect(items[0]).toHaveFocus()
    await userEvent.keyboard('c')
    await expect(within(menu).getByRole('menuitem', { name: 'Compartir' })).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(onSelect).toHaveBeenCalledWith('share')
    await expect(c.queryByRole('menu')).not.toBeInTheDocument()
    await expect(trigger).toHaveFocus()
    await userEvent.keyboard('{ArrowDown}')
    await waitFor(() => expect(c.getAllByRole('menuitem')[0]).toHaveFocus())
    await userEvent.keyboard('{Escape}')
    await expect(c.queryByRole('menu')).not.toBeInTheDocument()
    await expect(trigger).toHaveFocus()
  },
}

function SortMenu() {
  const [sort, setSort] = useState('recent')
  const options = [
    { value: 'recent', label: 'Más recientes' },
    { value: 'name', label: 'Nombre' },
    { value: 'size', label: 'Tamaño' },
  ]
  return (
    <DropdownMenu align="end" trigger={<IconButton variant="ghost" aria-label="Ordenar" icon={<MoreVerticalIcon />} />}>
      {options.map((o) => (
        <MenuItem key={o.value} selected={sort === o.value} onSelect={() => setSort(o.value)}>
          {o.label}
        </MenuItem>
      ))}
    </DropdownMenu>
  )
}

export const Selectable: Story = {
  render: () => (
    <div style={{ display: 'flex', justifyContent: 'flex-end', maxWidth: 328 }}>
      <SortMenu />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    await userEvent.click(c.getByRole('button', { name: 'Ordenar' }))
    await expect(c.getByRole('menuitemradio', { name: 'Más recientes' })).toHaveAttribute('aria-checked', 'true')
    await userEvent.click(c.getByRole('menuitemradio', { name: 'Nombre' }))
    await userEvent.click(c.getByRole('button', { name: 'Ordenar' }))
    await expect(c.getByRole('menuitemradio', { name: 'Nombre' })).toHaveAttribute('aria-checked', 'true')
  },
}
