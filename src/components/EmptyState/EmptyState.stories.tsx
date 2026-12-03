import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { MailIcon } from '../../icons'
import { Button } from '../Button'
import { EmptyState } from './EmptyState'

const meta = {
  title: 'Components/EmptyState',
  component: EmptyState,
  // Docs: EmptyState.mdx (español) y EmptyState.en.mdx (inglés); autodocs duplicaría la página.
  args: {
    title: 'No hay resultados',
    description: 'Prueba con otras palabras o quita algún filtro.',
    actions: (
      <>
        <Button>Quitar filtros</Button>
        <Button variant="secondary">Crear nuevo</Button>
      </>
    ),
  },
  argTypes: {
    title: { control: 'text' },
    description: { control: 'text' },
    headingLevel: { control: 'inline-radio', options: [2, 3, 4, 5, 6] },
    icon: { control: false },
    actions: { control: false },
  },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}><Story /></div>],
} satisfies Meta<typeof EmptyState>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    await expect(c.getByRole('heading', { level: 2, name: 'No hay resultados' })).toBeInTheDocument()
    await expect(c.getAllByRole('button')).toHaveLength(2)
  },
}

export const CustomIcon: Story = {
  args: { icon: <MailIcon />, title: 'Sin mensajes', description: 'Cuando recibas uno, aparecerá aquí.', actions: undefined },
}
