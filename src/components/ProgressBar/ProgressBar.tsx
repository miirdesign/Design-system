import { forwardRef, useId, type ComponentPropsWithoutRef, type CSSProperties, type ReactNode } from 'react'
import styles from './ProgressBar.module.css'

export type ProgressBarStatus = 'default' | 'success' | 'danger'

export interface ProgressBarProps extends ComponentPropsWithoutRef<'div'> {
  /** Visible label (Figma: Label). Without it, pass `aria-label`. */
  label?: ReactNode
  /** Current value, 0 to `max`. Leave it out for an indeterminate bar (progress unknown). */
  value?: number
  /** Maximum value. */
  max?: number
  /** Figma: Status. `success` when it finishes, `danger` when it fails. */
  status?: ProgressBarStatus
  /** Shows the percentage next to the label (Figma: Value). */
  showValue?: boolean
  /** Text under the bar, e.g. "2 of 5 files" or the error. */
  helperText?: ReactNode
}

/** Shows how far a task has got. Based on Carbon's Progress bar. */
export const ProgressBar = forwardRef<HTMLDivElement, ProgressBarProps>(
  ({ label, value, max = 100, status = 'default', showValue = true, helperText, className, 'aria-label': ariaLabel, ...rest }, ref) => {
    const id = useId()
    const indeterminate = value === undefined
    const ratio = indeterminate ? 0 : Math.min(Math.max(value / max, 0), 1)
    const percent = `${Math.round(ratio * 100)}%`
    return (
      <div ref={ref} className={[styles.root, styles[status], className].filter(Boolean).join(' ')} {...rest}>
        {(label != null || (showValue && !indeterminate)) && (
          <div className={styles.header}>
            {label != null && (
              <span id={`${id}-label`} className={`text-body-s-medium ${styles.label}`}>
                {label}
              </span>
            )}
            {showValue && !indeterminate && (
              <span className={`text-body-s-medium ${styles.value}`} aria-hidden="true">
                {percent}
              </span>
            )}
          </div>
        )}
        <div
          role="progressbar"
          className={[styles.track, indeterminate ? styles.indeterminate : null].filter(Boolean).join(' ')}
          aria-labelledby={label != null && !ariaLabel ? `${id}-label` : undefined}
          aria-label={ariaLabel}
          aria-describedby={helperText != null ? `${id}-helper` : undefined}
          aria-valuemin={indeterminate ? undefined : 0}
          aria-valuemax={indeterminate ? undefined : max}
          aria-valuenow={indeterminate ? undefined : value}
          aria-valuetext={indeterminate ? undefined : percent}
          style={{ '--ratio': ratio } as CSSProperties}
        >
          <span className={styles.fill} />
        </div>
        {helperText != null && (
          <span id={`${id}-helper`} className={`text-caption-regular ${styles.helper}`}>
            {helperText}
          </span>
        )}
      </div>
    )
  },
)
ProgressBar.displayName = 'ProgressBar'
