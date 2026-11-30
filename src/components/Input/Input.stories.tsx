import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import { expectTouchTarget } from '../../test-utils/hit-area'
import { Input } from './Input'

const meta = {
  title: 'Components/Input',
  component: Input,
  // Docs: <Name>.mdx (español) y <Name>.en.mdx (inglés); autodocs duplicaría la página.
  args: { label: 'Etiqueta', placeholder: 'Escribe aquí' },
  argTypes: {
    type: {
      control: 'select',
      options: ['text', 'number', 'password', 'tel', 'date', 'email', 'search', 'url'],
      description: 'Native input type. Number adds a stepper, password a show/hide toggle.',
    },
    label: { control: 'text', description: 'Visible label (associated with the input).' },
    helper: { control: 'text', description: 'Helper text below the field; carries the error message when invalid.' },
    invalid: { control: 'boolean', description: 'Sets aria-invalid and the danger border.' },
    disabled: { control: 'boolean', description: 'Disables the field.' },
    prefix: { control: false, description: 'Content before the text, followed by a divider.' },
    suffix: { control: false, description: 'Content after the text, e.g. an icon.' },
    stepper: { control: 'boolean', description: 'Number only: show decrement/increment buttons.' },
    decrementIcon: { control: false, description: 'Icon of the decrement button.' },
    incrementIcon: { control: false, description: 'Icon of the increment button.' },
    decrementLabel: { control: 'text', description: 'Accessible name of the decrement button.' },
    incrementLabel: { control: 'text', description: 'Accessible name of the increment button.' },
    renderPasswordIcon: { control: false, description: 'Renders the password toggle icon.' },
    showPasswordLabel: { control: 'text', description: 'Accessible name of the toggle when hidden.' },
    hidePasswordLabel: { control: 'text', description: 'Accessible name of the toggle when visible.' },
    className: { control: false, description: 'Class for the outer container.' },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 320 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

const Chevron = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)
const Calendar = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <rect x="3" y="4" width="14" height="13" rx="2" stroke="currentColor" strokeWidth="1.5" />
    <path d="M3 8h14M7 2v3M13 2v3" stroke="currentColor" strokeWidth="1.5" />
  </svg>
)

export const Default: Story = {
  args: { label: 'Nombre', helper: 'Máximo 40 caracteres.' },
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByLabelText('Nombre')
    expectTouchTarget(input)
    await userEvent.type(input, 'Ada Lovelace')
    await expect(input).toHaveValue('Ada Lovelace')
  },
}

export const Focus: Story = {
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByLabelText('Etiqueta')
    await userEvent.click(input)
    await expect(input).toHaveFocus()
    await userEvent.keyboard('Hola')
    await expect(input).toHaveValue('Hola')
  },
}

export const Error: Story = {
  args: { invalid: true, defaultValue: 'no-es-un-email', type: 'email', helper: 'Escribe un email válido.' },
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByLabelText('Etiqueta')
    await expect(input).toHaveAttribute('aria-invalid', 'true')
    // The error message is announced with the field.
    await expect(input).toHaveAccessibleDescription('Escribe un email válido.')
    await userEvent.type(input, '!')
    await expect(input).toHaveValue('no-es-un-email!')
  },
}

export const WithLabelAndHelper: Story = {
  args: { label: 'Correo electrónico', helper: 'Nunca lo compartimos.', type: 'email' },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    const input = c.getByLabelText('Correo electrónico')
    await expect(input).toHaveAccessibleDescription('Nunca lo compartimos.')
    // Clicking the label focuses the field.
    await userEvent.click(c.getByText('Correo electrónico'))
    await expect(input).toHaveFocus()
  },
}

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByLabelText('Etiqueta')
    await expect(input).toBeDisabled()
  },
}

export const Number: Story = {
  args: { type: 'number', defaultValue: 1, min: 0, max: 10 },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    const input = c.getByLabelText('Etiqueta')
    expectTouchTarget(input)
    expectTouchTarget(c.getByRole('button', { name: 'Decrease' }))
    expectTouchTarget(c.getByRole('button', { name: 'Increase' }))
    await userEvent.click(c.getByRole('button', { name: 'Increase' }))
    await expect(input).toHaveValue(2)
    await userEvent.click(c.getByRole('button', { name: 'Decrease' }))
    await userEvent.click(c.getByRole('button', { name: 'Decrease' }))
    await expect(input).toHaveValue(0)
    await userEvent.clear(input)
    await userEvent.type(input, '7')
    await expect(input).toHaveValue(7)
  },
}

export const NumberDisabled: Story = { args: { type: 'number', defaultValue: 1, disabled: true } }
export const NumberError: Story = { args: { type: 'number', defaultValue: 11, max: 10, invalid: true } }

export const Password: Story = {
  args: { type: 'password' },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    const input = c.getByLabelText('Etiqueta')
    expectTouchTarget(input)
    expectTouchTarget(c.getByRole('button', { name: 'Show password' }))
    await userEvent.type(input, 'secret')
    await expect(input).toHaveAttribute('type', 'password')
    const toggle = c.getByRole('button', { name: 'Show password' })
    await userEvent.click(toggle)
    await expect(input).toHaveAttribute('type', 'text')
    await expect(toggle).toHaveAttribute('aria-pressed', 'true')
    await expect(input).toHaveValue('secret')
  },
}

export const PasswordError: Story = { args: { type: 'password', invalid: true, defaultValue: 'abc' } }
export const PasswordDisabled: Story = { args: { type: 'password', disabled: true } }

export const Phone: Story = {
  args: {
    type: 'tel',
    prefix: (
      <>
        +34
        <Chevron />
      </>
    ),
  },
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByLabelText('Etiqueta')
    await userEvent.type(input, '600123456')
    await expect(input).toHaveValue('600123456')
  },
}

export const PhoneError: Story = {
  args: { ...Phone.args, invalid: true, defaultValue: '12' },
}
export const PhoneDisabled: Story = {
  args: { ...Phone.args, disabled: true },
  parameters: {
    // Disabled controls are exempt from WCAG 1.4.3 (inactive UI component). axe still flags the
    // prefix <span> (text-disabled on bg-disabled, 2.81:1), so the rule is skipped for this story only.
    a11y: { config: { rules: [{ id: 'color-contrast', enabled: false }] } },
  },
}

export const DateField: Story = {
  name: 'Date',
  args: { type: 'date', suffix: <Calendar /> },
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByLabelText('Etiqueta')
    await userEvent.type(input, '2026-03-14')
    await expect(input).toHaveValue('2026-03-14')
  },
}

export const DateError: Story = { args: { type: 'date', suffix: <Calendar />, invalid: true } }
export const DateDisabled: Story = { args: { type: 'date', suffix: <Calendar />, disabled: true } }

export const LongValue: Story = {
  args: {
    defaultValue: 'Un valor muy largo que no cabe dentro del campo y debe recortarse sin romper el diseño',
  },
}
