import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import styles from './TextLink.module.css'

export type TextLinkSize = 'S' | 'M' | 'L'

export interface TextLinkProps extends ComponentPropsWithoutRef<'a'> {
  /** Size of the link (text and icons). */
  size?: TextLinkSize
  /** Renders the link as disabled: no href, not focusable, announced as disabled. */
  disabled?: boolean
  /** Forces the visited appearance (the browser's :visited state is also styled). */
  visited?: boolean
  /** Decorative icon shown before the label. */
  leftIcon?: ReactNode
  /** Decorative icon shown after the label. */
  rightIcon?: ReactNode
  /** Link inside running text: turns off the 48px touch target (WCAG exempts inline links). */
  inline?: boolean
  /** Text announced to screen readers when the link opens a new tab. */
  externalLabel?: string
}

export const TextLink = forwardRef<HTMLAnchorElement, TextLinkProps>(
  (
    {
      size = 'M',
      disabled = false,
      visited = false,
      inline = false,
      leftIcon,
      rightIcon,
      externalLabel = '(opens in a new tab)',
      className,
      children,
      href,
      target,
      rel,
      onClick,
      tabIndex,
      ...rest
    },
    ref,
  ) => {
    const external = target === '_blank'
    const computedRel = external
      ? Array.from(new Set([...(rel?.split(/\s+/) ?? []), 'noopener', 'noreferrer'].filter(Boolean))).join(' ')
      : rel

    const classes = [
      styles.root,
      styles[`size${size}`],
      visited && styles.visited,
      disabled && styles.disabled,
      !inline && !disabled && styles.target,
      className,
    ]
      .filter(Boolean)
      .join(' ')

    return (
      <a
        ref={ref}
        className={classes}
        href={disabled ? undefined : href}
        target={disabled ? undefined : target}
        rel={disabled ? undefined : computedRel}
        role={disabled ? 'link' : undefined}
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : tabIndex}
        onClick={disabled ? (e) => e.preventDefault() : onClick}
        {...rest}
      >
        {leftIcon ? (
          <span className={styles.icon} aria-hidden="true">
            {leftIcon}
          </span>
        ) : null}
        <span className={styles.label}>{children}</span>
        {rightIcon ? (
          <span className={styles.icon} aria-hidden="true">
            {rightIcon}
          </span>
        ) : null}
        {external && !disabled ? <span className={styles.srOnly}> {externalLabel}</span> : null}
      </a>
    )
  },
)
TextLink.displayName = 'TextLink'
