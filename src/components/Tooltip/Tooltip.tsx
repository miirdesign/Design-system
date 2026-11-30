import {
  cloneElement,
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type ReactElement,
  type ReactNode,
} from 'react'
import styles from './Tooltip.module.css'

export type TooltipPlacement = 'top' | 'bottom' | 'left' | 'right'

export interface TooltipProps extends Omit<ComponentPropsWithoutRef<'span'>, 'content'> {
  /** Short, non-essential text. Never put interactive content here. */
  content: ReactNode
  /** Side of the trigger where the tooltip appears. */
  placement?: TooltipPlacement
  /** Delay in ms before opening on hover (keyboard focus opens immediately). */
  openDelay?: number
  /** The trigger element. It receives `aria-describedby` while the tooltip is shown. */
  children: ReactElement<{ 'aria-describedby'?: string }>
}

const HOVER_DELAY_MS = 200 // matches --motion-duration-base

export const Tooltip = forwardRef<HTMLSpanElement, TooltipProps>(
  (
    {
      content,
      placement = 'top',
      openDelay = HOVER_DELAY_MS,
      children,
      className,
      onMouseEnter,
      onMouseLeave,
      onFocus,
      onBlur,
      ...rest
    },
    ref,
  ) => {
    const id = useId()
    const [open, setOpen] = useState(false)
    const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

    const clear = useCallback(() => {
      clearTimeout(timer.current)
    }, [])
    const show = useCallback(
      (delay: number) => {
        clear()
        if (delay <= 0) setOpen(true)
        else timer.current = setTimeout(() => setOpen(true), delay)
      },
      [clear],
    )
    const hide = useCallback(() => {
      clear()
      setOpen(false)
    }, [clear])

    useEffect(() => clear, [clear])

    // WCAG 1.4.13 dismissible: Esc closes without moving focus or pointer.
    useEffect(() => {
      if (!open) return
      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') hide()
      }
      document.addEventListener('keydown', onKey)
      return () => document.removeEventListener('keydown', onKey)
    }, [open, hide])

    const existing = children.props['aria-describedby']
    const describedBy = open ? [existing, id].filter(Boolean).join(' ') : existing

    return (
      <span
        ref={ref}
        className={[styles.root, className].filter(Boolean).join(' ')}
        onMouseEnter={(e) => {
          onMouseEnter?.(e)
          show(openDelay)
        }}
        onMouseLeave={(e) => {
          onMouseLeave?.(e)
          hide()
        }}
        onFocus={(e) => {
          onFocus?.(e)
          show(0)
        }}
        onBlur={(e) => {
          onBlur?.(e)
          hide()
        }}
        {...rest}
      >
        {cloneElement(children, { 'aria-describedby': describedBy || undefined })}
        {open && (
          <span className={[styles.popup, styles[placement]].join(' ')}>
            <span id={id} role="tooltip" className={styles.bubble}>
              {content}
            </span>
            <span className={styles.arrow} aria-hidden="true" />
          </span>
        )}
      </span>
    )
  },
)
Tooltip.displayName = 'Tooltip'
