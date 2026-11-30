import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import styles from './Badge.module.css'

export type BadgeStatus = 'neutral' | 'brand' | 'success' | 'warning' | 'danger' | 'info'
export type BadgeSize = 'sm' | 'md'

export interface BadgeProps extends ComponentPropsWithoutRef<'span'> {
  /** Semantic status; sets colors and the default icon. */
  status?: BadgeStatus
  /** `md` is 24px tall, `sm` is 20px tall. */
  size?: BadgeSize
  /** Show the decorative status icon. */
  showIcon?: boolean
  /** Short text label. The text carries the meaning. */
  children?: ReactNode
}

const iconProps = {
  viewBox: '0 0 16 16',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: false,
  className: undefined,
} as const

function StatusIcon({ status, className }: { status: BadgeStatus; className: string }) {
  const p = { ...iconProps, className }
  switch (status) {
    case 'success':
      return (
        <svg {...p}>
          <circle cx="8" cy="8" r="6.5" />
          <path d="M5.2 8.2l2 2 3.6-4" />
        </svg>
      )
    case 'warning':
      return (
        <svg {...p}>
          <path d="M8 2l6.3 11H1.7z" />
          <path d="M8 6.5v3M8 11.6v.1" />
        </svg>
      )
    case 'danger':
      return (
        <svg {...p}>
          <circle cx="8" cy="8" r="6.5" />
          <path d="M5.8 5.8l4.4 4.4M10.2 5.8l-4.4 4.4" />
        </svg>
      )
    case 'brand':
      return (
        <svg {...p}>
          <path d="M8 1.8l1.8 3.7 4 .6-2.9 2.8.7 4L8 11l-3.6 1.9.7-4L2.2 6.1l4-.6z" />
        </svg>
      )
    default:
      return (
        <svg {...p}>
          <circle cx="8" cy="8" r="6.5" />
          <path d="M8 7.2v4M8 4.9v.1" />
        </svg>
      )
  }
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ status = 'neutral', size = 'md', showIcon = true, className, children, ...rest }, ref) => (
    <span
      ref={ref}
      className={[styles.root, styles[status], styles[size], className].filter(Boolean).join(' ')}
      {...rest}
    >
      {showIcon && <StatusIcon status={status} className={styles.icon} />}
      {children}
    </span>
  ),
)
Badge.displayName = 'Badge'
