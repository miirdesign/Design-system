import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import { expectTouchTarget } from '../../test-utils/hit-area'
import { Checkbox } from './Checkbox'

const meta = {
  title: 'Components/Checkbox',
  component: Checkbox,
  // Docs: <Name>.mdx (español) y <Name>.en.mdx (inglés); autodocs duplicaría la página.
  args: { label: 'Casilla', onChange: fn() },
  argTypes: {
    label: { control: 'text', description: 'Visible label rendered in a real <label>.' },
    checked: { control: 'boolean', description: 'Controlled checked state.' },
    defaultChecked: { control: 'boolean', description: 'Initial state when uncontrolled.' },
    indeterminate: { control: 'boolean', description: 'Mixed state, set via the DOM property.' },
    disabled: { control: 'boolean', description: 'Disables the input.' },
    error: { control: 'boolean', description: 'Invalid state (aria-invalid) with danger styling.' },
    className: { control: 'text', description: 'Class applied to the root label.' },
  },
} satisfies Meta<typeof Checkbox>

export default meta
type Story = StoryObj<typeof meta>

export const Unchecked: Story = {
  play: async ({ canvasElement, args }) => {
    const box = within(canvasElement).getByRole('checkbox')
    expectTouchTarget(box.closest('label') as HTMLElement)
    await userEvent.click(box)
    await expect(box).toBeChecked()
    await userEvent.click(box)
    await expect(box).not.toBeChecked()
    box.focus()
    await userEvent.keyboard(' ')
    await expect(box).toBeChecked()
    await userEvent.keyboard(' ')
    await expect(box).not.toBeChecked()
    await expect(args.onChange).toHaveBeenCalledTimes(4)
  },
}

export const Checked: Story = {
  args: { defaultChecked: true },
  play: async ({ canvasElement }) => {
    const box = within(canvasElement).getByRole('checkbox')
    await expect(box).toBeChecked()
    expectTouchTarget(box.closest('label') as HTMLElement)
    await userEvent.click(within(canvasElement).getByText('Casilla'))
    await expect(box).not.toBeChecked()
    box.focus()
    await userEvent.keyboard(' ')
    await expect(box).toBeChecked()
  },
}

export const Indeterminate: Story = {
  args: { indeterminate: true },
  play: async ({ canvasElement }) => {
    const box = within(canvasElement).getByRole('checkbox') as HTMLInputElement
    await expect(box.indeterminate).toBe(true)
    await userEvent.click(box)
    await expect(box.indeterminate).toBe(false)
  },
}

export const Disabled: Story = { args: { disabled: true } }
export const DisabledChecked: Story = { args: { disabled: true, defaultChecked: true } }
export const DisabledIndeterminate: Story = { args: { disabled: true, indeterminate: true } }
export const Error: Story = { args: { error: true } }
export const ErrorChecked: Story = { args: { error: true, defaultChecked: true } }

export const Focus: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.tab()
    await expect(within(canvasElement).getByRole('checkbox')).toHaveFocus()
  },
}

export const LongLabel: Story = {
  args: {
    label:
      'Acepto los términos y condiciones y entiendo que esta etiqueta larga ocupa varias líneas cuando falta espacio',
  },
  decorators: [(Story) => <div style={{ maxWidth: '20rem' }}><Story /></div>],
}

export const WithoutLabel: Story = {
  args: { label: undefined, 'aria-label': 'Seleccionar fila' },
  play: async ({ canvasElement }) => {
    const box = within(canvasElement).getByRole('checkbox')
    expectTouchTarget(box.closest('label') as HTMLElement)
  },
}
