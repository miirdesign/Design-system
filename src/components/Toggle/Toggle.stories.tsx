import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import { expectTouchTarget } from '../../test-utils/hit-area'
import { Toggle } from './Toggle'

const meta = {
  title: 'Components/Toggle',
  component: Toggle,
  // Docs: <Name>.mdx (español) y <Name>.en.mdx (inglés); autodocs duplicaría la página.
  args: { label: 'Notificaciones', onChange: fn() },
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
    await userEvent.click(within(canvasElement).getByText('Notificaciones'))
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
  args: { label: 'Enviarme notificaciones por correo sobre la actividad de los proyectos que sigo, incluidas menciones y respuestas' },
  decorators: [(Story) => <div style={{ maxWidth: '20rem' }}><Story /></div>],
}

export const WithoutLabel: Story = {
  args: { label: undefined, 'aria-label': 'Activar notificaciones' },
  play: async ({ canvasElement }) => {
    const sw = within(canvasElement).getByRole('switch')
    expectTouchTarget(sw.closest('label') as HTMLElement)
  },
}
