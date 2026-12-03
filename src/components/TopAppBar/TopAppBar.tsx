import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import styles from './TopAppBar.module.css'

export type TopAppBarVariant = 'default' | 'center' | 'large'

export interface TopAppBarProps extends Omit<ComponentPropsWithoutRef<'header'>, 'title'> {
  /** Screen title (Figma: Title). */
  title: ReactNode
  /** Figma: Type. `default` title on the left, `center` title centred, `large` big title below the bar. */
  variant?: TopAppBarVariant
  /** Leading navigation, usually an `IconButton` to go back or open the menu (Figma: Back). */
  navigation?: ReactNode
  /** Up to two `IconButton`s on the right (Figma: Action 1, Action 2). */
  actions?: ReactNode
  /** Heading level of the title. Use `h1` when the bar names the screen. */
  titleAs?: 'h1' | 'h2' | 'h3' | 'p'
}

/** Bar at the top of a mobile screen with navigation, title and actions. Based on Material's top app bar. */
export const TopAppBar = forwardRef<HTMLElement, TopAppBarProps>(
  ({ title, variant = 'default', navigation, actions, titleAs: Title = 'h1', className, ...rest }, ref) => {
    const large = variant === 'large'
    const titleNode = (
      <Title className={[large ? 'text-heading-h3' : 'text-heading-h5', large ? styles.largeTitle : styles.title].join(' ')}>
        {title}
      </Title>
    )
    return (
      <header ref={ref} className={[styles.root, styles[variant], className].filter(Boolean).join(' ')} {...rest}>
        <div className={styles.bar}>
          {navigation ? <div className={styles.navigation}>{navigation}</div> : null}
          {large ? <span className={styles.spacer} /> : titleNode}
          {actions ? <div className={styles.actions}>{actions}</div> : null}
        </div>
        {large ? <div className={styles.large}>{titleNode}</div> : null}
      </header>
    )
  },
)
TopAppBar.displayName = 'TopAppBar'
