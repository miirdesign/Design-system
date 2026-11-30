import type { ReactNode } from 'react'

/**
 * Variant table for component guidelines in MDX: live example, name and when to use it.
 * Storybook MDX does not render Markdown tables (no GFM), so guidelines use this instead.
 */

export interface VariantRow {
  /** Prop value, shown as code: `primary`. */
  name: string
  /** The component rendered with that variant. */
  example: ReactNode
  /** When to use it. */
  use: ReactNode
}

const labels = {
  es: { example: 'Ejemplo', variant: 'Variante', use: 'Cuándo usarla' },
  en: { example: 'Example', variant: 'Variant', use: 'Use it for' },
}

const cell: React.CSSProperties = {
  padding: 'var(--space-3) var(--space-4)',
  borderBottom: '1px solid var(--color-border-default)',
  textAlign: 'left',
  verticalAlign: 'middle',
}

export function VariantTable({ rows, lang = 'es' }: { rows: VariantRow[]; lang?: 'es' | 'en' }) {
  const t = labels[lang]
  return (
    <table
      style={{
        width: '100%',
        borderCollapse: 'collapse',
        margin: 'var(--space-4) 0 var(--space-6)',
        fontFamily: 'var(--font-family-body)',
        fontSize: 'var(--font-size-14)',
        color: 'var(--color-text-primary)',
      }}
    >
      <thead>
        <tr style={{ color: 'var(--color-text-secondary)' }}>
          <th style={{ ...cell, width: '12rem' }}>{t.example}</th>
          <th style={{ ...cell, width: '8rem' }}>{t.variant}</th>
          <th style={cell}>{t.use}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.name}>
            <td style={cell}>{row.example}</td>
            <td style={cell}>
              <code>{row.name}</code>
            </td>
            <td style={cell}>{row.use}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
