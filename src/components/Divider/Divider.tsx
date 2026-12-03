import { forwardRef, type ComponentPropsWithoutRef } from 'react'
import styles from './Divider.module.css'

export type DividerOrientation = 'horizontal' | 'vertical'

export interface DividerProps extends ComponentPropsWithoutRef<'div'> {
  /** Direction of the line (Figma: Type Horizontal / Vertical). */
  orientation?: DividerOrientation
  /** Text in the middle of a horizontal line (Figma: Type With label), e.g. "o". */
  label?: string
  /** Purely visual line: hides it from assistive technology. Use it inside lists or menus that already separate their items. */
  decorative?: boolean
}

/** Thin line that separates groups of content. Based on Material and Carbon dividers. */
export const Divider = forwardRef<HTMLDivElement, DividerProps>(
  ({ orientation = 'horizontal', label, decorative = false, className, ...rest }, ref) => {
    const withLabel = label != null && orientation === 'horizontal'
    const a11y = decorative
      ? { 'aria-hidden': true as const }
      : { role: 'separator', 'aria-orientation': orientation, 'aria-label': withLabel ? label : undefined }
    return (
      <div
        ref={ref}
        {...a11y}
        className={[styles.root, styles[orientation], withLabel ? styles.withLabel : null, className].filter(Boolean).join(' ')}
        {...rest}
      >
        {withLabel ? (
          <>
            <span className={styles.line} />
            <span className={`${styles.label} text-caption-medium`} aria-hidden="true">
              {label}
            </span>
            <span className={styles.line} />
          </>
        ) : null}
      </div>
    )
  },
)
Divider.displayName = 'Divider'
