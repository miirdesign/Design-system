import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import { BellIcon, LockIcon, MailIcon, SettingsIcon, UserIcon } from '../../icons'
import { Toggle } from '../Toggle'
import { List, ListItem } from './ListItem'

const Chevron = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m9 6 6 6-6 6" />
  </svg>
)

const meta = {
  title: 'Components/ListItem',
  component: ListItem,
  // Docs: ListItem.mdx (español) y ListItem.en.mdx (inglés); autodocs duplicaría la página.
  parameters: { layout: 'fullscreen' },
  args: { children: 'Título del elemento', supportingText: 'Texto de apoyo', leading: <UserIcon />, trailing: Chevron, href: '#' },
  argTypes: {
    children: { control: 'text', description: 'Main text.' },
    supportingText: { control: 'text', description: 'Second line.' },
    meta: { control: 'text', description: 'Short value before the trailing element.' },
    leading: { control: false, description: 'Leading icon or avatar.' },
    trailing: { control: false, description: 'Chevron or control.' },
    divider: { control: 'boolean', description: 'Bottom divider.' },
    href: { control: 'text', description: 'Makes the row a link.' },
    disabled: { control: 'boolean', description: 'Disables the link or button.' },
  },
  decorators: [(Story) => <List style={{ maxWidth: 360 }}><Story /></List>],
} satisfies Meta<typeof ListItem>

export default meta
type Story = StoryObj<typeof meta>

export const Link: Story = {
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByRole('link', { name: /Título del elemento/ })
    await expect(link).toHaveAttribute('href', '#')
    await expect(link.getBoundingClientRect().height).toBeGreaterThanOrEqual(48)
  },
}

export const Button: Story = {
  args: { href: undefined, onClick: fn() },
  play: async ({ canvasElement, args }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: /Título del elemento/ }))
    await expect(args.onClick).toHaveBeenCalled()
  },
}

export const OneLine: Story = { args: { supportingText: undefined } }

export const WithMeta: Story = { args: { meta: '3' } }

export const Disabled: Story = {
  args: { disabled: true, href: undefined, onClick: fn() },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('button')).toBeDisabled()
  },
}

export const Settings: Story = {
  render: () => (
    <>
      <ListItem leading={<UserIcon />} trailing={Chevron} href="#">Cuenta</ListItem>
      <ListItem leading={<BellIcon />} supportingText="Sonido y vibración" trailing={Chevron} href="#">Notificaciones</ListItem>
      <ListItem leading={<MailIcon />} meta="2" trailing={Chevron} href="#">Correo</ListItem>
      <ListItem leading={<LockIcon />} trailing={<Toggle aria-label="Bloqueo con huella" defaultChecked />}>Bloqueo con huella</ListItem>
      <ListItem leading={<SettingsIcon />} divider={false} onClick={() => {}}>Más ajustes</ListItem>
    </>
  ),
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    await expect(c.getAllByRole('listitem')).toHaveLength(5)
    await expect(c.getByRole('switch', { name: 'Bloqueo con huella' })).toBeChecked()
  },
}
