import { forwardRef, useState, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import { TextLink } from '../TextLink'
import styles from './Breadcrumb.module.css'

export interface BreadcrumbItem {
  label: ReactNode
  /** Link of the level. The last item is the current page and ignores it. */
  href?: string
}

export interface BreadcrumbProps extends ComponentPropsWithoutRef<'nav'> {
  /** Levels from the top to the current page (the last one). */
  items: BreadcrumbItem[]
  /** Above this many items the middle ones collapse into "…" (Figma: Items Up to 5 / 6 or more). */
  maxItems?: number
  /** Name of the navigation landmark (localise it). */
  'aria-label'?: string
  /** Accessible name of the "…" button that shows the hidden levels (localise it). */
  expandLabel?: string
}

const separator = (
  <svg className={styles.separator} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m6 4 4 4-4 4" />
  </svg>
)

/** Shows where the page sits in the hierarchy and links to the levels above. Based on Carbon and Atlassian breadcrumbs. */
export const Breadcrumb = forwardRef<HTMLElement, BreadcrumbProps>(
  ({ items, maxItems = 5, 'aria-label': label = 'Breadcrumb', expandLabel = 'Show full path', className, ...rest }, ref) => {
    const [expanded, setExpanded] = useState(false)
    const collapsed = !expanded && items.length > maxItems
    const last = items.length - 1
    const visible = collapsed ? [0, -1, last] : items.map((_, i) => i)
    return (
      <nav ref={ref} aria-label={label} className={[styles.root, className].filter(Boolean).join(' ')} {...rest}>
        <ol className={styles.list}>
          {visible.map((i, pos) => (
            <li key={i} className={styles.item}>
              {pos > 0 ? separator : null}
              {i === -1 ? (
                <button type="button" className={`${styles.ellipsis} text-link-s`} aria-label={expandLabel} onClick={() => setExpanded(true)}>
                  …
                </button>
              ) : i === last ? (
                <span className={`${styles.current} text-body-s-bold`} aria-current="page">
                  {items[i].label}
                </span>
              ) : (
                <TextLink size="S" href={items[i].href} className={styles.link}>
                  {items[i].label}
                </TextLink>
              )}
            </li>
          ))}
        </ol>
      </nav>
    )
  },
)
Breadcrumb.displayName = 'Breadcrumb'
