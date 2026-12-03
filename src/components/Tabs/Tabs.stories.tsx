import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import { Tab, TabList, TabPanel, Tabs } from './Tabs'

const meta = {
  title: 'Components/Tabs',
  component: Tabs,
  // Docs: Tabs.mdx (español) y Tabs.en.mdx (inglés); autodocs duplicaría la página.
  parameters: { layout: 'fullscreen' },
  args: { defaultValue: 'all', onValueChange: fn(), children: null },
  argTypes: {
    value: { control: 'text', description: 'Selected tab (controlled).' },
    defaultValue: { control: 'text', description: 'Initially selected tab.' },
  },
  render: (args) => (
    <div style={{ maxWidth: 360 }}>
      <Tabs {...args}>
        <TabList aria-label="Archivos">
          <Tab value="all">Todos</Tab>
          <Tab value="docs">Documentos</Tab>
          <Tab value="images">Imágenes</Tab>
          <Tab value="shared" disabled>Compartidos</Tab>
        </TabList>
        <TabPanel value="all" style={{ padding: 16 }}>Todos los archivos.</TabPanel>
        <TabPanel value="docs" style={{ padding: 16 }}>Solo documentos.</TabPanel>
        <TabPanel value="images" style={{ padding: 16 }}>Solo imágenes.</TabPanel>
        <TabPanel value="shared" style={{ padding: 16 }}>Compartidos contigo.</TabPanel>
      </Tabs>
    </div>
  ),
} satisfies Meta<typeof Tabs>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement, args }) => {
    const c = within(canvasElement)
    const all = c.getByRole('tab', { name: 'Todos' })
    await expect(all).toHaveAttribute('aria-selected', 'true')
    await expect(c.getByRole('tabpanel', { name: 'Todos' })).toHaveTextContent('Todos los archivos.')
    await expect(all.getBoundingClientRect().height).toBeGreaterThanOrEqual(48)
    await userEvent.click(c.getByRole('tab', { name: 'Imágenes' }))
    await expect(c.getByRole('tabpanel', { name: 'Imágenes' })).toHaveTextContent('Solo imágenes.')
    await expect(args.onValueChange).toHaveBeenCalledWith('images')
  },
}

export const Keyboard: Story = {
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    await userEvent.tab()
    await expect(c.getByRole('tab', { name: 'Todos' })).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(c.getByRole('tab', { name: 'Documentos' })).toHaveAttribute('aria-selected', 'true')
    await userEvent.keyboard('{End}')
    // The disabled tab is skipped.
    await expect(c.getByRole('tab', { name: 'Imágenes' })).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(c.getByRole('tab', { name: 'Todos' })).toHaveFocus()
    await userEvent.tab()
    await expect(c.getByRole('tabpanel')).toHaveFocus()
  },
}

export const Controlled: Story = { args: { value: 'docs', defaultValue: undefined } }
