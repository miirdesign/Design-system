import { forwardRef, useId, useState, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import styles from './SegmentedControl.module.css'

export interface SegmentedControlOption {
  value: string
  /** Visible text (Figma: Label). One or two words. */
  label: ReactNode
  disabled?: boolean
}

export interface SegmentedControlProps extends Omit<ComponentPropsWithoutRef<'div'>, 'onChange' | 'defaultValue'> {
  /** Two to five options (Figma: Segment). */
  options: SegmentedControlOption[]
  /** Selected value (controlled). */
  value?: string
  /** Initially selected value (uncontrolled). Defaults to the first option. */
  defaultValue?: string
  /** Called with the new value. */
  onValueChange?: (value: string) => void
  /** Name of the radio group; generated when omitted. */
  name?: string
  /** Disables every option. */
  disabled?: boolean
  /** Name of the group. Required: the control has no visible label of its own. */
  'aria-label'?: string
  'aria-labelledby'?: string
}

/**
 * Picks one option among 2–5 that switch a view or a mode. Native radio buttons, so arrows move
 * the selection and Tab enters and leaves the group. Based on Carbon's Content switcher and iOS segmented control.
 */
export const SegmentedControl = forwardRef<HTMLDivElement, SegmentedControlProps>(
  ({ options, value: valueProp, defaultValue, onValueChange, name, disabled, className, ...rest }, ref) => {
    const autoName = useId()
    const [inner, setInner] = useState(defaultValue ?? options[0]?.value)
    const value = valueProp ?? inner
    return (
      <div ref={ref} role="radiogroup" className={[styles.root, className].filter(Boolean).join(' ')} {...rest}>
        {options.map((option) => {
          const off = disabled || option.disabled
          const checked = option.value === value
          return (
            <label key={option.value} className={[styles.segment, checked ? styles.selected : null, off ? styles.disabled : null].filter(Boolean).join(' ')}>
              <input
                type="radio"
                className={styles.input}
                name={name ?? autoName}
                value={option.value}
                checked={checked}
                disabled={off}
                onChange={() => {
                  if (valueProp === undefined) setInner(option.value)
                  onValueChange?.(option.value)
                }}
              />
              <span className={`${checked ? 'text-body-s-bold' : 'text-body-s-medium'} ${styles.label}`}>{option.label}</span>
            </label>
          )
        })}
      </div>
    )
  },
)
SegmentedControl.displayName = 'SegmentedControl'
