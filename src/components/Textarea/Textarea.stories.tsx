import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import { Textarea } from './Textarea'

const meta = {
  title: 'Components/Textarea',
  component: Textarea,
  tags: ['autodocs'],
  args: {
    label: 'Label',
    placeholder: 'Write a comment',
    helper: 'Drag the corner to resize the field.',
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
    const field = within(canvasElement).getByLabelText('Label')
    await userEvent.type(field, 'Great work')
    await expect(field).toHaveValue('Great work')
    await expect(within(canvasElement).getByText('10/200')).toBeInTheDocument()
  },
}

export const Focus: Story = {
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByLabelText('Label')
    await userEvent.click(field)
    await expect(field).toHaveFocus()
    await userEvent.keyboard('Hello{Enter}World')
    await expect(field).toHaveValue('Hello\nWorld')
  },
}

export const Error: Story = {
  args: { invalid: true, helper: 'This field is required.', defaultValue: 'Too short' },
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByLabelText('Label')
    await expect(field).toHaveAttribute('aria-invalid', 'true')
    await expect(field).toHaveAccessibleDescription('This field is required.')
    await userEvent.type(field, '!')
    await expect(field).toHaveValue('Too short!')
  },
}

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByLabelText('Label')).toBeDisabled()
  },
}

export const WithoutCounter: Story = {
  args: { counter: false, maxLength: undefined },
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByLabelText('Label')
    await userEvent.type(field, 'No limit here')
    await expect(field).toHaveValue('No limit here')
  },
}

export const LongText: Story = {
  args: {
    defaultValue:
      'A long comment that wraps over several lines so the field shows how the text flows inside the box and keeps its padding.',
  },
}
