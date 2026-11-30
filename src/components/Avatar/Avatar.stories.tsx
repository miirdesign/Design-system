import type { Meta, StoryObj } from '@storybook/react-vite'
import { Avatar, AvatarGroup } from './Avatar'

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#b596f5"/><circle cx="32" cy="25" r="11" fill="#f3eefd"/><path d="M10 64c2-16 12-22 22-22s20 6 22 22z" fill="#f3eefd"/></svg>`
const photo = `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`

const meta = {
  title: 'Components/Avatar',
  component: Avatar,
  // Docs: <Name>.mdx (español) y <Name>.en.mdx (inglés); autodocs duplicaría la página.
  args: { name: 'Ana Belén', size: 'md' },
  argTypes: {
    src: { control: 'text', description: 'Image URL. Falls back to initials if it fails to load.' },
    alt: { control: 'text', description: 'Alternative text of the image. Use "" only when the name is shown next to the avatar.' },
    name: { control: 'text', description: 'Full name: source of the initials and accessible name (aria-label) of initials avatars.' },
    initials: { control: 'text', description: 'Overrides the initials derived from name.' },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'], description: 'Size (Figma S/M/L): 28, 40, 56.' },
    status: { control: 'select', options: [undefined, 'online', 'away', 'busy', 'offline'], description: 'Presence dot. Decorative unless statusLabel is set.' },
    statusLabel: { control: 'text', description: 'Text announced for the status.' },
  },
} satisfies Meta<typeof Avatar>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const InitialsSmall: Story = { args: { size: 'sm' } }
export const InitialsMedium: Story = { args: { size: 'md' } }
export const InitialsLarge: Story = { args: { size: 'lg' } }
export const ImageSmall: Story = { args: { src: photo, alt: 'Ana Belén', size: 'sm' } }
export const ImageMedium: Story = { args: { src: photo, alt: 'Ana Belén', size: 'md' } }
export const ImageLarge: Story = { args: { src: photo, alt: 'Ana Belén', size: 'lg' } }
export const ImageDecorative: Story = {
  args: { src: photo, alt: '' },
  render: (args) => (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)', color: 'var(--color-text-primary)' }}>
      <Avatar {...args} /> Ana Belén
    </span>
  ),
}
export const ImageFallback: Story = {
  args: { src: 'data:image/png;base64,broken', alt: 'Ana Belén', name: 'Ana Belén' },
}
export const Placeholder: Story = { args: { name: undefined, alt: 'Usuario desconocido' } }
export const WithStatus: Story = {
  args: { status: 'online', statusLabel: 'Conectada', size: 'lg' },
}
export const StatusDecorative: Story = { args: { status: 'busy' } }
export const StatusOnImage: Story = {
  args: { src: photo, alt: 'Ana Belén', status: 'away', statusLabel: 'Ausente' },
}

export const Group: StoryObj<typeof AvatarGroup> = {
  render: () => (
    <AvatarGroup
      aria-label="Miembros del proyecto"
      max={3}
      avatars={[
        { name: 'Ana Belén' },
        { name: 'Carlos Díaz' },
        { name: 'Elena Fuentes' },
        { name: 'Jorge Paz' },
        { name: 'Marta Ruiz' },
        { src: photo, alt: 'Luis Gil' },
      ]}
    />
  ),
}
