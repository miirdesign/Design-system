import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import { expectTouchTarget } from '../../test-utils/hit-area'
import { Breadcrumb } from './Breadcrumb'

const meta = {
  title: 'Components/Breadcrumb',
  component: Breadcrumb,
  // Docs: Breadcrumb.mdx (español) y Breadcrumb.en.mdx (inglés); autodocs duplicaría la página.
  args: {
    'aria-label': 'Ruta',
    expandLabel: 'Mostrar ruta completa',
    items: [
      { label: 'Inicio', href: '#inicio' },
      { label: 'Sección', href: '#seccion' },
      { label: 'Subsección', href: '#subseccion' },
      { label: 'Página actual' },
    ],
  },
  argTypes: { maxItems: { control: 'number' }, items: { control: 'object' } },
  // Room around it so the 48px hit area of the first link stays inside the viewport.
  decorators: [(Story) => <div style={{ padding: 16 }}><Story /></div>],
} satisfies Meta<typeof Breadcrumb>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    const nav = c.getByRole('navigation', { name: 'Ruta' })
    await expect(within(nav).getAllByRole('listitem')).toHaveLength(4)
    expectTouchTarget(c.getByRole('link', { name: 'Inicio' }))
    await expect(c.getByText('Página actual')).toHaveAttribute('aria-current', 'page')
  },
}

export const Collapsed: Story = {
  args: {
    items: [
      { label: 'Inicio', href: '#1' },
      { label: 'Nivel 2', href: '#2' },
      { label: 'Nivel 3', href: '#3' },
      { label: 'Nivel 4', href: '#4' },
      { label: 'Nivel 5', href: '#5' },
      { label: 'Página actual' },
    ],
  },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    await expect(c.getAllByRole('listitem')).toHaveLength(3)
    const more = c.getByRole('button', { name: 'Mostrar ruta completa' })
    expectTouchTarget(more)
    await userEvent.click(more)
    await expect(c.getAllByRole('listitem')).toHaveLength(6)
    await expect(c.getByRole('link', { name: 'Nivel 3' })).toBeInTheDocument()
  },
}
