import { forwardRef, type ComponentPropsWithoutRef, type MouseEvent, type ReactNode } from 'react'
import styles from './Button.module.css'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps extends ComponentPropsWithoutRef<'button'> {
  /** Visual style (Figma: Type). */
  variant?: ButtonVariant
  /** Control height: sm 32, md 40, lg 48 (Figma: Size S/M/L). */
  size?: ButtonSize
  /** Shows a spinner, sets aria-busy and ignores clicks. The label is kept so the width does not jump. */
  loading?: boolean
  /** Icon rendered before the label (decorative). */
  leftIcon?: ReactNode
  /** Icon rendered after the label (decorative). */
  rightIcon?: ReactNode
  /** Stretches the button to the width of its container. */
  fullWidth?: boolean
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      loading = false,
      leftIcon,
      rightIcon,
      fullWidth = false,
      className,
      type = 'button',
      disabled,
      onClick,
      children,
      ...rest
    },
    ref,
  ) => {
    const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
      if (loading) {
        event.preventDefault()
        return
      }
      onClick?.(event)
    }

    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled}
        aria-busy={loading || undefined}
        aria-disabled={loading && !disabled ? true : undefined}
        data-loading={loading || undefined}
        className={[
          styles.root,
          styles[variant],
          styles[size],
          fullWidth ? styles.fullWidth : '',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        onClick={handleClick}
        {...rest}
      >
        {loading ? (
          <span className={styles.spinner} aria-hidden="true" />
        ) : (
          leftIcon && (
            <span className={styles.icon} aria-hidden="true">
              {leftIcon}
            </span>
          )
        )}
        {children}
        {rightIcon && (
          <span className={styles.icon} aria-hidden="true">
            {rightIcon}
          </span>
        )}
      </button>
    )
  },
)
Button.displayName = 'Button'
