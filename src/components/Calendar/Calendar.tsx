import { forwardRef, useEffect, useId, useRef, useState, type ComponentPropsWithoutRef, type KeyboardEvent } from 'react'
import { IconButton } from '../IconButton'
import styles from './Calendar.module.css'

export interface CalendarProps extends Omit<ComponentPropsWithoutRef<'div'>, 'onChange' | 'defaultValue'> {
  /** Selected date (controlled). */
  value?: Date | null
  /** Initially selected date (uncontrolled). */
  defaultValue?: Date | null
  /** Called with the chosen date. */
  onChange?: (date: Date) => void
  /** Month shown first. Defaults to the selected date or today. */
  defaultMonth?: Date
  /** Earliest date that can be chosen. */
  min?: Date
  /** Latest date that can be chosen. */
  max?: Date
  /** Extra rule for dates that cannot be chosen (Figma: Calendar Day Disabled). */
  isDateDisabled?: (date: Date) => boolean
  /** Locale for month and day names, e.g. "es-ES". */
  locale?: string
  /** First day of the week: 0 Sunday, 1 Monday. */
  weekStartsOn?: 0 | 1
  /** Accessible names of the month buttons (localise them). */
  previousMonthLabel?: string
  nextMonthLabel?: string
  /** "Today", used to mark today's date for screen readers. Defaults to the real date. */
  today?: Date
}

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate())
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)
const addMonths = (d: Date, n: number) => {
  const target = new Date(d.getFullYear(), d.getMonth() + n, 1)
  const last = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate()
  return new Date(target.getFullYear(), target.getMonth(), Math.min(d.getDate(), last))
}
const sameDay = (a?: Date | null, b?: Date | null) =>
  !!a && !!b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()
const sameMonth = (a: Date, b: Date) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth()

const chevron = (d: string) => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
)

/**
 * Month grid to pick a date (WAI-ARIA date picker grid). Based on Material and Carbon date pickers.
 * Arrows move a day or a week, Home and End go to the start and end of the week, Page Up and Page Down change month.
 */
export const Calendar = forwardRef<HTMLDivElement, CalendarProps>(
  (
    {
      value,
      defaultValue = null,
      onChange,
      defaultMonth,
      min,
      max,
      isDateDisabled,
      locale = 'en-US',
      weekStartsOn = 1,
      previousMonthLabel = 'Previous month',
      nextMonthLabel = 'Next month',
      today: todayProp,
      className,
      ...rest
    },
    ref,
  ) => {
    const titleId = `${useId()}-title`
    const today = startOfDay(todayProp ?? new Date())
    const [inner, setInner] = useState<Date | null>(defaultValue)
    const selected = value === undefined ? inner : value
    const [focused, setFocused] = useState<Date>(startOfDay(selected ?? defaultMonth ?? today))
    const [moveFocus, setMoveFocus] = useState(false)
    const gridRef = useRef<HTMLTableElement>(null)

    useEffect(() => {
      if (!moveFocus) return
      gridRef.current?.querySelector<HTMLButtonElement>('button[tabindex="0"]')?.focus()
      setMoveFocus(false)
    }, [moveFocus, focused])

    const disabled = (d: Date) =>
      (min !== undefined && d < startOfDay(min)) || (max !== undefined && d > startOfDay(max)) || !!isDateDisabled?.(d)

    const choose = (d: Date) => {
      if (disabled(d)) return
      if (value === undefined) setInner(d)
      onChange?.(d)
    }

    // Always 6 weeks, like Figma, so the height does not jump between months.
    const first = new Date(focused.getFullYear(), focused.getMonth(), 1)
    const offset = (first.getDay() - weekStartsOn + 7) % 7
    const gridStart = addDays(first, -offset)
    const weeks = Array.from({ length: 6 }, (_, w) => Array.from({ length: 7 }, (_, d) => addDays(gridStart, w * 7 + d)))

    const monthTitle = new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }).format(focused)
    const weekdayShort = new Intl.DateTimeFormat(locale, { weekday: 'narrow' })
    const weekdayLong = new Intl.DateTimeFormat(locale, { weekday: 'long' })
    const fullDate = new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

    const onKeyDown = (event: KeyboardEvent<HTMLTableElement>) => {
      const dow = (focused.getDay() - weekStartsOn + 7) % 7
      const next = {
        ArrowRight: addDays(focused, 1),
        ArrowLeft: addDays(focused, -1),
        ArrowDown: addDays(focused, 7),
        ArrowUp: addDays(focused, -7),
        Home: addDays(focused, -dow),
        End: addDays(focused, 6 - dow),
        PageDown: addMonths(focused, 1),
        PageUp: addMonths(focused, -1),
      }[event.key]
      if (!next) return
      event.preventDefault()
      setFocused(next)
      setMoveFocus(true)
    }

    return (
      <div ref={ref} className={[styles.root, className].filter(Boolean).join(' ')} {...rest}>
        <div className={styles.header}>
          <IconButton
            variant="ghost"
            size="sm"
            aria-label={previousMonthLabel}
            icon={chevron('m12.5 5-5 5 5 5')}
            onClick={() => setFocused(addMonths(focused, -1))}
          />
          <h2 id={titleId} className={`${styles.title} text-body-m-bold`} aria-live="polite">
            {monthTitle}
          </h2>
          <IconButton
            variant="ghost"
            size="sm"
            aria-label={nextMonthLabel}
            icon={chevron('m7.5 5 5 5-5 5')}
            onClick={() => setFocused(addMonths(focused, 1))}
          />
        </div>
        <table ref={gridRef} role="grid" aria-labelledby={titleId} className={styles.grid} onKeyDown={onKeyDown}>
          <thead>
            <tr>
              {weeks[0].map((d) => (
                <th key={d.getDay()} scope="col" abbr={weekdayLong.format(d)} className={`${styles.weekday} text-caption-medium`}>
                  {weekdayShort.format(d)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {weeks.map((week) => (
              <tr key={week[0].toISOString()}>
                {week.map((d) => {
                  const outside = !sameMonth(d, focused)
                  const isSelected = sameDay(d, selected)
                  const isToday = sameDay(d, today)
                  const off = disabled(d)
                  return (
                    <td key={d.toISOString()} role="gridcell" aria-selected={isSelected} className={styles.cell}>
                      <button
                        type="button"
                        tabIndex={sameDay(d, focused) ? 0 : -1}
                        aria-label={fullDate.format(d)}
                        aria-current={isToday ? 'date' : undefined}
                        aria-disabled={off || undefined}
                        className={[
                          styles.day,
                          isSelected ? `${styles.selected} text-body-s-bold` : isToday ? `${styles.today} text-body-s-bold` : 'text-body-s-medium',
                          outside ? styles.outside : null,
                        ]
                          .filter(Boolean)
                          .join(' ')}
                        onClick={() => {
                          setFocused(d)
                          choose(d)
                        }}
                      >
                        {d.getDate()}
                      </button>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  },
)
Calendar.displayName = 'Calendar'
