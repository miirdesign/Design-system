import {
  forwardRef,
  useCallback,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from 'react'
import styles from './Input.module.css'

export type InputSize = 'sm' | 'md' | 'lg'
export type InputType = 'text' | 'number' | 'password' | 'tel' | 'date' | 'email' | 'search' | 'url'

export interface InputProps extends Omit<ComponentPropsWithoutRef<'input'>, 'size' | 'type' | 'prefix'> {
  /** Native input type. `number` adds stepper buttons, `password` adds a show/hide toggle. */
  type?: InputType
  /** Control height: sm 32px, md 40px, lg 48px. */
  size?: InputSize
  /** Marks the field as invalid (`aria-invalid`) and shows the danger border. */
  invalid?: boolean
  /** Content before the text, e.g. a country code selector for phone numbers. Followed by a divider. */
  prefix?: ReactNode
  /** Content after the text, e.g. a calendar icon for date fields. */
  suffix?: ReactNode
  /** Number type only: show decrement/increment buttons. Defaults to true for `type="number"`. */
  stepper?: boolean
  /** Content of the decrement button (an icon). Defaults to a minus sign. */
  decrementIcon?: ReactNode
  /** Content of the increment button (an icon). Defaults to a plus sign. */
  incrementIcon?: ReactNode
  /** Accessible name of the decrement button. */
  decrementLabel?: string
  /** Accessible name of the increment button. */
  incrementLabel?: string
  /** Password type only: renders the icon for the toggle given the current visibility. Defaults to text. */
  renderPasswordIcon?: (visible: boolean) => ReactNode
  /** Accessible name of the password toggle when the password is hidden. */
  showPasswordLabel?: string
  /** Accessible name of the password toggle when the password is visible. */
  hidePasswordLabel?: string
  /** Class applied to the outer field container. */
  className?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      type = 'text',
      size = 'md',
      invalid = false,
      prefix,
      suffix,
      stepper,
      decrementIcon = '−',
      incrementIcon = '+',
      decrementLabel = 'Decrease',
      incrementLabel = 'Increase',
      renderPasswordIcon,
      showPasswordLabel = 'Show password',
      hidePasswordLabel = 'Hide password',
      disabled,
      readOnly,
      className,
      ...rest
    },
    forwardedRef,
  ) => {
    const innerRef = useRef<HTMLInputElement | null>(null)
    const [visible, setVisible] = useState(false)

    const setRef = useCallback(
      (node: HTMLInputElement | null) => {
        innerRef.current = node
        if (typeof forwardedRef === 'function') forwardedRef(node)
        else if (forwardedRef) forwardedRef.current = node
      },
      [forwardedRef],
    )

    const isNumber = type === 'number'
    const isPassword = type === 'password'
    const hasStepper = isNumber && (stepper ?? true)

    const step = (direction: 'up' | 'down') => {
      const el = innerRef.current
      if (!el) return
      if (direction === 'up') el.stepUp()
      else el.stepDown()
      el.dispatchEvent(new Event('input', { bubbles: true }))
      el.focus()
    }

    const rootClass = [styles.root, styles[size], className].filter(Boolean).join(' ')
    const inputClass = [styles.input, hasStepper ? styles.centered : ''].filter(Boolean).join(' ')
    const blocked = disabled || readOnly

    return (
      <div
        className={rootClass}
        data-invalid={invalid ? '' : undefined}
        data-disabled={disabled ? '' : undefined}
      >
        {hasStepper && (
          <button
            type="button"
            className={styles.action}
            aria-label={decrementLabel}
            disabled={blocked}
            onClick={() => step('down')}
          >
            {decrementIcon}
          </button>
        )}
        {prefix != null && (
          <>
            <span className={styles.prefix}>{prefix}</span>
            <span className={styles.divider} aria-hidden="true" />
          </>
        )}
        <input
          {...rest}
          ref={setRef}
          type={isPassword && visible ? 'text' : type}
          className={inputClass}
          disabled={disabled}
          readOnly={readOnly}
          aria-invalid={invalid ? true : rest['aria-invalid']}
        />
        {suffix != null && <span className={styles.suffix}>{suffix}</span>}
        {isPassword && (
          <button
            type="button"
            className={styles.action}
            aria-label={visible ? hidePasswordLabel : showPasswordLabel}
            aria-pressed={visible}
            disabled={disabled}
            onClick={() => setVisible((v) => !v)}
          >
            {renderPasswordIcon ? renderPasswordIcon(visible) : visible ? 'Hide' : 'Show'}
          </button>
        )}
        {hasStepper && (
          <button
            type="button"
            className={styles.action}
            aria-label={incrementLabel}
            disabled={blocked}
            onClick={() => step('up')}
          >
            {incrementIcon}
          </button>
        )}
      </div>
    )
  },
)
Input.displayName = 'Input'
