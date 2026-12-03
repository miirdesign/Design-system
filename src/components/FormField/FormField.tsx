import {
  cloneElement,
  forwardRef,
  isValidElement,
  useId,
  type ComponentPropsWithoutRef,
  type ReactElement,
  type ReactNode,
} from 'react'
import styles from './FormField.module.css'

interface ControlProps {
  id?: string
  'aria-describedby'?: string
  'aria-invalid'?: boolean
  'aria-required'?: boolean
}

export interface FormFieldProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
  /** Visible label (Figma: Label). */
  label: ReactNode
  /** Shows a red asterisk and sets `aria-required` on the control (Figma: Show required). */
  required?: boolean
  /** Text below the control (Figma: Helper). With `error`, the error message replaces it. */
  helper?: ReactNode
  /** Error message; puts the field in the error state (Figma: State Error). */
  error?: ReactNode
  /** The control (Figma: Slot): one element that accepts `id` and ARIA props. */
  children: ReactElement<ControlProps>
}

const ErrorIcon = () => (
  <svg className={styles.errorIcon} viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5" />
    <path d="M8 4.5v4M8 10.5v.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)

/**
 * Label, helper and error around any control that has none of its own (a custom picker, a native `<input type="date">`…).
 * It wires `id`, `aria-describedby`, `aria-invalid` and `aria-required` into the control.
 * Input, Select and Textarea already include all this: use their own props.
 */
export const FormField = forwardRef<HTMLDivElement, FormFieldProps>(
  ({ label, required = false, helper, error, children, className, ...rest }, ref) => {
    const auto = useId()
    const control = isValidElement(children) ? children : null
    const id = control?.props.id ?? `${auto}-control`
    const messageId = `${auto}-message`
    const message = error ?? helper
    const describedBy = [control?.props['aria-describedby'], message != null ? messageId : undefined].filter(Boolean).join(' ')
    return (
      <div ref={ref} className={[styles.root, className].filter(Boolean).join(' ')} data-invalid={error != null ? '' : undefined} {...rest}>
        <label className={`${styles.label} text-body-s-medium`} htmlFor={id}>
          {label}
          {required ? (
            <span className={`${styles.required} text-body-s-bold`} aria-hidden="true">
              *
            </span>
          ) : null}
        </label>
        {control
          ? cloneElement(control, {
              id,
              'aria-describedby': describedBy || undefined,
              'aria-invalid': error != null ? true : control.props['aria-invalid'],
              'aria-required': required || control.props['aria-required'],
            })
          : null}
        {message != null ? (
          <div id={messageId} className={`${styles.message} text-caption-regular`}>
            {error != null ? <ErrorIcon /> : null}
            <span>{message}</span>
          </div>
        ) : null}
      </div>
    )
  },
)
FormField.displayName = 'FormField'

export interface FieldGroupProps extends ComponentPropsWithoutRef<'fieldset'> {
  /** Question or name of the group (Figma: Legend). */
  legend: ReactNode
  /** Text below the options. */
  helper?: ReactNode
  children: ReactNode
}

/** Groups related checkboxes or radios under one legend (Figma: Field Group). */
export const FieldGroup = forwardRef<HTMLFieldSetElement, FieldGroupProps>(
  ({ legend, helper, children, className, ...rest }, ref) => {
    const helperId = `${useId()}-helper`
    return (
      <fieldset
        ref={ref}
        aria-describedby={helper != null ? helperId : undefined}
        className={[styles.group, className].filter(Boolean).join(' ')}
        {...rest}
      >
        <legend className={`${styles.legend} text-body-s-medium`}>{legend}</legend>
        {children}
        {helper != null ? (
          <div id={helperId} className={`${styles.message} text-caption-regular`}>
            {helper}
          </div>
        ) : null}
      </fieldset>
    )
  },
)
FieldGroup.displayName = 'FieldGroup'
