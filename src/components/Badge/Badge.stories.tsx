import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { Badge } from './Badge'

const meta = {
  title: 'Components/Badge',
  component: Badge,
  // Docs: <Name>.mdx (español) y <Name>.en.mdx (inglés); autodocs duplicaría la página.
  args: { children: 'Etiqueta' },
  argTypes: {
    status: {
      control: 'select',
      options: ['neutral', 'brand', 'success', 'warning', 'danger', 'info'],
      description: 'Semantic status; sets colors and the default icon.',
    },
    size: {
      control: 'inline-radio',
      options: ['md', 'sm'],
      description: 'md is 24px tall, sm is 20px tall.',
    },
    showIcon: { control: 'boolean', description: 'Show the decorative status icon (aria-hidden).' },
    children: { control: 'text', description: 'Short text label. The text carries the meaning.' },
    className: { control: 'text', description: 'Extra class name on the root span.' },
  },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const badge = within(canvasElement).getByText('Etiqueta')
    await expect(badge.tagName).toBe('SPAN')
    await expect(badge.querySelector('svg')?.getAttribute('aria-hidden')).toBe('true')
  },
}
export const Neutral: Story = { args: { status: 'neutral', children: 'Neutra' } }
export const Brand: Story = { args: { status: 'brand', children: 'Marca' } }
export const Success: Story = { args: { status: 'success', children: 'Activa' } }
export const Warning: Story = { args: { status: 'warning', children: 'Pendiente' } }
export const Danger: Story = { args: { status: 'danger', children: 'Error' } }
export const Info: Story = { args: { status: 'info', children: 'Información' } }
export const Small: Story = { args: { size: 'sm', status: 'success', children: 'Pequeña' } }
export const WithoutIcon: Story = { args: { showIcon: false, status: 'info', children: 'Sin icono' } }
export const LongText: Story = {
  args: { status: 'warning', children: 'Pendiente de revisión manual por el equipo' },
}

export const AllStatuses: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: 'var(--space-3)' }}>
      {(['md', 'sm'] as const).map((size) => (
        <div key={size} style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
          {(['neutral', 'brand', 'success', 'warning', 'danger', 'info'] as const).map((status) => (
            <Badge key={status} {...args} size={size} status={status}>
              {status}
            </Badge>
          ))}
        </div>
      ))}
    </div>
  ),
}
