import { forwardRef, type ComponentPropsWithoutRef, type CSSProperties } from 'react'
import styles from './Skeleton.module.css'

export type SkeletonShape = 'text' | 'circle' | 'rectangle'

export interface SkeletonProps extends ComponentPropsWithoutRef<'span'> {
  /** Shape (Figma: Shape). text is a 14px line, circle a 40px avatar, rectangle a 120px media block. */
  shape?: SkeletonShape
  /** Width (CSS length or px). Defaults to the full width (text, rectangle) or 40px (circle). */
  width?: CSSProperties['width']
  /** Height (CSS length or px). */
  height?: CSSProperties['height']
}

/**
 * Grey placeholder with the shape of content that is still loading. Based on Carbon skeleton states.
 * It is hidden from assistive technology: set `aria-busy` on the region that is loading.
 */
export const Skeleton = forwardRef<HTMLSpanElement, SkeletonProps>(
  ({ shape = 'text', width, height, className, style, ...rest }, ref) => (
    <span
      ref={ref}
      aria-hidden="true"
      className={[styles.root, styles[shape], className].filter(Boolean).join(' ')}
      style={{ width, height, ...style }}
      {...rest}
    />
  ),
)
Skeleton.displayName = 'Skeleton'

export interface SkeletonCardProps extends ComponentPropsWithoutRef<'div'> {
  /** Text read by screen readers while the card loads (localise it). */
  label?: string
}

/** Placeholder for a card: avatar, two lines and a media block (Figma: Skeleton Card). */
export const SkeletonCard = forwardRef<HTMLDivElement, SkeletonCardProps>(
  ({ label = 'Loading', className, ...rest }, ref) => (
    <div ref={ref} role="status" aria-label={label} className={[styles.card, className].filter(Boolean).join(' ')} {...rest}>
      <div className={styles.header}>
        <Skeleton shape="circle" />
        <div className={styles.lines}>
          <Skeleton />
          <Skeleton width="60%" />
        </div>
      </div>
      <Skeleton shape="rectangle" />
    </div>
  ),
)
SkeletonCard.displayName = 'SkeletonCard'
