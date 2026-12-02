import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import styles from './Banner.module.css'

export type BannerStatus = 'info' | 'warning' | 'danger' | 'brand'

export interface BannerProps extends ComponentPropsWithoutRef<'div'> {
  /** Status (Figma: Status). danger and warning use role="alert"; info and brand use role="status". */
  status?: BannerStatus
  /** One-line message. */
  children: ReactNode
  /** Optional link after the message (Figma: Action), usually a `TextLink`. */
  action?: ReactNode
}

const icons: Record<BannerStatus, ReactNode> = {
  info: (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="10" cy="10" r="8" />
      <path d="M10 9v5M10 6.2v.1" />
    </svg>
  ),
  brand: (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="10" cy="10" r="8" />
      <path d="M10 9v5M10 6.2v.1" />
    </svg>
  ),
  warning: (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 2.8 18 16.5H2z" />
      <path d="M10 8v4M10 14.3v.1" />
    </svg>
  ),
  danger: (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="10" cy="10" r="8" />
      <path d="M10 5.8v5M10 13.8v.1" />
    </svg>
  ),
}

export const Banner = forwardRef<HTMLDivElement, BannerProps>(
  ({ status = 'info', children, action, className, role, ...rest }, ref) => {
    const defaultRole = status === 'danger' || status === 'warning' ? 'alert' : 'status'
    return (
      <div
        ref={ref}
        role={role ?? defaultRole}
        className={[styles.root, styles[status], className].filter(Boolean).join(' ')}
        {...rest}
      >
        <span className={styles.icon} aria-hidden="true">
          {icons[status]}
        </span>
        <span className={styles.message}>{children}</span>
        {action ? <span className={styles.action}>{action}</span> : null}
      </div>
    )
  },
)
Banner.displayName = 'Banner'
