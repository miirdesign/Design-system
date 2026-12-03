import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import { FilterIcon, StarIcon } from '../../icons'
import { expectTouchTarget } from '../../test-utils/hit-area'
import { Chip } from './Chip'

const meta = {
  title: 'Components/Chip',
  component: Chip,
  // Docs: Chip.mdx (español) y Chip.en.mdx (inglés); autodocs duplicaría la página.
  args: { children: 'Etiqueta', type: 'filter', onSelectedChange: fn() },
  argTypes: {
    type: { control: 'select', options: ['filter', 'input', 'assist'], description: 'filter toggles, input can be removed, assist starts an action.' },
    children: { control: 'text', description: 'Visible text.' },
    icon: { control: false, description: 'Leading decorative icon.' },
    selected: { control: 'boolean', description: 'Filter: selected (controlled).' },
    disabled: { control: 'boolean', description: 'Disables the chip.' },
    removeLabel: { control: 'text', description: 'Input: name of the remove button (localise it).' },
  },
  decorators: [(Story) => <div style={{ padding: 8 }}><Story /></div>],
} satisfies Meta<typeof Chip>

export default meta
type Story = StoryObj<typeof meta>

export const Filter: Story = {
  play: async ({ canvasElement, args }) => {
    const chip = within(canvasElement).getByRole('button', { name: 'Etiqueta' })
    await expect(chip).toHaveAttribute('aria-pressed', 'false')
    expectTouchTarget(chip)
    await userEvent.click(chip)
    await expect(chip).toHaveAttribute('aria-pressed', 'true')
    await expect(args.onSelectedChange).toHaveBeenCalledWith(true)
  },
}

export const FilterSelected: Story = { args: { defaultSelected: true } }

export const WithIcon: Story = { args: { icon: <FilterIcon />, children: 'Filtros' } }

export const Assist: Story = {
  args: { type: 'assist', icon: <StarIcon />, children: 'Añadir a favoritos', onClick: fn() },
  play: async ({ canvasElement, args }) => {
    const chip = within(canvasElement).getByRole('button', { name: 'Añadir a favoritos' })
    await expect(chip).not.toHaveAttribute('aria-pressed')
    await userEvent.click(chip)
    await expect(args.onClick).toHaveBeenCalled()
  },
}

export const Input: Story = {
  args: { type: 'input', children: 'Opción 1', removeLabel: 'Quitar', onRemove: fn() },
  play: async ({ canvasElement, args }) => {
    const remove = within(canvasElement).getByRole('button', { name: 'Quitar Opción 1' })
    // The 48px area is anchored to the chip's right edge (it grows inwards), not centred on the icon.
    const chip = remove.parentElement as HTMLElement
    const { right } = chip.getBoundingClientRect()
    const { top, height } = remove.getBoundingClientRect()
    const cy = top + height / 2
    for (const [x, y] of [[right - 47, cy - 23], [right - 1, cy - 23], [right - 47, cy + 23], [right - 1, cy + 23]]) {
      const hit = document.elementFromPoint(x, y)
      await expect(hit === remove || remove.contains(hit), `point ${x},${y} is outside the remove target`).toBe(true)
    }
    await userEvent.click(remove)
    await expect(args.onRemove).toHaveBeenCalledTimes(1)
  },
}

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('button')).toBeDisabled()
  },
}

function FilterGroup() {
  const options = ['Todo', 'Documentos', 'Imágenes', 'Vídeos']
  const [active, setActive] = useState<string[]>(['Todo'])
  return (
    <div role="group" aria-label="Filtrar por tipo" style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      {options.map((o) => (
        <Chip
          key={o}
          selected={active.includes(o)}
          onSelectedChange={(on) => setActive((prev) => (on ? [...prev, o] : prev.filter((x) => x !== o)))}
        >
          {o}
        </Chip>
      ))}
    </div>
  )
}

export const Group: Story = {
  render: () => <FilterGroup />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    await userEvent.click(c.getByRole('button', { name: 'Imágenes' }))
    await expect(c.getByRole('button', { name: 'Imágenes' })).toHaveAttribute('aria-pressed', 'true')
    await expect(c.getByRole('button', { name: 'Todo' })).toHaveAttribute('aria-pressed', 'true')
  },
}

function InputChips() {
  const [items, setItems] = useState(['Opción 1', 'Opción 2', 'Opción 3'])
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      {items.map((i) => (
        <Chip key={i} type="input" removeLabel="Quitar" onRemove={() => setItems((p) => p.filter((x) => x !== i))}>
          {i}
        </Chip>
      ))}
    </div>
  )
}

export const RemoveInputs: Story = {
  render: () => <InputChips />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    await userEvent.click(c.getByRole('button', { name: 'Quitar Opción 2' }))
    await expect(c.queryByText('Opción 2')).not.toBeInTheDocument()
  },
}
