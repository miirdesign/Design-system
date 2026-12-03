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
import styles from './Modal.module.css'

export interface ModalProps extends Omit<ComponentPropsWithoutRef<'dialog'>, 'title' | 'open' | 'onClose'> {
  /** Whether the modal is shown. It opens as a modal `<dialog>`: the rest of the page becomes inert. */
  open: boolean
  /** Called when the modal asks to close: close button, Escape or a click on the backdrop. */
  onClose: () => void
  /** Heading (Figma: Title), Heading H4; it names the dialog. */
  title: ReactNode
  /** Message (Figma: Body). It describes the dialog when it is plain text. */
  children?: ReactNode
  /** Footer buttons (Figma: Footer): the secondary first, the main action last. */
  actions?: ReactNode
  /** Close on a click on the backdrop. Turn it off for confirmations, so a stray tap does not dismiss them. */
  closeOnBackdrop?: boolean
  /** Shows the close button in the header. */
  showClose?: boolean
  /** Accessible name of the close button (localise it). */
  closeLabel?: string
}

const closeIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
    <path d="m6 6 12 12M18 6 6 18" />
  </svg>
)

/** Asks for a decision or shows critical information above the page. Based on Carbon and Atlassian modals. */
export const Modal = forwardRef<HTMLDialogElement, ModalProps>(
  (
    {
      open,
      onClose,
      title,
      children,
      actions,
      closeOnBackdrop = true,
      showClose = true,
      closeLabel = 'Close',
      className,
      onClick,
      onKeyDown,
      ...rest
    },
    forwardedRef,
  ) => {
    const id = useId()
    const titleId = `${id}-title`
    const bodyId = `${id}-body`
    const dialogRef = useRef<HTMLDialogElement | null>(null)

    const setRef = useCallback(
      (node: HTMLDialogElement | null) => {
        dialogRef.current = node
        if (typeof forwardedRef === 'function') forwardedRef(node)
        else if (forwardedRef) forwardedRef.current = node
      },
      [forwardedRef],
    )

    useEffect(() => {
      const dialog = dialogRef.current
      if (!dialog) return
      if (open && !dialog.open) dialog.showModal()
      if (!open && dialog.open) dialog.close()
    }, [open])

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
      if (closeOnBackdrop && event.target === event.currentTarget) onClose()
    }

    const handleKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
      onKeyDown?.(event)
      if (!event.defaultPrevented && event.key === 'Escape') {
        event.preventDefault()
        onClose()
      }
    }

    const textBody = typeof children === 'string'
    return (
      <dialog
        {...rest}
        ref={setRef}
        aria-labelledby={titleId}
        aria-describedby={textBody ? bodyId : undefined}
        className={[styles.root, className].filter(Boolean).join(' ')}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
      >
        <div className={styles.panel}>
          <div className={styles.header}>
            <h2 id={titleId} className={`${styles.title} text-heading-h4`}>
              {title}
            </h2>
            {showClose ? <IconButton variant="ghost" size="md" aria-label={closeLabel} icon={closeIcon} onClick={onClose} /> : null}
          </div>
          {children != null ? (
            <div id={bodyId} className={`${styles.body} text-body-m-regular`}>
              {children}
            </div>
          ) : null}
          {actions ? <div className={styles.actions}>{actions}</div> : null}
        </div>
      </dialog>
    )
  },
)
Modal.displayName = 'Modal'
