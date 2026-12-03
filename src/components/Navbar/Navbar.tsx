import { forwardRef, useId, useState, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import styles from './Navbar.module.css'

export interface NavbarProps extends ComponentPropsWithoutRef<'header'> {
  /** Logo or product name at the start (Figma: Logo). Wrap it in a link to the home page. */
  brand: ReactNode
  /** `NavbarLink`s. On narrow screens they move into a menu that opens with the menu button. */
  children?: ReactNode
  /** Buttons at the end (Figma: Icon Button and Avatar). Always visible. */
  actions?: ReactNode
  /** Name of the navigation landmark (localise it). */
  navLabel?: string
  /** Accessible name of the menu button on narrow screens (localise it). */
  menuLabel?: string
}

const menuIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
)

/**
 * Top bar of a web app: brand, main sections and global actions. Based on Carbon UI shell and Atlassian navigation.
 * From 768px wide the links sit in the bar (Figma: Type Desktop); below, they open from a menu button (Type Mobile).
 * In native-feeling mobile screens use `TopAppBar` and `BottomNavigation` instead.
 */
export const Navbar = forwardRef<HTMLElement, NavbarProps>(
  ({ brand, children, actions, navLabel = 'Main', menuLabel = 'Menu', className, ...rest }, ref) => {
    const navId = `${useId()}-nav`
    const [open, setOpen] = useState(false)
    return (
      <header ref={ref} className={[styles.root, className].filter(Boolean).join(' ')} {...rest}>
        <div className={styles.bar}>
          <div className={`${styles.brand} text-heading-h5`}>{brand}</div>
          {children ? (
            <nav id={navId} aria-label={navLabel} className={[styles.nav, open ? styles.open : null].filter(Boolean).join(' ')}>
              <ul className={styles.links}>{children}</ul>
            </nav>
          ) : null}
          <div className={styles.actions}>
            {actions}
            {children ? (
              <button
                type="button"
                className={styles.menuButton}
                aria-label={menuLabel}
                aria-expanded={open}
                aria-controls={navId}
                onClick={() => setOpen((o) => !o)}
              >
                {menuIcon}
              </button>
            ) : null}
          </div>
        </div>
      </header>
    )
  },
)
Navbar.displayName = 'Navbar'

export interface NavbarLinkProps extends ComponentPropsWithoutRef<'a'> {
  /** The page this link points to is the current one. */
  current?: boolean
  children: ReactNode
}

export const NavbarLink = forwardRef<HTMLAnchorElement, NavbarLinkProps>(({ current = false, className, children, ...rest }, ref) => (
  <li className={styles.item}>
    <a
      ref={ref}
      aria-current={current ? 'page' : undefined}
      className={[styles.link, current ? `${styles.current} text-body-m-bold` : 'text-body-m-medium', className].filter(Boolean).join(' ')}
      {...rest}
    >
      {children}
    </a>
  </li>
))
NavbarLink.displayName = 'NavbarLink'
