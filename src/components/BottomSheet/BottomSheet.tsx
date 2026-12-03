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
import { Button } from '../Button'
import { IconButton } from '../IconButton'
import styles from './BottomSheet.module.css'

export interface BottomSheetProps extends Omit<ComponentPropsWithoutRef<'dialog'>, 'title' | 'open' | 'onClose'> {
  /** Whether the sheet is shown. It opens as a modal `<dialog>`: the rest of the page becomes inert. */
  open: boolean
  /** Called when the sheet asks to close: close button, cancel button, Escape or a click on the backdrop. */
  onClose: () => void
  /** Heading; it names the dialog (aria-labelledby). */
  title: ReactNode
  /** Content, usually `BottomSheetAction` rows. Scrolls when it does not fit. */
  children?: ReactNode
  /** Text of the full-width cancel button at the bottom (Figma: Cancel). Leave it out to hide the button. */
  cancelLabel?: string
  /** Close when the backdrop is clicked. */
  closeOnBackdrop?: boolean
  /** Accessible name of the close button (localise it). */
  closeLabel?: string
}

const closeIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
    <path d="m6 6 12 12M18 6 6 18" />
  </svg>
)

/** Panel that slides up from the bottom with actions or short content. Based on Material bottom sheets and iOS action sheets. */
export const BottomSheet = forwardRef<HTMLDialogElement, BottomSheetProps>(
  (
    {
      open,
      onClose,
      title,
      children,
      cancelLabel,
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

    // showModal() traps focus and makes the page inert; close() returns focus to the trigger.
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

    return (
      <dialog
        {...rest}
        ref={setRef}
        aria-labelledby={titleId}
        className={[styles.root, className].filter(Boolean).join(' ')}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
      >
        <div className={styles.panel}>
          <div className={styles.handle} aria-hidden="true" />
          <div className={styles.header}>
            <h2 id={titleId} className={`${styles.title} text-heading-h5`}>
              {title}
            </h2>
            <IconButton variant="ghost" size="md" aria-label={closeLabel} icon={closeIcon} onClick={onClose} />
          </div>
          <div className={styles.body}>{children}</div>
          {cancelLabel ? (
            <Button variant="secondary" fullWidth onClick={onClose}>
              {cancelLabel}
            </Button>
          ) : null}
        </div>
      </dialog>
    )
  },
)
BottomSheet.displayName = 'BottomSheet'

export interface BottomSheetActionProps extends ComponentPropsWithoutRef<'button'> {
  /** 24px icon before the label. */
  icon?: ReactNode
  children: ReactNode
}

/** One action row of a bottom sheet (Figma: Action). */
export const BottomSheetAction = forwardRef<HTMLButtonElement, BottomSheetActionProps>(
  ({ icon, children, className, type = 'button', ...rest }, ref) => (
    <button ref={ref} type={type} className={[styles.action, className].filter(Boolean).join(' ')} {...rest}>
      {icon ? (
        <span className={styles.actionIcon} aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <span className="text-body-m-medium">{children}</span>
    </button>
  ),
)
BottomSheetAction.displayName = 'BottomSheetAction'
