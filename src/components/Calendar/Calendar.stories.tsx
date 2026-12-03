import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import { Calendar } from './Calendar'

const TODAY = new Date(2026, 10, 22)

const meta = {
  title: 'Components/Calendar',
  component: Calendar,
  // Docs: Calendar.mdx (español) y Calendar.en.mdx (inglés); autodocs duplicaría la página.
  args: {
    locale: 'es-ES',
    today: TODAY,
    defaultValue: new Date(2026, 10, 25),
    previousMonthLabel: 'Mes anterior',
    nextMonthLabel: 'Mes siguiente',
    onChange: fn(),
  },
  argTypes: {
    locale: { control: 'text' },
    weekStartsOn: { control: 'inline-radio', options: [0, 1] },
    value: { control: false },
    defaultValue: { control: false },
    today: { control: false },
  },
  decorators: [(Story) => <div style={{ maxWidth: 360, padding: 16 }}><Story /></div>],
} satisfies Meta<typeof Calendar>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement, args }) => {
    const c = within(canvasElement)
    const grid = c.getByRole('grid', { name: /noviembre de 2026/i })
    await expect(within(grid).getAllByRole('columnheader')[0]).toHaveTextContent(/^L$/i)
    const selected = c.getByRole('button', { name: /\b25 de noviembre/ })
    await expect(selected.closest('td')).toHaveAttribute('aria-selected', 'true')
    await expect(c.getByRole('button', { name: /\b22 de noviembre/ })).toHaveAttribute('aria-current', 'date')
    const cell = selected.closest('td')!.getBoundingClientRect()
    await expect(cell.height).toBeGreaterThanOrEqual(48)
    await expect(cell.width).toBeGreaterThanOrEqual(44)
    await userEvent.click(c.getByRole('button', { name: /\b18 de noviembre/ }))
    await expect(args.onChange).toHaveBeenCalledWith(new Date(2026, 10, 18))
  },
}

export const Keyboard: Story = {
  play: async ({ canvasElement, args }) => {
    const c = within(canvasElement)
    c.getByRole('button', { name: /\b25 de noviembre/ }).focus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(c.getByRole('button', { name: /\b26 de noviembre/ })).toHaveFocus()
    await userEvent.keyboard('{ArrowDown}')
    await expect(c.getByRole('button', { name: /\b3 de diciembre/ })).toHaveFocus()
    await expect(c.getByRole('grid', { name: /diciembre de 2026/i })).toBeInTheDocument()
    await userEvent.keyboard('{PageUp}')
    await expect(c.getByRole('button', { name: /\b3 de noviembre/ })).toHaveFocus()
    await userEvent.keyboard('{Home}')
    await expect(c.getByRole('button', { name: /\b2 de noviembre/ })).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(args.onChange).toHaveBeenCalledWith(new Date(2026, 10, 2))
  },
}

export const WithLimits: Story = {
  args: { min: new Date(2026, 10, 5), isDateDisabled: (d: Date) => d.getDay() === 0 },
  play: async ({ canvasElement, args }) => {
    const c = within(canvasElement)
    const early = c.getByRole('button', { name: /\b3 de noviembre/ })
    await expect(early).toHaveAttribute('aria-disabled', 'true')
    await userEvent.click(early)
    await expect(args.onChange).not.toHaveBeenCalled()
  },
}
