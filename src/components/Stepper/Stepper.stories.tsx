import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { Stepper } from './Stepper'

const meta = {
  title: 'Components/Stepper',
  component: Stepper,
  // Docs: Stepper.mdx (español) y Stepper.en.mdx (inglés); autodocs duplicaría la página.
  args: {
    steps: ['Datos', 'Revisión', 'Confirmación'],
    current: 1,
    'aria-label': 'Progreso',
    counterLabel: (c: number, t: number) => `Paso ${c} de ${t}`,
    nextLabel: (s: string) => `Siguiente: ${s}`,
    completeLabel: 'completado',
  },
  argTypes: {
    device: { control: 'inline-radio', options: ['mobile', 'desktop'] },
    current: { control: { type: 'number', min: 0, max: 2 } },
    steps: { control: 'object' },
  },
  decorators: [(Story) => <div style={{ maxWidth: 560 }}><Story /></div>],
} satisfies Meta<typeof Stepper>

export default meta
type Story = StoryObj<typeof meta>

export const Mobile: Story = {
  decorators: [(Story) => <div style={{ maxWidth: 360 }}><Story /></div>],
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    await expect(c.getByRole('group', { name: 'Progreso' })).toHaveTextContent('Paso 2 de 3')
    await expect(c.getByText('Revisión')).toHaveAttribute('aria-current', 'step')
    await expect(c.getByText('Siguiente: Confirmación')).toBeVisible()
  },
}

export const Desktop: Story = {
  args: { device: 'desktop' },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    const list = c.getByRole('list', { name: 'Progreso' })
    const items = within(list).getAllByRole('listitem')
    await expect(items).toHaveLength(3)
    await expect(items[0]).toHaveTextContent('Datos, completado')
    await expect(items[1]).toHaveAttribute('aria-current', 'step')
  },
}

export const LastStep: Story = { args: { current: 2 } }
