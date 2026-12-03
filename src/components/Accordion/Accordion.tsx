import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import styles from './Accordion.module.css'

export interface AccordionProps extends ComponentPropsWithoutRef<'div'> {
  /** `AccordionItem`s. */
  children: ReactNode
}

/** Stack of sections that open and close (Figma: Accordion_group). Based on Carbon and Atlassian accordions. */
export const Accordion = forwardRef<HTMLDivElement, AccordionProps>(({ className, ...rest }, ref) => (
  <div ref={ref} className={[styles.group, className].filter(Boolean).join(' ')} {...rest} />
))
Accordion.displayName = 'Accordion'

export interface AccordionItemProps extends Omit<ComponentPropsWithoutRef<'details'>, 'title'> {
  /** Section title (Figma: Title), Body M Bold. */
  title: ReactNode
  /** Section content (Figma: Content). */
  children: ReactNode
  /** Larger content text, Body M instead of Body S (Figma: Type Large body). */
  largeBody?: boolean
  /** Starts open (uncontrolled). Use `open` and `onToggle` to control it. */
  defaultOpen?: boolean
}

const chevron = (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="m5 7.5 5 5 5-5" />
  </svg>
)

/**
 * One section of an accordion, built on native `<details>` and `<summary>`: Enter and Space toggle it,
 * screen readers announce it as expanded or collapsed, and browser find-in-page opens it.
 * Give several items the same `name` so only one stays open.
 */
export const AccordionItem = forwardRef<HTMLDetailsElement, AccordionItemProps>(
  ({ title, children, largeBody = false, defaultOpen, open, className, ...rest }, ref) => (
    <details
      ref={ref}
      open={open ?? defaultOpen}
      className={[styles.item, className].filter(Boolean).join(' ')}
      {...rest}
    >
      <summary className={styles.header}>
        <span className={`${styles.title} text-body-m-bold`}>{title}</span>
        <span className={styles.icon} aria-hidden="true">
          {chevron}
        </span>
      </summary>
      <div className={`${styles.content} ${largeBody ? 'text-body-m-regular' : 'text-body-s-regular'}`}>{children}</div>
    </details>
  ),
)
AccordionItem.displayName = 'AccordionItem'
