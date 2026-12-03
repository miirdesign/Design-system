import {
  createContext,
  forwardRef,
  useContext,
  useId,
  useState,
  type ComponentPropsWithoutRef,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import styles from './Tabs.module.css'

interface TabsContextValue {
  value: string | undefined
  select: (value: string) => void
  idFor: (kind: 'tab' | 'panel', value: string) => string
}

const TabsContext = createContext<TabsContextValue | null>(null)

function useTabs(component: string) {
  const ctx = useContext(TabsContext)
  if (!ctx) throw new Error(`<${component}> must be used inside <Tabs>`)
  return ctx
}

export interface TabsProps extends Omit<ComponentPropsWithoutRef<'div'>, 'defaultValue' | 'onChange'> {
  /** Selected tab (controlled). */
  value?: string
  /** Initially selected tab (uncontrolled). */
  defaultValue?: string
  /** Called with the value of the tab that becomes selected. */
  onValueChange?: (value: string) => void
  /** `TabList` and `TabPanel`s. */
  children: ReactNode
}

/** Moves between views of related content at the same level. Based on Material and Carbon tabs (WAI-ARIA tabs pattern). */
export const Tabs = forwardRef<HTMLDivElement, TabsProps>(
  ({ value: valueProp, defaultValue, onValueChange, className, children, ...rest }, ref) => {
    const base = useId()
    const [inner, setInner] = useState(defaultValue)
    const value = valueProp ?? inner
    const ctx: TabsContextValue = {
      value,
      select: (v) => {
        if (valueProp === undefined) setInner(v)
        onValueChange?.(v)
      },
      idFor: (kind, v) => `${base}-${kind}-${v.replace(/\s+/g, '-')}`,
    }
    return (
      <TabsContext.Provider value={ctx}>
        <div ref={ref} className={[styles.root, className].filter(Boolean).join(' ')} {...rest}>
          {children}
        </div>
      </TabsContext.Provider>
    )
  },
)
Tabs.displayName = 'Tabs'

export interface TabListProps extends ComponentPropsWithoutRef<'div'> {
  /** Name of the tab list, e.g. the section it belongs to. */
  'aria-label'?: string
  children: ReactNode
}

/** Full-bleed row of tabs. Scrolls sideways when the tabs do not fit. */
export const TabList = forwardRef<HTMLDivElement, TabListProps>(({ className, onKeyDown, children, ...rest }, ref) => {
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event)
    const tabs = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]:not(:disabled)'))
    const index = tabs.indexOf(document.activeElement as HTMLButtonElement)
    if (index < 0) return
    const next = {
      ArrowRight: tabs[(index + 1) % tabs.length],
      ArrowLeft: tabs[(index - 1 + tabs.length) % tabs.length],
      Home: tabs[0],
      End: tabs[tabs.length - 1],
    }[event.key]
    if (!next) return
    event.preventDefault()
    next.focus()
    next.click()
  }
  return (
    <div ref={ref} role="tablist" className={[styles.list, className].filter(Boolean).join(' ')} onKeyDown={handleKeyDown} {...rest}>
      {children}
    </div>
  )
})
TabList.displayName = 'TabList'

export interface TabProps extends Omit<ComponentPropsWithoutRef<'button'>, 'value'> {
  /** Identifies the tab and its panel. */
  value: string
  children: ReactNode
}

export const Tab = forwardRef<HTMLButtonElement, TabProps>(({ value, className, onClick, children, ...rest }, ref) => {
  const ctx = useTabs('Tab')
  const selected = ctx.value === value
  return (
    <button
      ref={ref}
      type="button"
      role="tab"
      id={ctx.idFor('tab', value)}
      aria-selected={selected}
      aria-controls={ctx.idFor('panel', value)}
      tabIndex={selected ? 0 : -1}
      className={[styles.tab, selected ? styles.selected : null, className].filter(Boolean).join(' ')}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented) ctx.select(value)
      }}
      {...rest}
    >
      <span className={selected ? 'text-body-m-bold' : 'text-body-m-medium'}>{children}</span>
    </button>
  )
})
Tab.displayName = 'Tab'

export interface TabPanelProps extends ComponentPropsWithoutRef<'div'> {
  value: string
  children: ReactNode
}

export const TabPanel = forwardRef<HTMLDivElement, TabPanelProps>(({ value, className, children, ...rest }, ref) => {
  const ctx = useTabs('TabPanel')
  const selected = ctx.value === value
  return (
    <div
      ref={ref}
      role="tabpanel"
      id={ctx.idFor('panel', value)}
      aria-labelledby={ctx.idFor('tab', value)}
      hidden={!selected}
      tabIndex={0}
      className={[styles.panel, className].filter(Boolean).join(' ')}
      {...rest}
    >
      {selected ? children : null}
    </div>
  )
})
TabPanel.displayName = 'TabPanel'
