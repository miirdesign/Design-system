import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { Skeleton, SkeletonCard } from './Skeleton'

const meta = {
  title: 'Components/Skeleton',
  component: Skeleton,
  // Docs: Skeleton.mdx (español) y Skeleton.en.mdx (inglés); autodocs duplicaría la página.
  argTypes: {
    shape: { control: 'inline-radio', options: ['text', 'circle', 'rectangle'] },
    width: { control: 'text' },
    height: { control: 'text' },
  },
  decorators: [(Story) => <div style={{ maxWidth: 328 }}><Story /></div>],
} satisfies Meta<typeof Skeleton>

export default meta
type Story = StoryObj<typeof meta>

export const Shapes: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 16 }}>
      <Skeleton />
      <Skeleton shape="circle" />
      <Skeleton shape="rectangle" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const [text, circle, rect] = Array.from(canvasElement.querySelectorAll('[aria-hidden="true"]'))
    await expect(text.getBoundingClientRect().height).toBe(14)
    await expect(circle.getBoundingClientRect().width).toBe(40)
    await expect(rect.getBoundingClientRect().height).toBe(120)
  },
}

export const Card: Story = {
  render: () => <SkeletonCard label="Cargando tarjeta" />,
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('status', { name: 'Cargando tarjeta' })).toBeInTheDocument()
  },
}
