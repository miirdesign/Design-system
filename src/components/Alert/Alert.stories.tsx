import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import { Alert } from './Alert'

const description = 'Short description explaining what happened and what to do.'

const meta = {
  title: 'Components/Alert',
  component: Alert,
  tags: ['autodocs'],
  args: { title: 'Alert title', children: description, status: 'info' },
  argTypes: {
    status: {
      control: 'select',
      options: ['info', 'success', 'warning', 'danger'],
      description: 'Status. danger/warning use role="alert", info/success role="status".',
    },
    title: { control: 'text', description: 'Bold heading.' },
    children: { control: 'text', description: 'Description text.' },
    dismissible: { control: 'boolean', description: 'Shows the close button.' },
    onDismiss: { action: 'dismissed', description: 'Called when the close button is pressed.' },
    dismissLabel: { control: 'text', description: 'Accessible name of the close button (localise it).' },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 480 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Alert>

export default meta
type Story = StoryObj<typeof meta>

export const Info: Story = { args: { status: 'info', dismissible: true } }
export const Success: Story = { args: { status: 'success', dismissible: true } }
export const Warning: Story = { args: { status: 'warning', dismissible: true } }
export const Danger: Story = { args: { status: 'danger', dismissible: true } }
export const WithoutClose: Story = { args: { status: 'info', dismissible: false } }
export const TitleOnly: Story = { args: { status: 'success', children: undefined } }
export const LongText: Story = {
  args: {
    status: 'warning',
    title: 'Your subscription expires soon and some features will stop working',
    children: `${description} ${description} ${description}`,
    dismissible: true,
  },
}

export const Dismissible: Story = {
  args: { status: 'danger', dismissible: true, onDismiss: fn() },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('alert')).toBeInTheDocument()
    await userEvent.click(canvas.getByRole('button', { name: 'Dismiss' }))
    await expect(args.onDismiss).toHaveBeenCalledTimes(1)
    await expect(canvas.queryByRole('alert')).not.toBeInTheDocument()
  },
}
