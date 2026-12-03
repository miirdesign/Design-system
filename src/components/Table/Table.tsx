import { forwardRef, useId, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import styles from './Table.module.css'

export type SortDirection = 'ascending' | 'descending'

export interface TableColumn<Row> {
  /** Identifies the column; also the default field read from each row. */
  key: string
  /** Header text (Figma: Table Header Cell). */
  header: ReactNode
  /** Cell content. Defaults to `row[key]`. */
  render?: (row: Row) => ReactNode
  /** Shows the sort button in the header (Figma: Show sort). */
  sortable?: boolean
  /** Text alignment; use end for numbers. */
  align?: 'start' | 'end'
}

export interface TableSort {
  key: string
  direction: SortDirection
}

export interface TableProps<Row> extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
  /** What the table shows. It names the table and the scroll region. */
  caption: ReactNode
  /** Hides the caption visually; it stays available to screen readers. */
  hideCaption?: boolean
  columns: TableColumn<Row>[]
  rows: Row[]
  /** Unique key of each row. */
  getRowId: (row: Row) => string
  /** Current sort. The table does not sort the rows: sort them before passing them. */
  sort?: TableSort
  /** Called when a sortable header is pressed, with the next sort. */
  onSortChange?: (sort: TableSort) => void
  /** Rows shown as selected (Figma: Table Row Selected). Pair it with a checkbox column so the choice is announced. */
  selectedRowIds?: string[]
}

const sortIcon = (direction?: SortDirection) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {direction !== 'descending' ? <path d="m5 6 3-3 3 3" opacity={direction ? 1 : 0.6} /> : null}
    {direction !== 'ascending' ? <path d="m5 10 3 3 3-3" opacity={direction ? 1 : 0.6} /> : null}
  </svg>
)

function TableInner<Row>(
  { caption, hideCaption = false, columns, rows, getRowId, sort, onSortChange, selectedRowIds, className, ...rest }: TableProps<Row>,
  ref: React.ForwardedRef<HTMLDivElement>,
) {
  const captionId = `${useId()}-caption`
  const selected = new Set(selectedRowIds)
  return (
    // The scroll region is focusable so keyboard users can scroll a wide table sideways.
    <div
      ref={ref}
      role="region"
      aria-labelledby={captionId}
      tabIndex={0}
      className={[styles.root, className].filter(Boolean).join(' ')}
      {...rest}
    >
      <table className={styles.table}>
        <caption id={captionId} className={hideCaption ? styles.hidden : `${styles.caption} text-body-m-bold`}>
          {caption}
        </caption>
        <thead>
          <tr>
            {columns.map((col) => {
              const direction = sort?.key === col.key ? sort.direction : undefined
              return (
                <th
                  key={col.key}
                  scope="col"
                  aria-sort={col.sortable ? (direction ?? 'none') : undefined}
                  className={[styles.th, col.align === 'end' ? styles.end : null].filter(Boolean).join(' ')}
                >
                  {col.sortable ? (
                    <button
                      type="button"
                      className={`${styles.sort} text-body-s-bold`}
                      onClick={() => onSortChange?.({ key: col.key, direction: direction === 'ascending' ? 'descending' : 'ascending' })}
                    >
                      {col.header}
                      <span className={styles.sortIcon}>{sortIcon(direction)}</span>
                    </button>
                  ) : (
                    <span className="text-body-s-bold">{col.header}</span>
                  )}
                </th>
              )
            })}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const id = getRowId(row)
            return (
              <tr key={id} className={selected.has(id) ? styles.selected : undefined}>
                {columns.map((col) => (
                  <td key={col.key} className={[styles.td, 'text-body-s-regular', col.align === 'end' ? styles.end : null].filter(Boolean).join(' ')}>
                    {col.render ? col.render(row) : String((row as Record<string, unknown>)[col.key] ?? '')}
                  </td>
                ))}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

/** Shows structured data in rows and columns. Based on Carbon data table and Atlassian dynamic table. */
export const Table = forwardRef(TableInner) as <Row>(props: TableProps<Row> & { ref?: React.Ref<HTMLDivElement> }) => ReturnType<typeof TableInner>
