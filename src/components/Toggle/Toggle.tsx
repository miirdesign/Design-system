import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import styles from './Toggle.module.css'

export interface ToggleProps extends Omit<ComponentPropsWithoutRef<'input'>, 'type' | 'size' | 'role'> {
  /** Visible label text. It should say what the switch controls, not its state. Without it, provide `aria-label` or `aria-labelledby`. */
  label?: ReactNode
}

export const Toggle = forwardRef<HTMLInputElement, ToggleProps>(
  ({ label, className, disabled, ...rest }, ref) => (
    <label className={[styles.root, disabled && styles.disabled, className].filter(Boolean).join(' ')}>
      <span className={styles.control}>
        <input {...rest} ref={ref} type="checkbox" role="switch" disabled={disabled} className={styles.input} />
        <span className={styles.thumb} aria-hidden="true" />
      </span>
      {label != null && <span className={`text-body-s-regular ${styles.label}`}>{label}</span>}
    </label>
  ),
)
Toggle.displayName = 'Toggle'
