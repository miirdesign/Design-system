import type { ReactNode } from 'react'

/**
 * Do / Don't pairs for component guidelines in MDX.
 * Each pane renders live components, so the example always matches the current component.
 */

const grid: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(16rem, 1fr))',
  gap: 'var(--space-4)',
  margin: 'var(--space-4) 0 var(--space-6)',
}

export function DoDont({ children }: { children: ReactNode }) {
  return <div style={grid}>{children}</div>
}

type Lang = 'es' | 'en'

const labels = {
  es: { do: 'Sí:', dont: 'No:' },
  en: { do: 'Do:', dont: "Don't:" },
}

interface PaneProps {
  children: ReactNode
  caption: ReactNode
  /** Language of the Do / Don't label. Spanish by default. */
  lang?: Lang
}

function Pane({ kind, children, caption, lang = 'es' }: PaneProps & { kind: 'do' | 'dont' }) {
  const isDo = kind === 'do'
  const accent = isDo ? 'var(--color-success-fg)' : 'var(--color-danger-fg)'
  return (
    <figure style={{ margin: 0, display: 'flex', flexDirection: 'column' }}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 'var(--space-3)',
          minHeight: '8rem',
          padding: 'var(--space-5)',
          background: 'var(--color-bg-surface)',
          border: '1px solid var(--color-border-default)',
          borderBottom: `3px solid ${accent}`,
          borderRadius: 'var(--radius-md) var(--radius-md) 0 0',
        }}
      >
        {children}
      </div>
      <figcaption
        style={{
          paddingTop: 'var(--space-2)',
          fontFamily: 'var(--font-family-body)',
          fontSize: 'var(--font-size-14)',
          color: 'var(--color-text-secondary)',
        }}
      >
        <strong style={{ color: isDo ? 'var(--color-success-text)' : 'var(--color-danger-text)' }}>
          {labels[lang][kind]}
        </strong>{' '}
        {caption}
      </figcaption>
    </figure>
  )
}

export const Do = (props: PaneProps) => <Pane kind="do" {...props} />
export const Dont = (props: PaneProps) => <Pane kind="dont" {...props} />
