import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import { expectTouchTarget } from '../../test-utils/hit-area'
import { Badge } from '../Badge'
import { Button } from '../Button'
import { Card } from './Card'

const imageIcon = (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <circle cx="9" cy="10" r="2" />
    <path d="m21 16-5-5-9 9" />
  </svg>
)

const meta = {
  title: 'Components/Card',
  component: Card,
  // Docs: Card.mdx (español) y Card.en.mdx (inglés); autodocs duplicaría la página.
  args: {
    title: 'Título de la tarjeta',
    description: 'Descripción breve del contenido de la tarjeta, en dos líneas como mucho.',
    media: imageIcon,
    eyebrow: <Badge status="brand">Etiqueta</Badge>,
  },
  argTypes: {
    title: { control: 'text' },
    description: { control: 'text' },
    headingLevel: { control: 'inline-radio', options: [2, 3, 4, 5, 6] },
    media: { control: false },
    eyebrow: { control: false },
    action: { control: false },
  },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}><Story /></div>],
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

const onAction = fn()

export const Default: Story = {
  args: { action: <Button variant="secondary" size="sm" onClick={onAction}>Ver detalle</Button> },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    const card = c.getByRole('article')
    await expect(c.getByRole('heading', { level: 3, name: 'Título de la tarjeta' })).toBeInTheDocument()
    await expect(card.getBoundingClientRect().width).toBeGreaterThanOrEqual(328)
    const button = c.getByRole('button', { name: 'Ver detalle' })
    expectTouchTarget(button)
    await userEvent.click(button)
    await expect(onAction).toHaveBeenCalled()
  },
}

export const WithoutMedia: Story = { args: { media: undefined } }

export const TextOnly: Story = { args: { media: undefined, eyebrow: undefined } }
