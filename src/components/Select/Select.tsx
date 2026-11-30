import { forwardRef, useId, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import styles from './Select.module.css'

export type SelectSize = 'sm' | 'md' | 'lg'

export interface SelectProps extends Omit<ComponentPropsWithoutRef<'select'>, 'size'> {
  /** Visible label. Without it, pass `aria-label` or `aria-labelledby`. */
  label?: ReactNode
  /** Helper text below the field. In the invalid state it carries the error message and an icon. */
  helper?: ReactNode
  /** Control height: sm 32px, md 40px, lg 48px. */
  size?: SelectSize
  /** Marks the field as invalid (`aria-invalid`) and shows the danger border and helper. */
  invalid?: boolean
  /** `<option>` and `<optgroup>` elements. */
  children?: ReactNode
  /** Class applied to the outer container. */
  className?: string
}

const Chevron = () => (
  <svg className={styles.chevron} width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M5 8l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const ErrorIcon = () => (
  <svg className={styles.errorIcon} viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5" />
    <path d="M8 4.5v4M8 10.5v.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, helper, size = 'md', invalid = false, disabled, id, className, children, ...rest }, ref) => {
    const autoId = useId()
    const selectId = id ?? autoId
    const helperId = `${selectId}-helper`
    const hasHelper = helper != null && helper !== false
    const describedBy = [rest['aria-describedby'], hasHelper ? helperId : undefined].filter(Boolean).join(' ')

    return (
      <div
        className={[styles.root, className].filter(Boolean).join(' ')}
        data-invalid={invalid ? '' : undefined}
        data-disabled={disabled ? '' : undefined}
      >
        {label != null && (
          <label className={styles.label} htmlFor={selectId}>
            {label}
          </label>
        )}
        <div className={[styles.field, styles[size]].join(' ')}>
          <select
            {...rest}
            ref={ref}
            id={selectId}
            className={styles.select}
            disabled={disabled}
            aria-invalid={invalid ? true : rest['aria-invalid']}
            aria-describedby={describedBy || undefined}
          >
            {children}
          </select>
          <Chevron />
        </div>
        {hasHelper && (
          <div className={styles.helper} id={helperId}>
            {invalid && <ErrorIcon />}
            <span>{helper}</span>
          </div>
        )}
      </div>
    )
  },
)
Select.displayName = 'Select'
