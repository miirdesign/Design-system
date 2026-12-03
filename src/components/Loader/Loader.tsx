import { forwardRef, type ComponentPropsWithoutRef } from 'react'
import styles from './Loader.module.css'

export type LoaderType = 'spinner' | 'dots'
export type LoaderSize = 'sm' | 'md' | 'lg'

export interface LoaderProps extends ComponentPropsWithoutRef<'span'> {
  /** Shape (Figma: Type). */
  type?: LoaderType
  /** 16, 24 or 40px (Figma: Size S / M / L). */
  size?: LoaderSize
  /** Text read by screen readers (localise it). Pass `null` when a parent already announces the loading. */
  label?: string | null
}

/** Shows that something is loading when the time is unknown and short. Based on Carbon loading and Material progress indicator. */
export const Loader = forwardRef<HTMLSpanElement, LoaderProps>(
  ({ type = 'spinner', size = 'md', label = 'Loading', className, ...rest }, ref) => (
    <span
      ref={ref}
      role={label ? 'status' : undefined}
      aria-hidden={label ? undefined : true}
      className={[styles.root, styles[type], styles[size], className].filter(Boolean).join(' ')}
      {...rest}
    >
      {type === 'dots' ? (
        <>
          <span className={styles.dot} />
          <span className={styles.dot} />
          <span className={styles.dot} />
        </>
      ) : null}
      {label ? <span className={styles.label}>{label}</span> : null}
    </span>
  ),
)
Loader.displayName = 'Loader'
