import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import { expectTouchTarget } from '../../test-utils/hit-area'
import { Search } from './Search'

const meta = {
  title: 'Components/Search',
  component: Search,
  // Docs: Search.mdx (español) y Search.en.mdx (inglés); autodocs duplicaría la página.
  args: { 'aria-label': 'Buscar productos', placeholder: 'Buscar', clearLabel: 'Borrar búsqueda', onClear: fn(), onChange: fn() },
  argTypes: {
    label: { control: 'text', description: 'Visible label. Without it, pass aria-label.' },
    placeholder: { control: 'text', description: 'Placeholder text.' },
    clearLabel: { control: 'text', description: 'Accessible name of the clear button (localise it).' },
    onClear: { action: 'cleared', description: 'Called after clearing with the button or Escape.' },
    landmark: { control: 'boolean', description: 'Wraps the field in role="search".' },
    disabled: { control: 'boolean', description: 'Disables the field.' },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 320 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Search>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Filled: Story = { args: { defaultValue: 'Sérum hidratante' } }

export const WithLabel: Story = { args: { label: 'Buscar productos', 'aria-label': undefined } }

export const Disabled: Story = { args: { disabled: true, defaultValue: 'Sérum hidratante' } }

export const ClearButton: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('search')).toBeInTheDocument()
    const input = canvas.getByRole('searchbox', { name: 'Buscar productos' })
    await expect(canvas.queryByRole('button', { name: 'Borrar búsqueda' })).not.toBeInTheDocument()
    await userEvent.type(input, 'crema')
    const clear = canvas.getByRole('button', { name: 'Borrar búsqueda' })
    expectTouchTarget(clear)
    await userEvent.click(clear)
    await expect(input).toHaveValue('')
    await expect(input).toHaveFocus()
    await expect(args.onClear).toHaveBeenCalledTimes(1)
    await expect(canvas.queryByRole('button', { name: 'Borrar búsqueda' })).not.toBeInTheDocument()
  },
}

export const EscapeClears: Story = {
  args: { defaultValue: 'tónico' },
  play: async ({ canvasElement, args }) => {
    const input = within(canvasElement).getByRole('searchbox')
    await userEvent.click(input)
    await userEvent.keyboard('{Escape}')
    await expect(input).toHaveValue('')
    await expect(args.onClear).toHaveBeenCalled()
  },
}

function ControlledSearch() {
  const [query, setQuery] = useState('protector solar')
  return (
    <>
      <Search aria-label="Buscar productos" clearLabel="Borrar búsqueda" value={query} onChange={(e) => setQuery(e.target.value)} />
      <p data-testid="query">Buscando: {query || '—'}</p>
    </>
  )
}

export const Controlled: Story = {
  render: () => <ControlledSearch />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'Borrar búsqueda' }))
    await expect(canvas.getByRole('searchbox')).toHaveValue('')
    await expect(canvas.getByTestId('query')).toHaveTextContent('Buscando: —')
  },
}
