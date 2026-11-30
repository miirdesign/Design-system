import {
  forwardRef,
  useId,
  useState,
  type ChangeEvent,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from 'react'
import styles from './Textarea.module.css'

export interface TextareaProps extends ComponentPropsWithoutRef<'textarea'> {
  /** Visible label above the field. Without it, provide `aria-label`. */
  label?: ReactNode
  /** Helper or error message below the field, linked with `aria-describedby`. */
  helper?: ReactNode
  /** Shows a character counter (`length/maxLength`) at the right of the helper row. Needs `maxLength`. */
  counter?: boolean
  /** Marks the field as invalid (`aria-invalid`), shows the danger border and an error icon before the helper. */
  invalid?: boolean
  /** Class applied to the outer container. */
  className?: string
}

const ErrorIcon = () => (
  <svg className={styles.icon} viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1.25" />
    <path d="M7 3.75v3.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
    <circle cx="7" cy="9.75" r="0.75" fill="currentColor" />
  </svg>
)

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      helper,
      counter = false,
      invalid = false,
      className,
      id,
      disabled,
      maxLength,
      value,
      defaultValue,
      onChange,
      rows = 3,
      'aria-describedby': describedBy,
      ...rest
    },
    ref,
  ) => {
    const autoId = useId()
    const fieldId = id ?? autoId
    const helperId = `${fieldId}-helper`
    const [uncontrolledLength, setUncontrolledLength] = useState(String(defaultValue ?? '').length)
    const length = value !== undefined ? String(value).length : uncontrolledLength
    const showCounter = counter && maxLength != null
    const hasHelper = helper != null && helper !== false

    const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
      setUncontrolledLength(event.target.value.length)
      onChange?.(event)
    }

    const describedByIds = [describedBy, hasHelper ? helperId : undefined].filter(Boolean).join(' ')

    return (
      <div
        className={[styles.root, className].filter(Boolean).join(' ')}
        data-invalid={invalid ? '' : undefined}
        data-disabled={disabled ? '' : undefined}
      >
        {label != null && (
          <label className={styles.label} htmlFor={fieldId}>
            {label}
          </label>
        )}
        <textarea
          {...rest}
          ref={ref}
          id={fieldId}
          rows={rows}
          className={styles.field}
          disabled={disabled}
          maxLength={maxLength}
          value={value}
          defaultValue={defaultValue}
          onChange={handleChange}
          aria-invalid={invalid ? true : rest['aria-invalid']}
          aria-describedby={describedByIds || undefined}
        />
        {(hasHelper || showCounter) && (
          <div className={styles.footer}>
            <span id={helperId} className={styles.helper}>
              {invalid && hasHelper && <ErrorIcon />}
              {helper}
            </span>
            {showCounter && (
              <span className={styles.counter} aria-live="polite">
                {length}/{maxLength}
              </span>
            )}
          </div>
        )}
      </div>
    )
  },
)
Textarea.displayName = 'Textarea'
