import type { Decorator, Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import { expectTouchTarget } from '../../test-utils/hit-area'
import { TextLink } from './TextLink'

const Chevron = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M6 3l5 5-5 5" />
  </svg>
)

// The expanded hit area extends past the control, so give it room inside the viewport.
const withRoom: Decorator = (Story) => (
  <div style={{ padding: 'var(--space-4)' }}>
    <Story />
  </div>
)

const meta = {
  title: 'Components/TextLink',
  component: TextLink,
  // Docs: <Name>.mdx (español) y <Name>.en.mdx (inglés); autodocs duplicaría la página.
  args: { children: 'Enlace de texto', href: '#' },
  argTypes: {
    size: { description: 'Size of text and icons.', control: 'inline-radio', options: ['S', 'M', 'L'] },
    disabled: { description: 'Disabled link: no href, not focusable, aria-disabled.', control: 'boolean' },
    inline: {
      description: 'Link inside running text: disables the 48px touch target (WCAG exempts inline links). Default false.',
      control: 'boolean',
    },
    visited: { description: 'Forces the visited appearance.', control: 'boolean' },
    leftIcon: { description: 'Decorative icon before the label.', control: false },
    rightIcon: { description: 'Decorative icon after the label.', control: false },
    externalLabel: { description: 'Screen reader text added for target="_blank" links.', control: 'text' },
    href: { description: 'Link destination.', control: 'text' },
    target: { description: 'Browsing context. "_blank" adds rel="noopener noreferrer".', control: 'text' },
    children: { description: 'Link text. Must make sense out of context.', control: 'text' },
  },
} satisfies Meta<typeof TextLink>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  decorators: [withRoom],
  play: async ({ canvasElement }) => expectTouchTarget(within(canvasElement).getByRole('link')),
}
export const SizeS: Story = { args: { size: 'S' } }
export const SizeM: Story = { args: { size: 'M' } }
export const SizeL: Story = { args: { size: 'L' } }
export const Visited: Story = { args: { visited: true } }
export const Disabled: Story = { args: { disabled: true } }
export const WithRightIcon: Story = { args: { rightIcon: <Chevron /> } }
export const WithLeftIcon: Story = { args: { leftIcon: <Chevron /> } }
export const WithBothIcons: Story = { args: { leftIcon: <Chevron />, rightIcon: <Chevron /> } }
export const VisitedWithIcon: Story = { args: { visited: true, rightIcon: <Chevron /> } }
export const DisabledWithIcon: Story = { args: { disabled: true, rightIcon: <Chevron /> } }
export const External: Story = { args: { href: 'https://example.com', target: '_blank', rightIcon: <Chevron /> } }
export const LongText: Story = {
  args: { children: 'Un texto de enlace bastante más largo que se entiende fuera de contexto' },
}

export const Inline: Story = {
  args: { inline: true, children: 'lee las pautas' },
  render: (args) => (
    <p style={{ maxWidth: '30rem', fontFamily: 'var(--font-family-body)', color: 'var(--color-text-primary)' }}>
      Antes de empezar, <TextLink {...args} /> con atención y después continúa con la configuración.
    </p>
  ),
}

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 'var(--space-2)' }}>
      <TextLink {...args} size="S" rightIcon={<Chevron />} />
      <TextLink {...args} size="M" rightIcon={<Chevron />} />
      <TextLink {...args} size="L" rightIcon={<Chevron />} />
    </div>
  ),
}

export const Focus: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.tab()
    await expect(within(canvasElement).getByRole('link')).toHaveFocus()
  },
}

export const DisabledIsNotFocusable: Story = {
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByRole('link')
    await userEvent.tab()
    await expect(link).not.toHaveFocus()
    await expect(link).toHaveAttribute('aria-disabled', 'true')
  },
}

export const ExternalHasRel: Story = {
  args: { href: 'https://example.com', target: '_blank' },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('link')).toHaveAttribute('rel', 'noopener noreferrer')
  },
}
