import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fireEvent, fn, within } from 'storybook/test'
import { SunIcon } from '../../icons'
import { expectTouchTarget } from '../../test-utils/hit-area'
import { RangeSlider, Slider } from './Slider'

const meta = {
  title: 'Components/Slider',
  component: Slider,
  // Docs: Slider.mdx (español) y Slider.en.mdx (inglés); autodocs duplicaría la página.
  args: { label: 'Volumen', defaultValue: 60, onValueChange: fn() },
  argTypes: {
    label: { control: 'text', description: 'Visible label.' },
    min: { control: 'number', description: 'Lowest value.' },
    max: { control: 'number', description: 'Highest value.' },
    step: { control: 'number', description: 'Step between values.' },
    ticks: { control: 'boolean', description: 'A dot per step (discrete).' },
    showValue: { control: 'boolean', description: 'Current value next to the label.' },
    showMinMax: { control: 'boolean', description: 'Min and max under the track.' },
    showValueLabel: { control: 'boolean', description: 'Bubble with the value while dragging.' },
    disabled: { control: 'boolean', description: 'Disables the slider.' },
  },
  decorators: [(Story) => <div style={{ maxWidth: 360, paddingTop: 40 }}><Story /></div>],
} satisfies Meta<typeof Slider>

export default meta
type Story = StoryObj<typeof meta>

export const Continuous: Story = {
  play: async ({ canvasElement, args }) => {
    const c = within(canvasElement)
    const input = c.getByRole('slider', { name: 'Volumen' })
    await expect(input).toHaveValue('60')
    expectTouchTarget(input)
    // Keyboard on range inputs is native browser behaviour; the test sets the value the way it ends up.
    fireEvent.change(input, { target: { value: '61' } })
    await expect(input).toHaveValue('61')
    await expect(args.onValueChange).toHaveBeenLastCalledWith(61)
    await expect(c.getByText('61')).toBeInTheDocument()
  },
}

export const Discrete: Story = {
  args: { step: 10, ticks: true, defaultValue: 40 },
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('slider')
    fireEvent.change(input, { target: { value: '50' } })
    await expect(input).toHaveValue('50')
    await expect(canvasElement.querySelectorAll('[class*="tick"]').length).toBeGreaterThan(10)
  },
}

export const WithIcons: Story = {
  args: { label: 'Brillo', startIcon: <SunIcon width={16} height={16} />, endIcon: <SunIcon />, showMinMax: false },
}

export const FormattedValue: Story = {
  args: { label: 'Opacidad', formatValue: (v: number) => `${v} %` },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('slider')).toHaveAttribute('aria-valuetext', '60 %')
  },
}

export const ValueLabelWhileDragging: Story = {
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('slider')
    fireEvent.pointerDown(input)
    await expect(canvasElement.querySelector('[class*="bubble"]')).toHaveTextContent('60')
    fireEvent.pointerUp(input)
    await expect(canvasElement.querySelector('[class*="bubble"]')).toBeNull()
  },
}

export const Disabled: Story = {
  args: { disabled: true },
  parameters: {
    // Disabled controls are exempt from WCAG 1.4.3 (inactive UI component). axe still flags the
    // value and min/max texts (text-disabled), so the rule is skipped for this story only.
    a11y: { config: { rules: [{ id: 'color-contrast', enabled: false }] } },
  },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('slider')).toBeDisabled()
  },
}

function Controlled() {
  const [v, setV] = useState(30)
  return (
    <>
      <Slider label="Controlado" value={v} onValueChange={setV} />
      <p data-testid="out">Valor: {v}</p>
    </>
  )
}

export const ControlledValue: Story = {
  render: () => <Controlled />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    fireEvent.change(c.getByRole('slider'), { target: { value: '100' } })
    await expect(c.getByTestId('out')).toHaveTextContent('Valor: 100')
  },
}

export const Range: Story = {
  render: () => <RangeSlider label="Precio" defaultValue={[20, 80]} thumbLabels={['mínimo', 'máximo']} formatValue={(v) => `${v} €`} />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    const lo = c.getByRole('slider', { name: 'Precio, mínimo' })
    const hi = c.getByRole('slider', { name: 'Precio, máximo' })
    await expect(c.getByText('20 € – 80 €')).toBeInTheDocument()
    fireEvent.change(hi, { target: { value: '0' } })
    // The upper thumb cannot go below the lower one.
    await expect(hi).toHaveValue('20')
    fireEvent.change(lo, { target: { value: '100' } })
    await expect(lo).toHaveValue('20')
  },
}

export const RangeDiscrete: Story = {
  render: () => <RangeSlider label="Horario" min={8} max={20} step={1} ticks defaultValue={[9, 17]} thumbLabels={['inicio', 'fin']} formatValue={(v) => `${v}:00`} />,
}
