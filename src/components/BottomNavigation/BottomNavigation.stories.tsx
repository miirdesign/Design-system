import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import { BellIcon, HomeIcon, SearchIcon, SettingsIcon, UserIcon } from '../../icons'
import { expectTouchTarget } from '../../test-utils/hit-area'
import { BottomNavigation, BottomNavigationItem } from './BottomNavigation'

const ITEMS = [
  { label: 'Inicio', icon: <HomeIcon /> },
  { label: 'Buscar', icon: <SearchIcon /> },
  { label: 'Avisos', icon: <BellIcon /> },
  { label: 'Perfil', icon: <UserIcon /> },
  { label: 'Ajustes', icon: <SettingsIcon /> },
]

function Demo({ count }: { count: number }) {
  const [current, setCurrent] = useState('Inicio')
  return (
    <BottomNavigation aria-label="Principal">
      {ITEMS.slice(0, count).map((item) => (
        <BottomNavigationItem
          key={item.label}
          {...item}
          selected={current === item.label}
          badge={item.label === 'Avisos' ? 'mensajes nuevos' : undefined}
          onClick={() => setCurrent(item.label)}
        />
      ))}
    </BottomNavigation>
  )
}

const meta = {
  title: 'Components/BottomNavigation',
  component: BottomNavigation,
  // Docs: BottomNavigation.mdx (español) y BottomNavigation.en.mdx (inglés); autodocs duplicaría la página.
  parameters: { layout: 'fullscreen' },
  args: { 'aria-label': 'Principal', children: null },
  argTypes: {
    'aria-label': { control: 'text', description: 'Name of the navigation landmark.' },
    safeArea: { control: 'boolean', description: 'Adds the bottom safe area (env(safe-area-inset-bottom)).' },
  },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}><Story /></div>],
} satisfies Meta<typeof BottomNavigation>

export default meta
type Story = StoryObj<typeof meta>

export const ThreeItems: Story = { render: () => <Demo count={3} /> }

export const FourItems: Story = {
  render: () => <Demo count={4} />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    await expect(c.getByRole('navigation', { name: 'Principal' })).toBeInTheDocument()
    await expect(c.getByRole('button', { name: 'Inicio' })).toHaveAttribute('aria-current', 'page')
    const search = c.getByRole('button', { name: 'Buscar' })
    expectTouchTarget(search)
    await userEvent.click(search)
    await expect(search).toHaveAttribute('aria-current', 'page')
    await expect(c.getByRole('button', { name: 'Inicio' })).not.toHaveAttribute('aria-current')
    await expect(c.getByRole('button', { name: /^Avisos\s*,\s*mensajes nuevos$/ })).toBeInTheDocument()
  },
}

export const FiveItems: Story = { render: () => <Demo count={5} /> }

export const Links: Story = {
  render: () => (
    <BottomNavigation aria-label="Principal">
      <BottomNavigationItem label="Inicio" icon={<HomeIcon />} href="#inicio" selected />
      <BottomNavigationItem label="Buscar" icon={<SearchIcon />} href="#buscar" />
      <BottomNavigationItem label="Perfil" icon={<UserIcon />} href="#perfil" />
    </BottomNavigation>
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('link', { name: 'Inicio' })).toHaveAttribute('aria-current', 'page')
  },
}
