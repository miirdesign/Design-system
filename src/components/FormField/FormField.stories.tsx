import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { Checkbox } from '../Checkbox'
import { FieldGroup, FormField } from './FormField'

const meta = {
  title: 'Components/FormField',
  component: FormField,
  // Docs: FormField.mdx (español) y FormField.en.mdx (inglés); autodocs duplicaría la página.
  args: {
    label: 'Fecha',
    helper: 'Texto de ayuda opcional.',
    required: true,
    children: <input type="date" style={{ minHeight: 48, font: 'inherit' }} />,
  },
  argTypes: {
    label: { control: 'text' },
    helper: { control: 'text' },
    error: { control: 'text' },
    required: { control: 'boolean' },
    children: { control: false },
  },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}><Story /></div>],
} satisfies Meta<typeof FormField>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const control = within(canvasElement).getByLabelText(/Fecha/)
    await expect(control).toHaveAttribute('aria-required', 'true')
    await expect(control).toHaveAccessibleDescription('Texto de ayuda opcional.')
  },
}

export const Error: Story = {
  args: { error: 'Elige una fecha posterior a hoy.' },
  play: async ({ canvasElement }) => {
    const control = within(canvasElement).getByLabelText(/Fecha/)
    await expect(control).toHaveAttribute('aria-invalid', 'true')
    await expect(control).toHaveAccessibleDescription('Elige una fecha posterior a hoy.')
  },
}

export const Group: Story = {
  render: () => (
    <FieldGroup legend="Avisos" helper="Elige cómo quieres recibirlos.">
      <Checkbox label="Correo" defaultChecked />
      <Checkbox label="SMS" />
      <Checkbox label="Notificaciones push" />
    </FieldGroup>
  ),
  play: async ({ canvasElement }) => {
    const group = within(canvasElement).getByRole('group', { name: 'Avisos' })
    await expect(group).toHaveAccessibleDescription('Elige cómo quieres recibirlos.')
    await expect(within(group).getAllByRole('checkbox')).toHaveLength(3)
  },
}
