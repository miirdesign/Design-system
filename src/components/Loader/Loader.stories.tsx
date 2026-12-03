import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { Loader } from './Loader'

const meta = {
  title: 'Components/Loader',
  component: Loader,
  // Docs: Loader.mdx (español) y Loader.en.mdx (inglés); autodocs duplicaría la página.
  args: { label: 'Cargando' },
  argTypes: {
    type: { control: 'inline-radio', options: ['spinner', 'dots'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    label: { control: 'text' },
  },
} satisfies Meta<typeof Loader>

export default meta
type Story = StoryObj<typeof meta>

export const Spinner: Story = {
  play: async ({ canvasElement }) => {
    const loader = within(canvasElement).getByRole('status')
    await expect(loader).toHaveTextContent('Cargando')
    await expect(loader.getBoundingClientRect().width).toBe(24)
  },
}

export const Dots: Story = { args: { type: 'dots' } }

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <Loader key={size} {...args} size={size} />
      ))}
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <Loader key={`d${size}`} {...args} type="dots" size={size} />
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const [sm, , lg] = within(canvasElement).getAllByRole('status')
    await expect(sm.getBoundingClientRect().width).toBe(16)
    await expect(lg.getBoundingClientRect().width).toBe(40)
  },
}

export const Silent: Story = {
  args: { label: null },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).queryByRole('status')).not.toBeInTheDocument()
  },
}
