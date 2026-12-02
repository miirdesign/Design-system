import {
  forwardRef,
  useId,
  useState,
  type ChangeEvent,
  type ComponentPropsWithoutRef,
  type DragEvent,
  type ReactNode,
} from 'react'
import { IconButton } from '../IconButton'
import { formatFileSize } from './formatFileSize'
import styles from './FileUploader.module.css'

const cx = (...c: Array<string | false | undefined>) => c.filter(Boolean).join(' ')

export interface FileUploaderProps
  extends Omit<ComponentPropsWithoutRef<'input'>, 'type' | 'size' | 'children' | 'onChange'> {
  /** Visible label above the drop zone (Figma: Label). It names the file input. */
  label: ReactNode
  /** Accepted formats and size limit, e.g. "PNG o JPG, hasta 5 MB" (Figma: Hint). */
  hint?: ReactNode
  /** Text before the "browse" word in the drop zone. */
  dropText?: ReactNode
  /** The "browse" word, styled as a link. */
  browseText?: ReactNode
  /** Called with the files chosen in the dialog or dropped on the zone. */
  onFilesChange?: (files: File[]) => void
  /** File rows: one `FileUploaderItem` per file. Rendered as a list that announces changes. */
  children?: ReactNode
  /** Class applied to the outer container. */
  className?: string
}

const PlusIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true" focusable="false">
    <path d="M12 5v14M5 12h14" />
  </svg>
)

export const FileUploader = forwardRef<HTMLInputElement, FileUploaderProps>(
  (
    {
      label,
      hint,
      dropText = 'Drag files here or',
      browseText = 'browse',
      onFilesChange,
      children,
      disabled,
      id,
      className,
      ...rest
    },
    ref,
  ) => {
    const autoId = useId()
    const inputId = id ?? autoId
    const labelId = `${inputId}-label`
    const hintId = `${inputId}-hint`
    const [dragOver, setDragOver] = useState(false)

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
      const files = Array.from(event.target.files ?? [])
      if (files.length) onFilesChange?.(files)
      // Reset so choosing the same file again fires change.
      event.target.value = ''
    }

    const handleDragOver = (event: DragEvent<HTMLLabelElement>) => {
      if (disabled) return
      event.preventDefault()
      event.dataTransfer.dropEffect = 'copy'
      setDragOver(true)
    }

    const handleDragLeave = (event: DragEvent<HTMLLabelElement>) => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDragOver(false)
    }

    const handleDrop = (event: DragEvent<HTMLLabelElement>) => {
      if (disabled) return
      event.preventDefault()
      setDragOver(false)
      const files = Array.from(event.dataTransfer.files)
      if (files.length) onFilesChange?.(files)
    }

    return (
      <div className={cx(styles.container, className)}>
        <span id={labelId} className={styles.label} data-disabled={disabled ? '' : undefined}>
          {label}
        </span>
        <label
          htmlFor={inputId}
          className={styles.dropzone}
          data-dragover={dragOver ? '' : undefined}
          data-disabled={disabled ? '' : undefined}
          onDragOver={handleDragOver}
          onDragEnter={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <input
            {...rest}
            ref={ref}
            id={inputId}
            type="file"
            className={styles.input}
            disabled={disabled}
            aria-labelledby={labelId}
            aria-describedby={hint ? hintId : undefined}
            onChange={handleChange}
          />
          <span className={styles.icon}>
            <PlusIcon />
          </span>
          <span className={styles.instruction} aria-hidden="true">
            {dropText} <span className={styles.browse}>{browseText}</span>
          </span>
          {hint ? (
            <span id={hintId} className={styles.hint}>
              {hint}
            </span>
          ) : null}
        </label>
        {children ? (
          <ul className={styles.list} aria-live="polite">
            {children}
          </ul>
        ) : null}
      </div>
    )
  },
)
FileUploader.displayName = 'FileUploader'

export type FileUploaderItemStatus = 'uploading' | 'complete' | 'error'

export interface FileUploaderItemProps extends Omit<ComponentPropsWithoutRef<'li'>, 'children'> {
  /** File name (Figma: File name). */
  name: string
  /** Size in bytes, shown when complete. */
  size?: number
  /** Upload status (Figma: Status). */
  status?: FileUploaderItemStatus
  /** Upload progress from 0 to 100 while uploading. */
  progress?: number
  /** Error message shown in the error status. */
  error?: ReactNode
  /** Text before the percentage while uploading. */
  uploadingLabel?: string
  /** Called when the remove button is pressed. Without it there is no remove button. */
  onRemove?: () => void
  /** Accessible name of the remove button; the file name is appended ("Remove photo.jpg"). */
  removeLabel?: string
}

const ImageIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <circle cx="9" cy="9" r="2" />
    <path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21" />
  </svg>
)

const statusIcons: Partial<Record<FileUploaderItemStatus, ReactNode>> = {
  complete: (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <circle cx="10" cy="10" r="8" />
      <path d="m6.5 10.2 2.4 2.4 4.6-4.9" />
    </svg>
  ),
  error: (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true" focusable="false">
      <circle cx="10" cy="10" r="8" />
      <path d="M10 5.8v5M10 13.8v.1" />
    </svg>
  ),
}

const removeIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
    <path d="m6 6 12 12M18 6 6 18" />
  </svg>
)

export const FileUploaderItem = forwardRef<HTMLLIElement, FileUploaderItemProps>(
  (
    {
      name,
      size,
      status = 'complete',
      progress = 0,
      error,
      uploadingLabel = 'Uploading…',
      onRemove,
      removeLabel = 'Remove',
      className,
      ...rest
    },
    ref,
  ) => {
    const value = Math.min(100, Math.max(0, Math.round(progress)))
    const metaId = `${useId()}-meta`
    return (
      <li ref={ref} className={cx(styles.item, styles[status], className)} {...rest}>
        <span className={styles.fileIcon}>
          <ImageIcon />
        </span>
        <span className={styles.text}>
          <span className={styles.name}>{name}</span>
          {status === 'uploading' ? (
            <>
              <span id={metaId} className={styles.meta}>
                {uploadingLabel} {value}%
              </span>
              <span
                className={styles.track}
                role="progressbar"
                aria-labelledby={metaId}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={value}
              >
                <span className={styles.bar} style={{ inlineSize: `${value}%` }} />
              </span>
            </>
          ) : null}
          {status === 'complete' && size != null ? <span className={styles.meta}>{formatFileSize(size)}</span> : null}
          {status === 'error' && error ? <span className={styles.meta}>{error}</span> : null}
        </span>
        {statusIcons[status] ? <span className={styles.statusIcon}>{statusIcons[status]}</span> : null}
        {onRemove ? (
          <IconButton variant="ghost" size="sm" aria-label={`${removeLabel} ${name}`} icon={removeIcon} onClick={onRemove} />
        ) : null}
      </li>
    )
  },
)
FileUploaderItem.displayName = 'FileUploaderItem'
