import {
  createContext,
  forwardRef,
  useContext,
  useId,
  useState,
  type ChangeEvent,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from 'react'
import styles from './Radio.module.css'

interface RadioGroupContextValue {
  name?: string
  value?: string
  disabled?: boolean
  error?: boolean
  onChange: (event: ChangeEvent<HTMLInputElement>) => void
}

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null)

export interface RadioProps extends Omit<ComponentPropsWithoutRef<'input'>, 'type' | 'size'> {
  /** Visible label text. Without it, provide `aria-label` or `aria-labelledby`. */
  label?: ReactNode
}

export const Radio = forwardRef<HTMLInputElement, RadioProps>(
  ({ label, className, disabled, name, value, checked, onChange, ...rest }, ref) => {
    const group = useContext(RadioGroupContext)
    const inGroup = group !== null && value !== undefined
    const isDisabled = disabled ?? group?.disabled
    const groupProps = inGroup
      ? {
          name: group.name,
          checked: group.value === String(value),
          onChange: (event: ChangeEvent<HTMLInputElement>) => {
            onChange?.(event)
            group.onChange(event)
          },
        }
      : { name, checked, onChange }

    return (
      <label
        className={[styles.root, isDisabled && styles.disabled, className].filter(Boolean).join(' ')}
      >
        <span className={styles.control}>
          <input
            {...rest}
            {...groupProps}
            ref={ref}
            type="radio"
            value={value}
            disabled={isDisabled}
            className={styles.input}
          />
          <span className={styles.dot} aria-hidden="true" />
        </span>
        {label != null && <span className={`text-body-s-regular ${styles.label}`}>{label}</span>}
      </label>
    )
  },
)
Radio.displayName = 'Radio'

export interface RadioGroupProps
  extends Omit<ComponentPropsWithoutRef<'fieldset'>, 'onChange' | 'defaultValue'> {
  /** Group caption rendered in a real <legend>. */
  legend: ReactNode
  /** Shared `name` of the radios. Generated when omitted. */
  name?: string
  /** Controlled selected value. */
  value?: string
  /** Initial selected value when uncontrolled. */
  defaultValue?: string
  /** Called when the selection changes. */
  onChange?: (value: string, event: ChangeEvent<HTMLInputElement>) => void
  /** Disables every radio in the group. */
  disabled?: boolean
  /** Error message; marks the group invalid (`aria-invalid`) and is linked via `aria-describedby`. */
  error?: ReactNode
  /** Lay the options out in a row. */
  orientation?: 'vertical' | 'horizontal'
  children: ReactNode
}

export const RadioGroup = forwardRef<HTMLFieldSetElement, RadioGroupProps>(
  (
    {
      legend,
      name,
      value,
      defaultValue,
      onChange,
      disabled,
      error,
      orientation = 'vertical',
      className,
      children,
      ...rest
    },
    ref,
  ) => {
    const generatedName = useId()
    const errorId = useId()
    const [inner, setInner] = useState(defaultValue)
    const current = value ?? inner

    return (
      <RadioGroupContext.Provider
        value={{
          name: name ?? generatedName,
          value: current,
          disabled,
          error: Boolean(error),
          onChange: (event) => {
            if (value === undefined) setInner(event.target.value)
            onChange?.(event.target.value, event)
          },
        }}
      >
        <fieldset
          {...rest}
          ref={ref}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : rest['aria-describedby']}
          className={[styles.group, className].filter(Boolean).join(' ')}
        >
          <legend className={`text-body-s-medium ${styles.legend}`}>{legend}</legend>
          <div className={[styles.options, orientation === 'horizontal' && styles.horizontal].filter(Boolean).join(' ')}>
            {children}
          </div>
          {error && (
            <p id={errorId} className={`text-body-s-regular ${styles.errorText}`}>
              {error}
            </p>
          )}
        </fieldset>
      </RadioGroupContext.Provider>
    )
  },
)
RadioGroup.displayName = 'RadioGroup'
