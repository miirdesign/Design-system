import {
  cloneElement,
  forwardRef,
  isValidElement,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
  type Ref,
} from 'react'
import { IconButton } from '../IconButton'
import styles from './Popover.module.css'

export type PopoverPlacement = 'bottom' | 'top'
export type PopoverAlign = 'start' | 'end'

type TriggerProps = {
  onClick?: (event: MouseEvent<HTMLElement>) => void
  ref?: Ref<HTMLElement>
  'aria-expanded'?: boolean
  'aria-controls'?: string
  'aria-haspopup'?: 'dialog'
}

export interface PopoverProps extends Omit<ComponentPropsWithoutRef<'div'>, 'title' | 'children'> {
  /** The element that opens the popover: a single focusable element, usually a `Button` or `IconButton`. */
  trigger: ReactElement<TriggerProps>
  /** Bold heading; it names the dialog (aria-labelledby). */
  title: ReactNode
  /** Body text or content. */
  children?: ReactNode
  /** Buttons at the bottom right (Figma: Actions), usually `Button size="sm"`. */
  actions?: ReactNode
  /** Opens below the trigger (default) or above it. */
  placement?: PopoverPlacement
  /** Aligns the popover with the start or the end edge of the trigger. */
  align?: PopoverAlign
  /** Controlled open state. */
  open?: boolean
  /** Initial state when uncontrolled. */
  defaultOpen?: boolean
  /** Called whenever the popover asks to open or close. */
  onOpenChange?: (open: boolean) => void
  /** Shows the close button (Figma: Show close). */
  showClose?: boolean
  /** Accessible name of the close button (localise it). */
  closeLabel?: string
}

const closeIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
    <path d="m6 6 12 12M18 6 6 18" />
  </svg>
)

export const Popover = forwardRef<HTMLDivElement, PopoverProps>(
  (
    {
      trigger,
      title,
      children,
      actions,
      placement = 'bottom',
      align = 'start',
      open: openProp,
      defaultOpen = false,
      onOpenChange,
      showClose = true,
      closeLabel = 'Close',
      className,
      ...rest
    },
    ref,
  ) => {
    const id = useId()
    const titleId = `${id}-title`
    const panelId = `${id}-panel`
    const [uncontrolled, setUncontrolled] = useState(defaultOpen)
    const open = openProp ?? uncontrolled
    const rootRef = useRef<HTMLSpanElement>(null)
    const panelRef = useRef<HTMLDivElement | null>(null)
    const triggerRef = useRef<HTMLElement | null>(null)

    const setOpen = useCallback(
      (next: boolean) => {
        if (openProp === undefined) setUncontrolled(next)
        onOpenChange?.(next)
      },
      [openProp, onOpenChange],
    )

    const close = useCallback(
      (returnFocus: boolean) => {
        setOpen(false)
        if (returnFocus) triggerRef.current?.focus()
      },
      [setOpen],
    )

    // Move focus into the dialog when it opens.
    useEffect(() => {
      if (open) panelRef.current?.focus()
    }, [open])

    // Escape and clicks outside close it.
    useEffect(() => {
      if (!open) return
      const onKey = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          event.preventDefault()
          close(true)
        }
      }
      const onPointer = (event: PointerEvent) => {
        if (rootRef.current && !rootRef.current.contains(event.target as Node)) close(false)
      }
      document.addEventListener('keydown', onKey)
      document.addEventListener('pointerdown', onPointer)
      return () => {
        document.removeEventListener('keydown', onKey)
        document.removeEventListener('pointerdown', onPointer)
      }
    }, [open, close])

    const setPanelRef = (node: HTMLDivElement | null) => {
      panelRef.current = node
      if (typeof ref === 'function') ref(node)
      else if (ref) ref.current = node
    }

    const triggerElement = isValidElement(trigger)
      ? cloneElement(trigger, {
          ref: (node: HTMLElement | null) => {
            triggerRef.current = node
            // Keep the trigger's own ref working (React 19 passes ref as a prop).
            const own = trigger.props.ref
            if (typeof own === 'function') own(node)
            else if (own) (own as { current: HTMLElement | null }).current = node
          },
          'aria-expanded': open,
          'aria-controls': open ? panelId : undefined,
          'aria-haspopup': 'dialog',
          onClick: (event: MouseEvent<HTMLElement>) => {
            trigger.props.onClick?.(event)
            if (!event.defaultPrevented) setOpen(!open)
          },
        })
      : trigger

    return (
      <span ref={rootRef} className={styles.root}>
        {triggerElement}
        {open ? (
          <div
            {...rest}
            ref={setPanelRef}
            id={panelId}
            role="dialog"
            aria-labelledby={titleId}
            tabIndex={-1}
            className={[styles.panel, styles[placement], styles[align], className].filter(Boolean).join(' ')}
          >
            <div className={styles.header}>
              <p id={titleId} className={styles.title}>
                {title}
              </p>
              {showClose ? (
                <IconButton variant="ghost" size="sm" aria-label={closeLabel} icon={closeIcon} onClick={() => close(true)} />
              ) : null}
            </div>
            {children ? <div className={styles.body}>{children}</div> : null}
            {actions ? <div className={styles.actions}>{actions}</div> : null}
          </div>
        ) : null}
      </span>
    )
  },
)
Popover.displayName = 'Popover'
