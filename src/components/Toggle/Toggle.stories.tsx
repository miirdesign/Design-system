import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import { expectTouchTarget } from '../../test-utils/hit-area'
import { Toggle } from './Toggle'

const meta = {
  title: 'Components/Toggle',
  component: Toggle,
  tags: ['autodocs'],
  args: { label: 'Toggle', onChange: fn() },
  argTypes: {
    label: { control: 'text', description: 'Visible label rendered in a real <label>. Say what it controls, not its state.' },
    checked: { control: 'boolean', description: 'Controlled checked state.' },
    defaultChecked: { control: 'boolean', description: 'Initial state when uncontrolled.' },
    disabled: { control: 'boolean', description: 'Disables the input.' },
    className: { control: 'text', description: 'Class applied to the root label.' },
  },
} satisfies Meta<typeof Toggle>

export default meta
type Story = StoryObj<typeof meta>

export const Off: Story = {
  play: async ({ canvasElement, args }) => {
    const sw = within(canvasElement).getByRole('switch')
    expectTouchTarget(sw.closest('label') as HTMLElement)
    await expect(sw).not.toBeChecked()
    await userEvent.click(sw)
    await expect(sw).toBeChecked()
    await userEvent.click(sw)
    await expect(sw).not.toBeChecked()
    sw.focus()
    await userEvent.keyboard(' ')
    await expect(sw).toBeChecked()
    await userEvent.keyboard(' ')
    await expect(sw).not.toBeChecked()
    await expect(args.onChange).toHaveBeenCalledTimes(4)
  },
}

export const On: Story = {
  args: { defaultChecked: true },
  play: async ({ canvasElement }) => {
    const sw = within(canvasElement).getByRole('switch')
    await expect(sw).toBeChecked()
    expectTouchTarget(sw.closest('label') as HTMLElement)
    await userEvent.click(within(canvasElement).getByText('Toggle'))
    await expect(sw).not.toBeChecked()
    sw.focus()
    await userEvent.keyboard(' ')
    await expect(sw).toBeChecked()
  },
}

export const Focus: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.tab()
    await expect(within(canvasElement).getByRole('switch')).toHaveFocus()
  },
}

export const FocusOn: Story = {
  args: { defaultChecked: true },
  play: Focus.play,
}

export const Disabled: Story = { args: { disabled: true } }
export const DisabledOn: Story = { args: { disabled: true, defaultChecked: true } }

export const LongLabel: Story = {
  args: { label: 'Send me email notifications about activity on the projects I follow, including mentions and replies' },
  decorators: [(Story) => <div style={{ maxWidth: '20rem' }}><Story /></div>],
}

export const WithoutLabel: Story = {
  args: { label: undefined, 'aria-label': 'Enable notifications' },
  play: async ({ canvasElement }) => {
    const sw = within(canvasElement).getByRole('switch')
    expectTouchTarget(sw.closest('label') as HTMLElement)
  },
}
