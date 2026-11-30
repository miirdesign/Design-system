import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from 'react'
import styles from './Checkbox.module.css'

export interface CheckboxProps extends Omit<ComponentPropsWithoutRef<'input'>, 'type' | 'size'> {
  /** Visible label text. Without it, provide `aria-label` or `aria-labelledby`. */
  label?: ReactNode
  /** Mixed state (some children selected). Set through the DOM property, not an attribute. */
  indeterminate?: boolean
  /** Marks the field as invalid (`aria-invalid`) and shows the danger styling. */
  error?: boolean
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, indeterminate = false, error = false, className, disabled, ...rest }, ref) => {
    const inputRef = useRef<HTMLInputElement>(null)
    useImperativeHandle(ref, () => inputRef.current as HTMLInputElement)

    useEffect(() => {
      if (inputRef.current) inputRef.current.indeterminate = indeterminate
    }, [indeterminate, rest.checked])

    return (
      <label
        className={[styles.root, disabled && styles.disabled, className].filter(Boolean).join(' ')}
      >
        <span className={styles.control}>
          <input
            {...rest}
            ref={inputRef}
            type="checkbox"
            disabled={disabled}
            aria-invalid={error || undefined}
            className={[styles.input, error && styles.error].filter(Boolean).join(' ')}
          />
          <svg className={styles.check} width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" focusable="false">
            <path d="M2.5 7.5L5.5 10.5L11.5 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <svg className={styles.dash} width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" focusable="false">
            <path d="M3 7H11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </span>
        {label != null && <span className={`text-body-s-regular ${styles.label}`}>{label}</span>}
      </label>
    )
  },
)
Checkbox.displayName = 'Checkbox'
