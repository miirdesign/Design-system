import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import { Badge } from '../Badge'
import { Table, type TableColumn, type TableSort } from './Table'

interface Doc {
  id: string
  name: string
  owner: string
  status: 'Activo' | 'Borrador'
  size: number
}

const ROWS: Doc[] = [
  { id: '1', name: 'informe-anual.pdf', owner: 'Usuario 1', status: 'Activo', size: 240 },
  { id: '2', name: 'presupuesto.xlsx', owner: 'Usuario 2', status: 'Borrador', size: 85 },
  { id: '3', name: 'acta-reunion.docx', owner: 'Usuario 3', status: 'Activo', size: 32 },
  { id: '4', name: 'documento.pdf', owner: 'Usuario 1', status: 'Borrador', size: 512 },
]

const COLUMNS: TableColumn<Doc>[] = [
  { key: 'name', header: 'Nombre', sortable: true },
  { key: 'owner', header: 'Propietario' },
  { key: 'status', header: 'Estado', render: (r) => <Badge status={r.status === 'Activo' ? 'success' : 'neutral'}>{r.status}</Badge> },
  { key: 'size', header: 'Tamaño (KB)', sortable: true, align: 'end' },
]

function SortableDemo() {
  const [sort, setSort] = useState<TableSort>({ key: 'name', direction: 'ascending' })
  const rows = [...ROWS].sort((a, b) => {
    const k = sort.key as keyof Doc
    const r = a[k] < b[k] ? -1 : a[k] > b[k] ? 1 : 0
    return sort.direction === 'ascending' ? r : -r
  })
  return <Table caption="Documentos" columns={COLUMNS} rows={rows} getRowId={(r) => r.id} sort={sort} onSortChange={setSort} selectedRowIds={['3']} />
}

const meta = {
  title: 'Components/Table',
  component: SortableDemo,
  // Docs: Table.mdx (español) y Table.en.mdx (inglés); autodocs duplicaría la página.
} satisfies Meta<typeof SortableDemo>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    const table = c.getByRole('table', { name: 'Documentos' })
    await expect(within(table).getAllByRole('row')).toHaveLength(5)
    const nameHeader = c.getByRole('columnheader', { name: /Nombre/ })
    await expect(nameHeader).toHaveAttribute('aria-sort', 'ascending')
    await expect(within(table).getAllByRole('row')[1]).toHaveTextContent('acta-reunion.docx')
    await userEvent.click(within(nameHeader).getByRole('button'))
    await expect(nameHeader).toHaveAttribute('aria-sort', 'descending')
    await expect(within(table).getAllByRole('row')[1]).toHaveTextContent('presupuesto.xlsx')
    await userEvent.click(within(c.getByRole('columnheader', { name: /Tamaño/ })).getByRole('button'))
    await expect(nameHeader).toHaveAttribute('aria-sort', 'none')
  },
}

export const Narrow: Story = {
  decorators: [(Story) => <div style={{ width: 328 }}><Story /></div>],
  play: async ({ canvasElement }) => {
    const region = within(canvasElement).getByRole('region', { name: 'Documentos' })
    // Wide tables scroll sideways inside their region instead of overflowing the page.
    await expect(region.scrollWidth).toBeGreaterThan(region.clientWidth)
    await expect(region.getBoundingClientRect().width).toBeLessThanOrEqual(328)
    region.focus()
    await expect(region).toHaveFocus()
  },
}
