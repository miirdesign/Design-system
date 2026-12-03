import {
  forwardRef,
  useEffect,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from 'react'
import styles from './Toast.module.css'

export type ToastStatus = 'default' | 'success' | 'danger'

export interface ToastProps extends ComponentPropsWithoutRef<'div'> {
  /** Status (Figma: Status). danger uses role="alert" so it is announced at once. */
  status?: ToastStatus
  /** Short message (Figma: Message). */
  children: ReactNode
  /** Text of the action button (Figma: Action label), e.g. "Deshacer". */
  actionLabel?: string
  /** Called when the action is pressed. The action shows only when both actionLabel and onAction are set. */
  onAction?: () => void
  /** Called by the close button and, with `duration`, when the time runs out. */
  onClose?: () => void
  /** Accessible name of the close button (localise it). */
  closeLabel?: string
  /** Milliseconds before it closes itself. Paused while hovered or focused. Leave it out when the toast has an action. */
  duration?: number
}

const icons: Record<ToastStatus, ReactNode> = {
  default: (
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

/** Short, temporary message about an action the user just did. Based on Material snackbar and Carbon toast. */
export const Toast = forwardRef<HTMLDivElement, ToastProps>(
  (
    {
      status = 'default',
      children,
      actionLabel,
      onAction,
      onClose,
      closeLabel = 'Close',
      duration,
      className,
      onMouseEnter,
      onMouseLeave,
      onFocus,
      onBlur,
      ...rest
    },
    ref,
  ) => {
    const [paused, setPaused] = useState(false)
    const onCloseRef = useRef(onClose)
    onCloseRef.current = onClose

    useEffect(() => {
      if (!duration || paused) return
      const timer = window.setTimeout(() => onCloseRef.current?.(), duration)
      return () => window.clearTimeout(timer)
    }, [duration, paused])

    return (
      <div
        ref={ref}
        role={status === 'danger' ? 'alert' : 'status'}
        className={[styles.root, className].filter(Boolean).join(' ')}
        onMouseEnter={(e) => {
          onMouseEnter?.(e)
          setPaused(true)
        }}
        onMouseLeave={(e) => {
          onMouseLeave?.(e)
          setPaused(false)
        }}
        onFocus={(e) => {
          onFocus?.(e)
          setPaused(true)
        }}
        onBlur={(e) => {
          onBlur?.(e)
          if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false)
        }}
        {...rest}
      >
        <span className={styles.icon} aria-hidden="true">
          {icons[status]}
        </span>
        <p className={`${styles.message} text-body-s-regular`}>{children}</p>
        {actionLabel && onAction ? (
          <button type="button" className={`${styles.action} text-body-s-bold`} onClick={onAction}>
            {actionLabel}
          </button>
        ) : null}
        {onClose ? (
          <button type="button" className={styles.close} aria-label={closeLabel} onClick={onClose}>
            {closeIcon}
          </button>
        ) : null}
      </div>
    )
  },
)
Toast.displayName = 'Toast'

export interface ToastRegionProps extends ComponentPropsWithoutRef<'div'> {
  /** Name of the region, e.g. "Notificaciones". */
  'aria-label'?: string
  children?: ReactNode
}

/**
 * Fixed area at the bottom of the screen where toasts appear, newest last.
 * Render it once and keep it mounted so screen readers announce the toasts added to it.
 */
export const ToastRegion = forwardRef<HTMLDivElement, ToastRegionProps>(
  ({ className, children, 'aria-label': label = 'Notifications', ...rest }, ref) => (
    <div ref={ref} role="region" aria-label={label} className={[styles.region, className].filter(Boolean).join(' ')} {...rest}>
      {children}
    </div>
  ),
)
ToastRegion.displayName = 'ToastRegion'
