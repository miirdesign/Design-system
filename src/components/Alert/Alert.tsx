import {
  forwardRef,
  useState,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from 'react'
import { IconButton } from '../IconButton'
import styles from './Alert.module.css'

export type AlertStatus = 'info' | 'success' | 'warning' | 'danger'

export interface AlertProps extends Omit<ComponentPropsWithoutRef<'div'>, 'title'> {
  /** Status. danger and warning use role="alert"; info and success use role="status". */
  status?: AlertStatus
  /** Bold heading of the alert. */
  title?: ReactNode
  /** Description text. */
  children?: ReactNode
  /** Link below the description (Figma: Link), usually a `TextLink` with `size="S"` to the details or the fix. */
  action?: ReactNode
  /** Shows a close button. */
  dismissible?: boolean
  /** Called when the close button is pressed; the alert then hides itself. */
  onDismiss?: () => void
  /** Accessible name of the close button (localise it). */
  dismissLabel?: string
}

const icons: Record<AlertStatus, ReactNode> = {
  info: (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="10" cy="10" r="8" />
      <path d="M10 9v5M10 6.2v.1" />
    </svg>
  ),
  success: (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="10" cy="10" r="8" />
      <path d="m6.5 10.2 2.4 2.4 4.6-4.9" />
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

const closeIcon = (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
    <path d="m5 5 10 10M15 5 5 15" />
  </svg>
)

export const Alert = forwardRef<HTMLDivElement, AlertProps>(
  (
    {
      status = 'info',
      title,
      children,
      action,
      dismissible = false,
      onDismiss,
      dismissLabel = 'Dismiss',
      className,
      role,
      ...rest
    },
    ref,
  ) => {
    const [open, setOpen] = useState(true)
    if (!open) return null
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
        <div className={styles.text}>
          {title ? <p className={styles.title}>{title}</p> : null}
          {children ? <div className={styles.description}>{children}</div> : null}
          {action ? <div className={styles.action}>{action}</div> : null}
        </div>
        {dismissible ? (
          <IconButton
            variant="ghost"
            size="sm"
            className={styles.close}
            aria-label={dismissLabel}
            icon={closeIcon}
            onClick={() => {
              setOpen(false)
              onDismiss?.()
            }}
          />
        ) : null}
      </div>
    )
  },
)
Alert.displayName = 'Alert'
