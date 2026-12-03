import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useRef,
  type ComponentPropsWithoutRef,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from 'react'
import { IconButton } from '../IconButton'
import styles from './Drawer.module.css'

export type DrawerSide = 'right' | 'left'

export interface DrawerProps extends Omit<ComponentPropsWithoutRef<'dialog'>, 'title' | 'open' | 'onClose'> {
  /** Whether the drawer is shown. It opens as a modal `<dialog>`: the rest of the page becomes inert. */
  open: boolean
  /** Called when the drawer asks to close: close button, Escape or a click on the backdrop. */
  onClose: () => void
  /** Heading; it names the dialog (aria-labelledby). */
  title: ReactNode
  /** Content. The body scrolls when it does not fit. */
  children?: ReactNode
  /** Footer buttons (Figma: Actions), usually a secondary and a primary `Button`. */
  actions?: ReactNode
  /** Edge it slides in from (Figma: Side). */
  side?: DrawerSide
  /** Close when the backdrop is clicked. Turn it off when closing could lose unsaved data. */
  closeOnBackdrop?: boolean
  /** Accessible name of the close button (localise it). */
  closeLabel?: string
}

const closeIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
    <path d="m6 6 12 12M18 6 6 18" />
  </svg>
)

export const Drawer = forwardRef<HTMLDialogElement, DrawerProps>(
  (
    {
      open,
      onClose,
      title,
      children,
      actions,
      side = 'right',
      closeOnBackdrop = true,
      closeLabel = 'Close',
      className,
      onClick,
      onKeyDown,
      ...rest
    },
    forwardedRef,
  ) => {
    const titleId = `${useId()}-title`
    const dialogRef = useRef<HTMLDialogElement | null>(null)

    const setRef = useCallback(
      (node: HTMLDialogElement | null) => {
        dialogRef.current = node
        if (typeof forwardedRef === 'function') forwardedRef(node)
        else if (forwardedRef) forwardedRef.current = node
      },
      [forwardedRef],
    )

    // Sync the prop with the native dialog. showModal() traps focus and makes the page inert;
    // close() returns focus to the element that opened it.
    useEffect(() => {
      const dialog = dialogRef.current
      if (!dialog) return
      if (open && !dialog.open) dialog.showModal()
      if (!open && dialog.open) dialog.close()
    }, [open])

    // Escape fires "cancel": let the parent decide by calling onClose.
    useEffect(() => {
      const dialog = dialogRef.current
      if (!dialog) return
      const onCancel = (event: Event) => {
        event.preventDefault()
        onClose()
      }
      dialog.addEventListener('cancel', onCancel)
      return () => dialog.removeEventListener('cancel', onCancel)
    }, [onClose])

    const handleClick = (event: MouseEvent<HTMLDialogElement>) => {
      onClick?.(event)
      // A click on the dialog element itself (not its content) is a click on the backdrop.
      if (closeOnBackdrop && event.target === event.currentTarget) onClose()
    }

    const handleKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
      onKeyDown?.(event)
      // Handled here too (not only via "cancel") so the parent always controls closing.
      if (!event.defaultPrevented && event.key === 'Escape') {
        event.preventDefault()
        onClose()
      }
    }

    return (
      <dialog
        {...rest}
        ref={setRef}
        aria-labelledby={titleId}
        className={[styles.root, styles[side], className].filter(Boolean).join(' ')}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
      >
        <div className={styles.panel}>
          <div className={styles.header}>
            <h2 id={titleId} className={styles.title}>
              {title}
            </h2>
            <IconButton variant="ghost" size="md" aria-label={closeLabel} icon={closeIcon} onClick={onClose} />
          </div>
          <div className={styles.body}>{children}</div>
          {actions ? <div className={styles.actions}>{actions}</div> : null}
        </div>
      </dialog>
    )
  },
)
Drawer.displayName = 'Drawer'
