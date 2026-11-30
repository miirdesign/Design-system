import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import { expectTouchTarget } from '../../test-utils/hit-area'
import { Radio, RadioGroup } from './Radio'

const meta = {
  title: 'Components/Radio',
  component: Radio,
  // Docs: <Name>.mdx (español) y <Name>.en.mdx (inglés); autodocs duplicaría la página.
  args: { label: 'Opción', name: 'single', onChange: fn() },
  argTypes: {
    label: { control: 'text', description: 'Visible label rendered in a real <label>.' },
    checked: { control: 'boolean', description: 'Controlled checked state.' },
    defaultChecked: { control: 'boolean', description: 'Initial state when uncontrolled.' },
    disabled: { control: 'boolean', description: 'Disables the input.' },
    name: { control: 'text', description: 'Radio group name (set automatically inside RadioGroup).' },
    value: { control: 'text', description: 'Value of this option.' },
    className: { control: 'text', description: 'Class applied to the root label.' },
  },
} satisfies Meta<typeof Radio>

export default meta
type Story = StoryObj<typeof meta>

export const Unchecked: Story = {
  play: async ({ canvasElement, args }) => {
    const radio = within(canvasElement).getByRole('radio')
    expectTouchTarget(radio.closest('label') as HTMLElement)
    await userEvent.click(radio)
    await expect(radio).toBeChecked()
    await expect(args.onChange).toHaveBeenCalledTimes(1)
  },
}

export const Checked: Story = {
  args: { defaultChecked: true },
  play: async ({ canvasElement }) => {
    const radio = within(canvasElement).getByRole('radio')
    expectTouchTarget(radio.closest('label') as HTMLElement)
  },
}

export const Focus: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.tab()
    await expect(within(canvasElement).getByRole('radio')).toHaveFocus()
  },
}

export const FocusChecked: Story = {
  args: { defaultChecked: true },
  play: async ({ canvasElement }) => {
    await userEvent.tab()
    await expect(within(canvasElement).getByRole('radio')).toHaveFocus()
  },
}

export const Hover: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.hover(within(canvasElement).getByRole('radio'))
  },
}

export const HoverChecked: Story = {
  args: { defaultChecked: true },
  play: async ({ canvasElement }) => {
    await userEvent.hover(within(canvasElement).getByRole('radio'))
  },
}

export const Disabled: Story = { args: { disabled: true } }
export const DisabledChecked: Story = { args: { disabled: true, defaultChecked: true } }

export const LongLabel: Story = {
  args: {
    label:
      'Quiero recibir el resumen semanal por correo y entiendo que esta etiqueta larga ocupa varias líneas',
  },
  decorators: [(Story) => <div style={{ maxWidth: '20rem' }}><Story /></div>],
}

export const WithoutLabel: Story = {
  args: { label: undefined, 'aria-label': 'Opción' },
  play: async ({ canvasElement }) => {
    const radio = within(canvasElement).getByRole('radio')
    expectTouchTarget(radio.closest('label') as HTMLElement)
  },
}

export const Group: StoryObj<typeof RadioGroup> = {
  render: (args) => (
    <RadioGroup {...args}>
      <Radio value="a" label="Opción A" />
      <Radio value="b" label="Opción B" />
      <Radio value="c" label="Opción C" />
    </RadioGroup>
  ),
  args: { legend: 'Elige una opción', name: 'group', onChange: fn() },
  play: async ({ canvasElement, args }) => {
    const c = within(canvasElement)
    await expect(c.getByRole('group', { name: 'Elige una opción' })).toBeInTheDocument()
    for (const radio of c.getAllByRole('radio')) expectTouchTarget(radio.closest('label') as HTMLElement)
    await userEvent.click(c.getByLabelText('Opción B'))
    await expect(c.getByLabelText('Opción B')).toBeChecked()
    await expect(args.onChange).toHaveBeenLastCalledWith('b', expect.anything())
    await userEvent.keyboard('{ArrowDown}')
    await expect(c.getByLabelText('Opción C')).toBeChecked()
    await expect(c.getByLabelText('Opción C')).toHaveFocus()
    await userEvent.keyboard('{ArrowUp}{ArrowUp}')
    await expect(c.getByLabelText('Opción A')).toBeChecked()
    await expect(c.getByLabelText('Opción B')).not.toBeChecked()
  },
}

export const GroupDefaultValue: StoryObj<typeof RadioGroup> = {
  ...Group,
  args: { legend: 'Plan', name: 'plan', defaultValue: 'b' },
  play: async ({ canvasElement }) => {
    for (const radio of within(canvasElement).getAllByRole('radio')) expectTouchTarget(radio.closest('label') as HTMLElement)
    await expect(within(canvasElement).getByLabelText('Opción B')).toBeChecked()
  },
}

export const GroupHorizontal: StoryObj<typeof RadioGroup> = {
  ...Group,
  args: { legend: 'Disposición', name: 'layout', orientation: 'horizontal', defaultValue: 'a' },
  play: undefined,
}

export const GroupDisabled: StoryObj<typeof RadioGroup> = {
  ...Group,
  args: { legend: 'Grupo deshabilitado', name: 'dis', disabled: true, defaultValue: 'a' },
  play: undefined,
}

export const GroupError: StoryObj<typeof RadioGroup> = {
  ...Group,
  args: { legend: 'Elección obligatoria', name: 'err', error: 'Elige una opción para continuar.' },
  play: undefined,
}

function ControlledExample() {
  const [value, setValue] = useState('a')
  return (
    <>
      <RadioGroup legend="Controlado" name="ctrl" value={value} onChange={setValue}>
        <Radio value="a" label="Opción A" />
        <Radio value="b" label="Opción B" />
      </RadioGroup>
      <p>Seleccionada: {value}</p>
    </>
  )
}

export const GroupControlled: StoryObj<typeof RadioGroup> = {
  render: () => <ControlledExample />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    await userEvent.click(c.getByLabelText('Opción B'))
    await expect(c.getByText('Seleccionada: b')).toBeInTheDocument()
  },
}
