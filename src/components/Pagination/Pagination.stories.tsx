import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import { expectTouchTarget } from '../../test-utils/hit-area'
import { Pagination } from './Pagination'
import { paginationRange } from './paginationRange'

function Demo({ total, start = 1 }: { total: number; start?: number }) {
  const [page, setPage] = useState(start)
  return (
    <Pagination
      page={page}
      totalPages={total}
      onPageChange={setPage}
      aria-label="Paginación"
      previousLabel="Página anterior"
      nextLabel="Página siguiente"
      pageLabel={(n) => `Página ${n}`}
    />
  )
}

const meta = {
  title: 'Components/Pagination',
  component: Pagination,
  // Docs: Pagination.mdx (español) y Pagination.en.mdx (inglés); autodocs duplicaría la página.
  args: { page: 1, totalPages: 10, onPageChange: () => {} },
  decorators: [(Story) => <div style={{ padding: 16 }}><Story /></div>],
} satisfies Meta<typeof Pagination>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => <Demo total={10} />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    await expect(c.getByRole('navigation', { name: 'Paginación' })).toBeInTheDocument()
    await expect(c.getByRole('button', { name: 'Página anterior' })).toBeDisabled()
    await expect(c.getByRole('button', { name: 'Página 1' })).toHaveAttribute('aria-current', 'page')
    const two = c.getByRole('button', { name: 'Página 2' })
    expectTouchTarget(two)
    await userEvent.click(c.getByRole('button', { name: 'Página siguiente' }))
    await expect(two).toHaveAttribute('aria-current', 'page')
    await userEvent.click(c.getByRole('button', { name: 'Página 10' }))
    await expect(c.getByRole('button', { name: 'Página siguiente' })).toBeDisabled()
    await expect(c.getByRole('button', { name: 'Página 8' })).toBeInTheDocument()
  },
}

export const Middle: Story = { render: () => <Demo total={10} start={5} /> }

export const FewPages: Story = { render: () => <Demo total={4} start={2} /> }

export const Range: Story = {
  render: () => <Demo total={10} />,
  play: async () => {
    await expect(paginationRange(1, 10)).toEqual([1, 2, 3, null, 10])
    await expect(paginationRange(5, 10)).toEqual([1, null, 5, null, 10])
    await expect(paginationRange(9, 10)).toEqual([1, null, 8, 9, 10])
    await expect(paginationRange(2, 4)).toEqual([1, 2, 3, 4])
  },
}

export const FitsIn328: Story = {
  render: () => (
    <div style={{ width: 328 }}>
      <Demo total={10} start={5} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const list = canvasElement.querySelector('ul')!
    await expect(list.getBoundingClientRect().height).toBeLessThan(60)
  },
}
