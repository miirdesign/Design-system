import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type MouseEventHandler,
  type ReactNode,
} from 'react'
import styles from './BottomNavigation.module.css'

export interface BottomNavigationProps extends ComponentPropsWithoutRef<'nav'> {
  /** Name of the navigation landmark, e.g. "Principal". */
  'aria-label': string
  /** Three to five `BottomNavigationItem`s (Figma: Items). */
  children: ReactNode
  /** Adds the bottom safe area of devices with a home indicator (Figma: Show safe area). */
  safeArea?: boolean
}

/** Bar fixed to the bottom of a mobile screen to move between 3–5 main sections. Based on Material's navigation bar. */
export const BottomNavigation = forwardRef<HTMLElement, BottomNavigationProps>(
  ({ children, safeArea = true, className, ...rest }, ref) => (
    <nav ref={ref} className={[styles.root, safeArea ? styles.safeArea : null, className].filter(Boolean).join(' ')} {...rest}>
      {/* eslint-disable-next-line jsx-a11y/no-redundant-roles -- Safari drops list semantics with list-style: none */}
      <ul role="list" className={styles.items}>
        {children}
      </ul>
    </nav>
  ),
)
BottomNavigation.displayName = 'BottomNavigation'

export interface BottomNavigationItemProps {
  /** Visible label (Figma: Label). Keep it to one short word. */
  label: string
  /** Icon (Figma: Icon). Decorative: the label names the item. */
  icon: ReactNode
  /** Destination. Without it, pass `onClick` and the item is a button. */
  href?: string
  onClick?: MouseEventHandler<HTMLElement>
  /** Current section (Figma: State=Selected). Sets aria-current="page". */
  selected?: boolean
  /** Shows a dot on the icon (Figma: Show badge). Pass the text read out by screen readers, e.g. "new messages". */
  badge?: string
  className?: string
}

export const BottomNavigationItem = forwardRef<HTMLAnchorElement & HTMLButtonElement, BottomNavigationItemProps>(
  ({ label, icon, href, onClick, selected = false, badge, className }, ref) => {
    const content = (
      <>
        <span className={styles.indicator} aria-hidden="true">
          <span className={styles.icon}>{icon}</span>
          {badge ? <span className={styles.badge} /> : null}
        </span>
        <span className={`text-caption-medium ${styles.label}`}>{label}</span>
        {badge ? <span className={styles.srOnly}>, {badge}</span> : null}
      </>
    )
    const cls = [styles.item, selected ? styles.selected : null, className].filter(Boolean).join(' ')
    return (
      <li className={styles.cell}>
        {href !== undefined ? (
          <a ref={ref} className={cls} href={href} onClick={onClick} aria-current={selected ? 'page' : undefined}>
            {content}
          </a>
        ) : (
          <button ref={ref} type="button" className={cls} onClick={onClick} aria-current={selected ? 'page' : undefined}>
            {content}
          </button>
        )}
      </li>
    )
  },
)
BottomNavigationItem.displayName = 'BottomNavigationItem'
