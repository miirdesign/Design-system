import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import * as Icons from './icons';
import { iconNames } from './names';

const pascal = (s: string) => s.split('-').map((p) => p[0].toUpperCase() + p.slice(1)).join('');

const meta = {
  title: 'Foundations/Icons',
  parameters: { layout: 'padded' },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Gallery: Story = {
  render: () => (
    <ul
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(112px, 1fr))',
        gap: 'var(--space-200, 16px)',
        listStyle: 'none',
        margin: 0,
        padding: 0,
        color: 'var(--color-icon-default, currentColor)',
      }}
    >
      {iconNames.map((name) => {
        const Icon = (Icons as unknown as Record<string, (p: Icons.IconProps) => React.JSX.Element>)[`${pascal(name)}Icon`];
        return (
          <li key={name} style={{ display: 'grid', justifyItems: 'center', gap: 8 }}>
            <Icon />
            <span style={{ font: 'var(--font-caption, 12px sans-serif)', color: 'var(--color-text-secondary)' }}>{name}</span>
          </li>
        );
      })}
    </ul>
  ),
  play: async ({ canvasElement }) => {
    const svgs = canvasElement.querySelectorAll('svg');
    await expect(svgs.length).toBe(iconNames.length);
    svgs.forEach((svg) => {
      const r = svg.getBoundingClientRect();
      expect(r.width).toBe(24);
      expect(r.height).toBe(24);
      expect(svg.getAttribute('viewBox')).toBe('0 0 24 24');
    });
    await expect(within(canvasElement).getByText('calendar')).toBeVisible();
  },
};

export const WithTitle: Story = {
  render: () => <Icons.SearchIcon title="Buscar" />,
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('img', { name: 'Buscar' })).toBeVisible();
  },
};
