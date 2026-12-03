import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { Divider } from './Divider'

const meta = {
  title: 'Components/Divider',
  component: Divider,
  // Docs: Divider.mdx (español) y Divider.en.mdx (inglés); autodocs duplicaría la página.
  argTypes: {
    orientation: { control: 'inline-radio', options: ['horizontal', 'vertical'] },
    label: { control: 'text' },
    decorative: { control: 'boolean' },
  },
  decorators: [(Story) => <div style={{ maxWidth: 328 }}><Story /></div>],
} satisfies Meta<typeof Divider>

export default meta
type Story = StoryObj<typeof meta>

export const Horizontal: Story = {
  play: async ({ canvasElement }) => {
    const line = within(canvasElement).getByRole('separator')
    await expect(line.getBoundingClientRect().height).toBe(1)
  },
}

export const Vertical: Story = {
  args: { orientation: 'vertical' },
  render: (args) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <span>Opción 1</span>
      <Divider {...args} />
      <span>Opción 2</span>
    </div>
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('separator')).toHaveAttribute('aria-orientation', 'vertical')
  },
}

export const WithLabel: Story = {
  args: { label: 'o' },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('separator', { name: 'o' })).toBeVisible()
  },
}

export const Decorative: Story = {
  args: { decorative: true },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).queryByRole('separator')).not.toBeInTheDocument()
  },
}
