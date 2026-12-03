import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import { Accordion, AccordionItem } from './Accordion'

const meta = {
  title: 'Components/Accordion',
  component: AccordionItem,
  // Docs: Accordion.mdx (español) y Accordion.en.mdx (inglés); autodocs duplicaría la página.
  args: { title: 'Título de la sección', children: 'Aquí va el contenido de la sección. Breve y claro.' },
  argTypes: {
    title: { control: 'text' },
    children: { control: 'text' },
    largeBody: { control: 'boolean' },
    defaultOpen: { control: 'boolean' },
    name: { control: 'text', description: 'Items with the same name open one at a time.' },
  },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}><Story /></div>],
} satisfies Meta<typeof AccordionItem>

export default meta
type Story = StoryObj<typeof meta>

export const Item: Story = {
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    const summary = c.getByText('Título de la sección').closest('summary')!
    const details = summary.parentElement as HTMLDetailsElement
    await expect(details.open).toBe(false)
    await expect(summary.getBoundingClientRect().height).toBeGreaterThanOrEqual(48)
    await userEvent.click(summary)
    await expect(details.open).toBe(true)
    await expect(c.getByText(/Aquí va el contenido/)).toBeVisible()
  },
}

export const Group: Story = {
  render: () => (
    <Accordion>
      <AccordionItem title="Sección 1" defaultOpen>Contenido de la sección 1.</AccordionItem>
      <AccordionItem title="Sección 2">Contenido de la sección 2.</AccordionItem>
      <AccordionItem title="Sección 3" largeBody>Contenido de la sección 3, con texto más grande.</AccordionItem>
    </Accordion>
  ),
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    await userEvent.tab()
    await expect(c.getByText('Sección 1').closest('summary')).toHaveFocus()
    // The open section's content has no focusable elements, so Tab goes straight to the next header.
    await userEvent.tab()
    await expect(c.getByText('Sección 2').closest('summary')).toHaveFocus()
  },
}

export const OneAtATime: Story = {
  render: () => (
    <Accordion>
      <AccordionItem name="faq" title="Pregunta 1" defaultOpen>Respuesta 1.</AccordionItem>
      <AccordionItem name="faq" title="Pregunta 2">Respuesta 2.</AccordionItem>
      <AccordionItem name="faq" title="Pregunta 3">Respuesta 3.</AccordionItem>
    </Accordion>
  ),
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    await userEvent.click(c.getByText('Pregunta 2'))
    await expect((c.getByText('Pregunta 1').closest('details') as HTMLDetailsElement).open).toBe(false)
    await expect((c.getByText('Pregunta 2').closest('details') as HTMLDetailsElement).open).toBe(true)
  },
}
