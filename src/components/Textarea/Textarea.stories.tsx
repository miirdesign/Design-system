import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import { Textarea } from './Textarea'

const meta = {
  title: 'Components/Textarea',
  component: Textarea,
  // Docs: <Name>.mdx (español) y <Name>.en.mdx (inglés); autodocs duplicaría la página.
  args: {
    label: 'Etiqueta',
    placeholder: 'Escribe un comentario',
    helper: 'Arrastra la esquina para cambiar el tamaño del campo.',
    counter: true,
    maxLength: 200,
  },
  argTypes: {
    label: { control: 'text', description: 'Visible label above the field.' },
    helper: { control: 'text', description: 'Helper or error message below the field.' },
    counter: { control: 'boolean', description: 'Shows the character counter. Needs maxLength.' },
    maxLength: { control: 'number', description: 'Maximum number of characters.' },
    rows: { control: 'number', description: 'Visible text rows (native attribute).' },
    invalid: { control: 'boolean', description: 'Sets aria-invalid, the danger border and error icon.' },
    disabled: { control: 'boolean', description: 'Disables the field.' },
    className: { control: false, description: 'Class for the outer container.' },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 320 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Textarea>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByLabelText('Etiqueta')
    await userEvent.type(field, 'Buen trabajo')
    await expect(field).toHaveValue('Buen trabajo')
    await expect(within(canvasElement).getByText('12/200')).toBeInTheDocument()
  },
}

export const Focus: Story = {
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByLabelText('Etiqueta')
    await userEvent.click(field)
    await expect(field).toHaveFocus()
    await userEvent.keyboard('Hola{Enter}Mundo')
    await expect(field).toHaveValue('Hola\nMundo')
  },
}

export const Error: Story = {
  args: { invalid: true, helper: 'Este campo es obligatorio.', defaultValue: 'Muy corto' },
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByLabelText('Etiqueta')
    await expect(field).toHaveAttribute('aria-invalid', 'true')
    await expect(field).toHaveAccessibleDescription('Este campo es obligatorio.')
    await userEvent.type(field, '!')
    await expect(field).toHaveValue('Muy corto!')
  },
}

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByLabelText('Etiqueta')).toBeDisabled()
  },
}

export const WithoutCounter: Story = {
  args: { counter: false, maxLength: undefined },
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByLabelText('Etiqueta')
    await userEvent.type(field, 'Sin límite aquí')
    await expect(field).toHaveValue('Sin límite aquí')
  },
}

export const LongText: Story = {
  args: {
    defaultValue:
      'Un comentario largo que ocupa varias líneas para ver cómo fluye el texto dentro del campo y mantiene su relleno.',
  },
}
