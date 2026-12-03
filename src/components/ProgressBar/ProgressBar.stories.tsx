import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { ProgressBar } from './ProgressBar'

const meta = {
  title: 'Components/ProgressBar',
  component: ProgressBar,
  // Docs: ProgressBar.mdx (español) y ProgressBar.en.mdx (inglés); autodocs duplicaría la página.
  args: { label: 'Subiendo archivo', value: 60 },
  argTypes: {
    label: { control: 'text', description: 'Visible label.' },
    value: { control: { type: 'range', min: 0, max: 100 }, description: 'Current value. Leave it out for indeterminate.' },
    max: { control: 'number', description: 'Maximum value.' },
    status: { control: 'select', options: ['default', 'success', 'danger'], description: 'Status colour.' },
    showValue: { control: 'boolean', description: 'Percentage next to the label.' },
    helperText: { control: 'text', description: 'Text under the bar.' },
  },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}><Story /></div>],
} satisfies Meta<typeof ProgressBar>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const bar = within(canvasElement).getByRole('progressbar', { name: 'Subiendo archivo' })
    await expect(bar).toHaveAttribute('aria-valuenow', '60')
    await expect(bar).toHaveAttribute('aria-valuetext', '60%')
    await expect(within(canvasElement).getByText('60%')).toBeInTheDocument()
  },
}

export const Success: Story = { args: { value: 100, status: 'success', helperText: 'Completado' } }

export const Danger: Story = {
  args: { status: 'danger', helperText: 'No se ha podido subir. Inténtalo de nuevo.' },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('progressbar')).toHaveAccessibleDescription('No se ha podido subir. Inténtalo de nuevo.')
  },
}

export const Indeterminate: Story = {
  args: { value: undefined, label: 'Cargando' },
  play: async ({ canvasElement }) => {
    const bar = within(canvasElement).getByRole('progressbar', { name: 'Cargando' })
    await expect(bar).not.toHaveAttribute('aria-valuenow')
  },
}

export const Steps: Story = { args: { label: 'Archivos', value: 2, max: 5, helperText: '2 de 5 archivos' } }
