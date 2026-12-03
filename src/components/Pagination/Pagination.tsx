import { forwardRef, type ComponentPropsWithoutRef } from 'react'
import { paginationRange } from './paginationRange'
import styles from './Pagination.module.css'

export interface PaginationProps extends Omit<ComponentPropsWithoutRef<'nav'>, 'onChange'> {
  /** Current page, starting at 1. */
  page: number
  /** Number of pages. */
  totalPages: number
  /** Called with the page to go to. */
  onPageChange: (page: number) => void
  /** Name of the navigation landmark (localise it). */
  'aria-label'?: string
  /** Accessible name of the previous button (localise it). */
  previousLabel?: string
  /** Accessible name of the next button (localise it). */
  nextLabel?: string
  /** Accessible name of each page button (localise it). */
  pageLabel?: (page: number) => string
}

const arrow = (d: string) => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
)

/** Moves between pages of a long list or table. Based on Carbon and Atlassian pagination. */
export const Pagination = forwardRef<HTMLElement, PaginationProps>(
  (
    {
      page,
      totalPages,
      onPageChange,
      'aria-label': label = 'Pagination',
      previousLabel = 'Previous page',
      nextLabel = 'Next page',
      pageLabel = (n) => `Page ${n}`,
      className,
      ...rest
    },
    ref,
  ) => {
    const current = Math.min(Math.max(page, 1), Math.max(totalPages, 1))
    return (
      <nav ref={ref} aria-label={label} className={[styles.root, className].filter(Boolean).join(' ')} {...rest}>
        <ul className={styles.list}>
          <li>
            <button
              type="button"
              className={`${styles.item} ${styles.arrow}`}
              aria-label={previousLabel}
              disabled={current <= 1}
              onClick={() => onPageChange(current - 1)}
            >
              {arrow('m12.5 5-5 5 5 5')}
            </button>
          </li>
          {paginationRange(current, totalPages).map((n, i) => (
            <li key={n ?? `gap-${i}`}>
              {n === null ? (
                <span className={`${styles.item} ${styles.ellipsis} text-body-m-medium`} aria-hidden="true">
                  …
                </span>
              ) : (
                <button
                  type="button"
                  className={`${styles.item} ${n === current ? `${styles.current} text-body-m-bold` : 'text-body-m-medium'}`}
                  aria-label={pageLabel(n)}
                  aria-current={n === current ? 'page' : undefined}
                  onClick={() => n !== current && onPageChange(n)}
                >
                  {n}
                </button>
              )}
            </li>
          ))}
          <li>
            <button
              type="button"
              className={`${styles.item} ${styles.arrow}`}
              aria-label={nextLabel}
              disabled={current >= totalPages}
              onClick={() => onPageChange(current + 1)}
            >
              {arrow('m7.5 5 5 5-5 5')}
            </button>
          </li>
        </ul>
      </nav>
    )
  },
)
Pagination.displayName = 'Pagination'
