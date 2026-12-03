import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type MouseEventHandler,
  type ReactNode,
} from 'react'
import styles from './ListItem.module.css'

export interface ListProps extends ComponentPropsWithoutRef<'ul'> {
  children: ReactNode
}

/** Full-width list of `ListItem`s. Keeps list semantics even when CSS removes the bullets. */
export const List = forwardRef<HTMLUListElement, ListProps>(({ className, ...rest }, ref) => (
  // eslint-disable-next-line jsx-a11y/no-redundant-roles -- Safari drops list semantics with list-style: none
  <ul ref={ref} role="list" className={[styles.list, className].filter(Boolean).join(' ')} {...rest} />
))
List.displayName = 'List'

export interface ListItemProps extends Omit<ComponentPropsWithoutRef<'li'>, 'title' | 'onClick'> {
  /** Main text (Figma: Title). */
  children: ReactNode
  /** Second line (Figma: Supporting text). */
  supportingText?: ReactNode
  /** Leading element: an icon, an `Avatar`… (Figma: Leading). Icons from `src/icons` are decorative by default. */
  leading?: ReactNode
  /** Short value before the trailing element (Figma: Meta), e.g. "3" or "On". */
  meta?: ReactNode
  /** Trailing element: usually a chevron for navigation, or a control (Figma: Trailing). */
  trailing?: ReactNode
  /** Bottom divider (Figma: Show divider). */
  divider?: boolean
  /** Makes the whole row a link. */
  href?: string
  /** Makes the whole row a button. */
  onClick?: MouseEventHandler<HTMLButtonElement>
  /** Disables the link or button. */
  disabled?: boolean
}

/** One row of a list: leading element, title, supporting text, value and trailing element. Based on Material lists. */
export const ListItem = forwardRef<HTMLLIElement, ListItemProps>(
  (
    { children, supportingText, leading, meta, trailing, divider = true, href, onClick, disabled, className, ...rest },
    ref,
  ) => {
    const body = (
      <>
        {leading != null && (
          <span className={styles.leading}>
            {leading}
          </span>
        )}
        <span className={styles.text}>
          <span className={`text-body-m-regular ${styles.title}`}>{children}</span>
          {supportingText != null && (
            <span className={`text-body-s-regular ${styles.supporting}`}>{supportingText}</span>
          )}
        </span>
        {meta != null && <span className={`text-body-s-regular ${styles.meta}`}>{meta}</span>}
        {trailing != null && (
          <span className={styles.trailing}>
            {trailing}
          </span>
        )}
      </>
    )

    const rowClass = [styles.row, disabled ? styles.disabled : null].filter(Boolean).join(' ')
    let row: ReactNode
    if (href !== undefined) {
      row = disabled ? (
        <a className={rowClass} aria-disabled="true" role="link">
          {body}
        </a>
      ) : (
        <a className={`${rowClass} ${styles.interactive}`} href={href}>
          {body}
        </a>
      )
    } else if (onClick) {
      row = (
        <button type="button" className={`${rowClass} ${styles.interactive}`} onClick={onClick} disabled={disabled}>
          {body}
        </button>
      )
    } else {
      row = <div className={rowClass}>{body}</div>
    }

    return (
      <li ref={ref} className={[styles.item, divider ? styles.divider : null, className].filter(Boolean).join(' ')} {...rest}>
        {row}
      </li>
    )
  },
)
ListItem.displayName = 'ListItem'

