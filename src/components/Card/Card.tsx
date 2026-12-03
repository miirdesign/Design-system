import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import styles from './Card.module.css'

type HeadingLevel = 2 | 3 | 4 | 5 | 6

export interface CardProps extends Omit<ComponentPropsWithoutRef<'article'>, 'title'> {
  /** Media at the top, 160px tall (Figma: Show image). Usually an `<img>` with `alt`. */
  media?: ReactNode
  /** Small label above the title, usually a `Badge`. */
  eyebrow?: ReactNode
  /** Title (Figma: Title), Heading H5. */
  title: ReactNode
  /** Heading level of the title, to fit the page outline. */
  headingLevel?: HeadingLevel
  /** Short text, two lines at most (Figma: Description). */
  description?: ReactNode
  /** Button or link at the bottom (Figma: Action), usually a secondary `Button` size S. */
  action?: ReactNode
  /** Extra content between the description and the action. */
  children?: ReactNode
}

/** Groups content and actions about one subject. Based on Material and Carbon cards. */
export const Card = forwardRef<HTMLElement, CardProps>(
  ({ media, eyebrow, title, headingLevel = 3, description, action, children, className, ...rest }, ref) => {
    const Heading = `h${headingLevel}` as const
    return (
      <article ref={ref} className={[styles.root, className].filter(Boolean).join(' ')} {...rest}>
        {media ? <div className={styles.media}>{media}</div> : null}
        <div className={styles.body}>
          {eyebrow ? <div className={styles.eyebrow}>{eyebrow}</div> : null}
          <Heading className={`${styles.title} text-heading-h5`}>{title}</Heading>
          {description ? <p className={`${styles.description} text-body-s-regular`}>{description}</p> : null}
          {children}
          {action ? <div className={styles.action}>{action}</div> : null}
        </div>
      </article>
    )
  },
)
Card.displayName = 'Card'
