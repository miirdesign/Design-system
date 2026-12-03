import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import { BellIcon } from '../../icons'
import { Avatar } from '../Avatar'
import { IconButton } from '../IconButton'
import { Navbar, NavbarLink } from './Navbar'

const brand = (
  <a href="#inicio" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'inherit', textDecoration: 'none', minHeight: 48 }}>
    <span aria-hidden="true" style={{ width: 28, height: 28, borderRadius: 8, background: 'var(--color-primary-default)' }} />
    Logo
  </a>
)

const meta = {
  title: 'Components/Navbar',
  component: Navbar,
  // Docs: Navbar.mdx (español) y Navbar.en.mdx (inglés); autodocs duplicaría la página.
  parameters: { layout: 'fullscreen' },
  args: {
    brand,
    navLabel: 'Principal',
    menuLabel: 'Menú',
    actions: (
      <>
        <IconButton variant="ghost" aria-label="Avisos" icon={<BellIcon />} />
        <Avatar name="Nombre Apellido" />
      </>
    ),
    children: (
      <>
        <NavbarLink href="#inicio" current>Inicio</NavbarLink>
        <NavbarLink href="#proyectos">Proyectos</NavbarLink>
        <NavbarLink href="#equipo">Equipo</NavbarLink>
        <NavbarLink href="#informes">Informes</NavbarLink>
      </>
    ),
  },
  argTypes: { brand: { control: false }, actions: { control: false }, children: { control: false } },
} satisfies Meta<typeof Navbar>

export default meta
type Story = StoryObj<typeof meta>

export const Desktop: Story = {
  decorators: [(Story) => <div style={{ width: 1024 }}><Story /></div>],
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    const nav = c.getByRole('navigation', { name: 'Principal' })
    await expect(nav).toBeVisible()
    await expect(c.getByRole('link', { name: 'Inicio' })).toHaveAttribute('aria-current', 'page')
    // The menu button is hidden once the links fit in the bar.
    await expect(c.queryByRole('button', { name: 'Menú' })).toBeNull()
  },
}

export const Mobile: Story = {
  decorators: [(Story) => <div style={{ width: 360 }}><Story /></div>],
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    const menu = c.getByRole('button', { name: 'Menú' })
    await expect(menu).toHaveAttribute('aria-expanded', 'false')
    await expect(c.queryByRole('navigation', { name: 'Principal' })).not.toBeInTheDocument()
    await expect(menu.getBoundingClientRect().height).toBeGreaterThanOrEqual(48)
    await userEvent.click(menu)
    await expect(menu).toHaveAttribute('aria-expanded', 'true')
    const link = c.getByRole('link', { name: 'Proyectos' })
    await expect(link).toBeVisible()
    await expect(link.getBoundingClientRect().height).toBeGreaterThanOrEqual(48)
  },
}
