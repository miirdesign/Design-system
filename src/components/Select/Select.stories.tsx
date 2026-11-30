import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import { expectTouchTarget } from '../../test-utils/hit-area'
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
    expectTouchTarget(select)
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

/** The select is identical in every state: same width and a 48px field, only colours change. */
export const SameSizeInEveryState: Story = {
  decorators: [
    (Story) => (
      <div style={{ width: 320, display: 'grid', gap: 16 }}>
        <Story />
      </div>
    ),
  ],
  render: () => (
    <>
      <Select label="Default" aria-label="default" data-state="default" helper="Choose an option."><option>One</option></Select>
      <Select label="Invalid" data-state="invalid" invalid helper="Choose an option."><option>One</option></Select>
      <Select label="Disabled" data-state="disabled" disabled helper="Choose an option."><option>One</option></Select>
    </>
  ),
  play: async ({ canvasElement }) => {
    const selects = Array.from(canvasElement.querySelectorAll('select'))
    const rects = selects.map((s) => s.getBoundingClientRect())
    const rootRects = selects.map((s) => (s.parentElement as HTMLElement).parentElement!.getBoundingClientRect())
    for (const r of rects) {
      await expect([r.width, r.height]).toEqual([rects[0].width, 48])
    }
    for (const r of rootRects) await expect(r.height).toBe(rootRects[0].height)
    selects[0].focus()
    const focused = selects[0].getBoundingClientRect()
    await expect([focused.width, focused.height]).toEqual([rects[0].width, 48])
  },
}
