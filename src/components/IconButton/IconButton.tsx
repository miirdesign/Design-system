import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import styles from './IconButton.module.css'

export interface IconButtonProps
  extends Omit<ComponentPropsWithoutRef<'button'>, 'children' | 'aria-label'> {
  /** Accessible name. Required because the button has no visible text. */
  'aria-label': string
  /** Icon to render (any ReactNode, usually an SVG). Decorative: hidden from assistive tech. */
  icon: ReactNode
  /** Visual style. */
  variant?: 'primary' | 'secondary' | 'ghost'
  /** Control size: sm = 32px, md = 40px. */
  size?: 'sm' | 'md'
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ icon, variant = 'primary', size = 'sm', className, type = 'button', ...rest }, ref) => (
    <button
      ref={ref}
      type={type}
      className={[styles.root, styles[variant], styles[size], className].filter(Boolean).join(' ')}
      {...rest}
    >
      <span className={styles.icon} aria-hidden="true">
        {icon}
      </span>
    </button>
  ),
)
IconButton.displayName = 'IconButton'
