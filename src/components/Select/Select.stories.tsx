import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import { Select } from './Select'

const options = (
  <>
    <option value="">Choose an option</option>
    <option value="one">Option one</option>
    <option value="two">Option two</option>
    <option value="three">Option three</option>
    <option value="four">Option four</option>
    <option value="five">Option five</option>
  </>
)

const meta = {
  title: 'Components/Select',
  component: Select,
  tags: ['autodocs'],
  args: { label: 'Label', helper: 'Choose an option.', defaultValue: 'one', children: options },
  argTypes: {
    label: { control: 'text', description: 'Visible label, associated with the native select.' },
    helper: { control: 'text', description: 'Helper text. With `invalid` it is the error message, shown with an icon.' },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'], description: 'Control height.' },
    invalid: { control: 'boolean', description: 'Sets aria-invalid and the danger border.' },
    disabled: { control: 'boolean', description: 'Disables the field.' },
    children: { control: false, description: 'option and optgroup elements.' },
    className: { control: false, description: 'Class for the outer container.' },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 320 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Select>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const select = within(canvasElement).getByLabelText('Label')
    await userEvent.selectOptions(select, 'three')
    await expect(select).toHaveValue('three')
    await expect(select).toHaveAccessibleDescription('Choose an option.')
  },
}

export const Focus: Story = {
  play: async ({ canvasElement }) => {
    const select = within(canvasElement).getByLabelText('Label')
    await userEvent.tab()
    await expect(select).toHaveFocus()
    await userEvent.selectOptions(select, 'two')
    await expect(select).toHaveValue('two')
  },
}

export const Error: Story = {
  args: { invalid: true, defaultValue: '', helper: 'Choose an option.' },
  play: async ({ canvasElement }) => {
    const select = within(canvasElement).getByLabelText('Label')
    await expect(select).toHaveAttribute('aria-invalid', 'true')
    await userEvent.selectOptions(select, 'two')
    await expect(select).toHaveValue('two')
  },
}

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByLabelText('Label')).toBeDisabled()
  },
}

export const Small: Story = { args: { size: 'sm' } }
export const Large: Story = { args: { size: 'lg' } }

export const WithoutHelper: Story = { args: { helper: undefined } }

export const LongValue: Story = {
  args: {
    defaultValue: 'long',
    children: (
      <option value="long">
        A very long option text that does not fit inside the field and must be truncated gracefully
      </option>
    ),
  },
}
