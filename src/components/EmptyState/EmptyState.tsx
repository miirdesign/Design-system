import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import { SearchIcon } from '../../icons'
import styles from './EmptyState.module.css'

type HeadingLevel = 2 | 3 | 4 | 5 | 6

export interface EmptyStateProps extends Omit<ComponentPropsWithoutRef<'div'>, 'title'> {
  /** 32px icon in a 64px circle (Figma: Illustration). Defaults to the search icon. */
  icon?: ReactNode
  /** What is empty (Figma: Title), Heading H5. */
  title: ReactNode
  /** Heading level of the title, to fit the page outline. */
  headingLevel?: HeadingLevel
  /** Why it is empty and what to do (Figma: Description). */
  description?: ReactNode
  /** One or two buttons (Figma: Show actions): the main way out first. */
  actions?: ReactNode
}

/** Explains why there is nothing to show and how to continue. Based on Carbon and Atlassian empty states. */
export const EmptyState = forwardRef<HTMLDivElement, EmptyStateProps>(
  ({ icon, title, headingLevel = 2, description, actions, className, ...rest }, ref) => {
    const Heading = `h${headingLevel}` as const
    return (
      <div ref={ref} className={[styles.root, className].filter(Boolean).join(' ')} {...rest}>
        <span className={styles.illustration} aria-hidden="true">
          {icon ?? <SearchIcon />}
        </span>
        <Heading className={`${styles.title} text-heading-h5`}>{title}</Heading>
        {description ? <p className={`${styles.description} text-body-s-regular`}>{description}</p> : null}
        {actions ? <div className={styles.actions}>{actions}</div> : null}
      </div>
    )
  },
)
EmptyState.displayName = 'EmptyState'
