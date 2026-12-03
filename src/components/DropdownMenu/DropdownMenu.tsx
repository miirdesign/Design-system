import {
  cloneElement,
  forwardRef,
  isValidElement,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type KeyboardEvent,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
  type Ref,
} from 'react'
import styles from './DropdownMenu.module.css'

type TriggerProps = {
  onClick?: (event: MouseEvent<HTMLElement>) => void
  onKeyDown?: (event: KeyboardEvent<HTMLElement>) => void
  ref?: Ref<HTMLElement>
  id?: string
  'aria-expanded'?: boolean
  'aria-controls'?: string
  'aria-haspopup'?: 'menu'
}

export interface DropdownMenuProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
  /** The button that opens the menu, usually a `Button` or `IconButton`. */
  trigger: ReactElement<TriggerProps>
  /** `MenuItem`s. */
  children: ReactNode
  /** Opens below the trigger (default) or above it. */
  placement?: 'bottom' | 'top'
  /** Aligns the menu with the start or the end edge of the trigger. */
  align?: 'start' | 'end'
}

const items = (menu: HTMLElement | null) =>
  Array.from(menu?.querySelectorAll<HTMLElement>('[role^="menuitem"]:not([aria-disabled="true"])') ?? [])

/** List of actions or options that opens from a button (WAI-ARIA menu button). Based on Material and Atlassian menus. */
export const DropdownMenu = forwardRef<HTMLDivElement, DropdownMenuProps>(
  ({ trigger, children, placement = 'bottom', align = 'start', className, ...rest }, ref) => {
    const id = useId()
    const menuId = `${id}-menu`
    const triggerId = `${id}-trigger`
    const [open, setOpen] = useState(false)
    const [focusLast, setFocusLast] = useState(false)
    const rootRef = useRef<HTMLSpanElement>(null)
    const menuRef = useRef<HTMLDivElement | null>(null)
    const triggerRef = useRef<HTMLElement | null>(null)

    const close = useCallback((returnFocus: boolean) => {
      setOpen(false)
      if (returnFocus) triggerRef.current?.focus()
    }, [])

    useEffect(() => {
      if (!open) return
      const list = items(menuRef.current)
      ;(focusLast ? list[list.length - 1] : list[0])?.focus()
      const onPointer = (event: PointerEvent) => {
        if (rootRef.current && !rootRef.current.contains(event.target as Node)) close(false)
      }
      document.addEventListener('pointerdown', onPointer)
      return () => document.removeEventListener('pointerdown', onPointer)
    }, [open, focusLast, close])

    const openMenu = (last = false) => {
      setFocusLast(last)
      setOpen(true)
    }

    const onMenuKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
      const list = items(menuRef.current)
      const index = list.indexOf(document.activeElement as HTMLElement)
      const go = (i: number) => {
        event.preventDefault()
        list[(i + list.length) % list.length]?.focus()
      }
      if (event.key === 'ArrowDown') go(index + 1)
      else if (event.key === 'ArrowUp') go(index - 1)
      else if (event.key === 'Home') go(0)
      else if (event.key === 'End') go(list.length - 1)
      else if (event.key === 'Escape') {
        event.preventDefault()
        close(true)
      } else if (event.key === 'Tab') close(false)
      else if (event.key.length === 1 && /\S/.test(event.key)) {
        // Type-ahead: jump to the next item that starts with the letter.
        const key = event.key.toLowerCase()
        const order = [...list.slice(index + 1), ...list.slice(0, index + 1)]
        order.find((el) => el.textContent?.trim().toLowerCase().startsWith(key))?.focus()
      }
    }

    // A chosen item closes the menu and returns focus to the trigger.
    const onMenuClick = (event: MouseEvent<HTMLDivElement>) => {
      const item = (event.target as HTMLElement).closest('[role^="menuitem"]')
      if (item && item.getAttribute('aria-disabled') !== 'true') close(true)
    }

    const setMenuRef = (node: HTMLDivElement | null) => {
      menuRef.current = node
      if (typeof ref === 'function') ref(node)
      else if (ref) ref.current = node
    }

    const triggerElement = isValidElement(trigger)
      ? cloneElement(trigger, {
          ref: (node: HTMLElement | null) => {
            triggerRef.current = node
            const own = trigger.props.ref
            if (typeof own === 'function') own(node)
            else if (own) (own as { current: HTMLElement | null }).current = node
          },
          id: trigger.props.id ?? triggerId,
          'aria-haspopup': 'menu',
          'aria-expanded': open,
          'aria-controls': open ? menuId : undefined,
          onClick: (event: MouseEvent<HTMLElement>) => {
            trigger.props.onClick?.(event)
            if (event.defaultPrevented) return
            if (open) close(false)
            else openMenu()
          },
          onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
            trigger.props.onKeyDown?.(event)
            if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
              event.preventDefault()
              openMenu(event.key === 'ArrowUp')
            }
          },
        })
      : trigger

    return (
      <span ref={rootRef} className={styles.root}>
        {triggerElement}
        {open ? (
          <div
            {...rest}
            ref={setMenuRef}
            id={menuId}
            role="menu"
            aria-labelledby={trigger.props.id ?? triggerId}
            className={[styles.menu, styles[placement], styles[align], className].filter(Boolean).join(' ')}
            onKeyDown={onMenuKeyDown}
            onClick={onMenuClick}
          >
            {children}
          </div>
        ) : null}
      </span>
    )
  },
)
DropdownMenu.displayName = 'DropdownMenu'

export interface MenuItemProps extends Omit<ComponentPropsWithoutRef<'div'>, 'onSelect'> {
  /** 20px icon before the label (Figma: Show icon). */
  icon?: ReactNode
  /** Marks a chosen option with a check (Figma: State Selected); the item becomes a `menuitemradio`. */
  selected?: boolean
  /** Shown but not available (Figma: State Disabled). */
  disabled?: boolean
  /** Called when the item is chosen with a click, Enter or Space. */
  onSelect?: () => void
  children: ReactNode
}

const check = (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="m4.5 10.5 3.5 3.5 7.5-8" />
  </svg>
)

export const MenuItem = forwardRef<HTMLDivElement, MenuItemProps>(
  ({ icon, selected, disabled = false, onSelect, children, className, onClick, onKeyDown, ...rest }, ref) => {
    const choose = () => {
      if (!disabled) onSelect?.()
    }
    return (
      <div
        ref={ref}
        role={selected === undefined ? 'menuitem' : 'menuitemradio'}
        aria-checked={selected === undefined ? undefined : selected}
        aria-disabled={disabled || undefined}
        tabIndex={-1}
        className={[styles.item, selected ? styles.selected : null, className].filter(Boolean).join(' ')}
        onClick={(event) => {
          onClick?.(event)
          if (disabled) event.stopPropagation()
          else choose()
        }}
        onKeyDown={(event) => {
          onKeyDown?.(event)
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            event.currentTarget.click()
          }
        }}
        {...rest}
      >
        {icon ? (
          <span className={styles.icon} aria-hidden="true">
            {icon}
          </span>
        ) : null}
        <span className={`${styles.label} text-body-m-medium`}>{children}</span>
        {selected ? (
          <span className={styles.check} aria-hidden="true">
            {check}
          </span>
        ) : null}
      </div>
    )
  },
)
MenuItem.displayName = 'MenuItem'
