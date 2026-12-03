import { forwardRef, useId, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import styles from './Sidebar.module.css'

export interface SidebarProps extends ComponentPropsWithoutRef<'nav'> {
  /** Content at the top, e.g. the user (Figma: User). */
  header?: ReactNode
  /** `SidebarSection`s or `SidebarItem`s. */
  children: ReactNode
  /** Name of the navigation landmark (localise it). */
  'aria-label'?: string
}

/** Vertical navigation for the sections of an app on tablet and desktop. Based on Carbon side nav and Atlassian side navigation. */
export const Sidebar = forwardRef<HTMLElement, SidebarProps>(({ header, children, 'aria-label': label = 'Sidebar', className, ...rest }, ref) => (
  <nav ref={ref} aria-label={label} className={[styles.root, className].filter(Boolean).join(' ')} {...rest}>
    {header ? <div className={styles.header}>{header}</div> : null}
    {children}
  </nav>
))
Sidebar.displayName = 'Sidebar'

export interface SidebarSectionProps extends Omit<ComponentPropsWithoutRef<'div'>, 'title'> {
  /** Section heading (Figma: Section), Caption Medium. */
  title?: ReactNode
  /** `SidebarItem`s. */
  children: ReactNode
}

export const SidebarSection = forwardRef<HTMLDivElement, SidebarSectionProps>(({ title, children, className, ...rest }, ref) => {
  const titleId = `${useId()}-title`
  return (
    <div ref={ref} className={[styles.section, className].filter(Boolean).join(' ')} {...rest}>
      {title ? (
        <span id={titleId} className={`${styles.sectionTitle} text-caption-medium`}>
          {title}
        </span>
      ) : null}
      <ul className={styles.list} aria-labelledby={title ? titleId : undefined}>
        {children}
      </ul>
    </div>
  )
})
SidebarSection.displayName = 'SidebarSection'

export interface SidebarItemProps extends ComponentPropsWithoutRef<'a'> {
  /** 20px icon before the label. */
  icon?: ReactNode
  /** The current section (Figma: State Selected). */
  current?: boolean
  /** Shown but not available (Figma: State Disabled). */
  disabled?: boolean
  children: ReactNode
}

export const SidebarItem = forwardRef<HTMLAnchorElement, SidebarItemProps>(
  ({ icon, current = false, disabled = false, href, className, children, ...rest }, ref) => (
    <li>
      <a
        ref={ref}
        href={disabled ? undefined : href}
        role={disabled ? 'link' : undefined}
        aria-disabled={disabled || undefined}
        aria-current={current ? 'page' : undefined}
        className={[styles.item, current ? `${styles.current} text-body-m-bold` : 'text-body-m-medium', className].filter(Boolean).join(' ')}
        {...rest}
      >
        {icon ? (
          <span className={styles.icon} aria-hidden="true">
            {icon}
          </span>
        ) : null}
        <span className={styles.label}>{children}</span>
      </a>
    </li>
  ),
)
SidebarItem.displayName = 'SidebarItem'
