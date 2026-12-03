import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { BellIcon, HomeIcon, LockIcon, SettingsIcon, UserIcon } from '../../icons'
import { Avatar } from '../Avatar'
import { Sidebar, SidebarItem, SidebarSection } from './Sidebar'

const meta = {
  title: 'Components/Sidebar',
  component: Sidebar,
  // Docs: Sidebar.mdx (español) y Sidebar.en.mdx (inglés); autodocs duplicaría la página.
  args: {
    'aria-label': 'Secciones',
    header: (
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <Avatar name="Nombre Apellido" />
        <div style={{ minWidth: 0 }}>
          <div className="text-body-s-bold">Nombre Apellido</div>
          <div className="text-caption-regular" style={{ color: 'var(--color-text-secondary)', overflowWrap: 'anywhere' }}>user@example.com</div>
        </div>
      </div>
    ),
    children: (
      <>
        <SidebarSection title="General">
          <SidebarItem href="#inicio" icon={<HomeIcon />} current>Inicio</SidebarItem>
          <SidebarItem href="#avisos" icon={<BellIcon />}>Avisos</SidebarItem>
          <SidebarItem href="#equipo" icon={<UserIcon />}>Equipo</SidebarItem>
        </SidebarSection>
        <SidebarSection title="Cuenta">
          <SidebarItem href="#ajustes" icon={<SettingsIcon />}>Ajustes</SidebarItem>
          <SidebarItem href="#seguridad" icon={<LockIcon />} disabled>Seguridad</SidebarItem>
        </SidebarSection>
      </>
    ),
  },
  argTypes: { header: { control: false }, children: { control: false } },
  decorators: [(Story) => <div style={{ height: 560, display: 'flex' }}><Story /></div>],
} satisfies Meta<typeof Sidebar>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  // The disabled item keeps the disabled colour on purpose (WCAG 1.4.3 exempts inactive controls).
  parameters: { a11y: { config: { rules: [{ id: 'color-contrast', enabled: false }] } } },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    const nav = c.getByRole('navigation', { name: 'Secciones' })
    await expect(within(nav).getByRole('list', { name: 'General' })).toBeInTheDocument()
    const home = c.getByRole('link', { name: 'Inicio' })
    await expect(home).toHaveAttribute('aria-current', 'page')
    await expect(home.getBoundingClientRect().height).toBeGreaterThanOrEqual(48)
    await expect(c.getByRole('link', { name: 'Seguridad' })).toHaveAttribute('aria-disabled', 'true')
    await expect(nav.getBoundingClientRect().width).toBe(260)
  },
}
