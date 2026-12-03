import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import { expectTouchTarget } from '../../test-utils/hit-area'
import { SegmentedControl } from './SegmentedControl'

const OPTIONS = [
  { value: 'day', label: 'Día' },
  { value: 'week', label: 'Semana' },
  { value: 'month', label: 'Mes' },
  { value: 'year', label: 'Año' },
]

const meta = {
  title: 'Components/SegmentedControl',
  component: SegmentedControl,
  // Docs: SegmentedControl.mdx (español) y SegmentedControl.en.mdx (inglés); autodocs duplicaría la página.
  args: { options: OPTIONS, 'aria-label': 'Periodo', onValueChange: fn() },
  argTypes: {
    options: { control: 'object', description: 'Two to five options.' },
    value: { control: 'select', options: OPTIONS.map((o) => o.value), description: 'Selected value (controlled).' },
    disabled: { control: 'boolean', description: 'Disables every option.' },
  },
  decorators: [(Story) => <div style={{ maxWidth: 360, padding: 8 }}><Story /></div>],
} satisfies Meta<typeof SegmentedControl>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement, args }) => {
    const c = within(canvasElement)
    await expect(c.getByRole('radiogroup', { name: 'Periodo' })).toBeInTheDocument()
    await expect(c.getByRole('radio', { name: 'Día' })).toBeChecked()
    expectTouchTarget(c.getByText('Semana').closest('label') as HTMLElement)
    await userEvent.click(c.getByText('Semana'))
    await expect(c.getByRole('radio', { name: 'Semana' })).toBeChecked()
    await expect(args.onValueChange).toHaveBeenCalledWith('week')
  },
}

export const Keyboard: Story = {
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    await userEvent.tab()
    await expect(c.getByRole('radio', { name: 'Día' })).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(c.getByRole('radio', { name: 'Semana' })).toBeChecked()
  },
}

export const TwoOptions: Story = { args: { options: [{ value: 'list', label: 'Lista' }, { value: 'grid', label: 'Cuadrícula' }], 'aria-label': 'Vista' } }

export const DisabledOption: Story = { args: { options: [...OPTIONS.slice(0, 3), { value: 'year', label: 'Año', disabled: true }] } }

export const Disabled: Story = {
  args: { disabled: true },
  parameters: {
    // Disabled controls are exempt from WCAG 1.4.3 (inactive UI component).
    a11y: { config: { rules: [{ id: 'color-contrast', enabled: false }] } },
  },
}

function Controlled() {
  const [v, setV] = useState('month')
  return (
    <>
      <SegmentedControl aria-label="Periodo" options={OPTIONS} value={v} onValueChange={setV} />
      <p data-testid="out">{v}</p>
    </>
  )
}

export const ControlledValue: Story = {
  render: () => <Controlled />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    await expect(c.getByRole('radio', { name: 'Mes' })).toBeChecked()
    await userEvent.click(c.getByText('Año'))
    await expect(c.getByTestId('out')).toHaveTextContent('year')
  },
}
