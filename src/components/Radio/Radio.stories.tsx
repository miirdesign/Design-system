import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import { expectTouchTarget } from '../../test-utils/hit-area'
import { Radio, RadioGroup } from './Radio'

const meta = {
  title: 'Components/Radio',
  component: Radio,
  tags: ['autodocs'],
  args: { label: 'Radio', name: 'single', onChange: fn() },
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
      'I would like to receive the weekly summary by email, and I understand this long label wraps onto several lines',
  },
  decorators: [(Story) => <div style={{ maxWidth: '20rem' }}><Story /></div>],
}

export const WithoutLabel: Story = {
  args: { label: undefined, 'aria-label': 'Option' },
  play: async ({ canvasElement }) => {
    const radio = within(canvasElement).getByRole('radio')
    expectTouchTarget(radio.closest('label') as HTMLElement)
  },
}

export const Group: StoryObj<typeof RadioGroup> = {
  render: (args) => (
    <RadioGroup {...args}>
      <Radio value="a" label="Option A" />
      <Radio value="b" label="Option B" />
      <Radio value="c" label="Option C" />
    </RadioGroup>
  ),
  args: { legend: 'Choose an option', name: 'group', onChange: fn() },
  play: async ({ canvasElement, args }) => {
    const c = within(canvasElement)
    await expect(c.getByRole('group', { name: 'Choose an option' })).toBeInTheDocument()
    for (const radio of c.getAllByRole('radio')) expectTouchTarget(radio.closest('label') as HTMLElement)
    await userEvent.click(c.getByLabelText('Option B'))
    await expect(c.getByLabelText('Option B')).toBeChecked()
    await expect(args.onChange).toHaveBeenLastCalledWith('b', expect.anything())
    await userEvent.keyboard('{ArrowDown}')
    await expect(c.getByLabelText('Option C')).toBeChecked()
    await expect(c.getByLabelText('Option C')).toHaveFocus()
    await userEvent.keyboard('{ArrowUp}{ArrowUp}')
    await expect(c.getByLabelText('Option A')).toBeChecked()
    await expect(c.getByLabelText('Option B')).not.toBeChecked()
  },
}

export const GroupDefaultValue: StoryObj<typeof RadioGroup> = {
  ...Group,
  args: { legend: 'Plan', name: 'plan', defaultValue: 'b' },
  play: async ({ canvasElement }) => {
    for (const radio of within(canvasElement).getAllByRole('radio')) expectTouchTarget(radio.closest('label') as HTMLElement)
    await expect(within(canvasElement).getByLabelText('Option B')).toBeChecked()
  },
}

export const GroupHorizontal: StoryObj<typeof RadioGroup> = {
  ...Group,
  args: { legend: 'Layout', name: 'layout', orientation: 'horizontal', defaultValue: 'a' },
  play: undefined,
}

export const GroupDisabled: StoryObj<typeof RadioGroup> = {
  ...Group,
  args: { legend: 'Disabled group', name: 'dis', disabled: true, defaultValue: 'a' },
  play: undefined,
}

export const GroupError: StoryObj<typeof RadioGroup> = {
  ...Group,
  args: { legend: 'Required choice', name: 'err', error: 'Select one option to continue.' },
  play: undefined,
}

function ControlledExample() {
  const [value, setValue] = useState('a')
  return (
    <>
      <RadioGroup legend="Controlled" name="ctrl" value={value} onChange={setValue}>
        <Radio value="a" label="Option A" />
        <Radio value="b" label="Option B" />
      </RadioGroup>
      <p>Selected: {value}</p>
    </>
  )
}

export const GroupControlled: StoryObj<typeof RadioGroup> = {
  render: () => <ControlledExample />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    await userEvent.click(c.getByLabelText('Option B'))
    await expect(c.getByText('Selected: b')).toBeInTheDocument()
  },
}
