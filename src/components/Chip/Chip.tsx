import { forwardRef, useState, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import styles from './Chip.module.css'

export type ChipType = 'filter' | 'input' | 'assist'

export interface ChipProps extends Omit<ComponentPropsWithoutRef<'button'>, 'type' | 'children'> {
  /** Figma: Type. `filter` turns on and off (aria-pressed), `input` is a value the person entered and can remove, `assist` starts an action. */
  type?: ChipType
  /** Visible text (Figma: Label). */
  children: ReactNode
  /** Leading icon (Figma: Icon / Show icon). Decorative. Filter chips show a check mark instead while selected. */
  icon?: ReactNode
  /** Filter only: selected state (controlled). */
  selected?: boolean
  /** Filter only: initial selected state (uncontrolled). */
  defaultSelected?: boolean
  /** Filter only: called with the new state when the chip is toggled. */
  onSelectedChange?: (selected: boolean) => void
  /** Input only: called when the remove button is pressed. Without it, no remove button is shown. */
  onRemove?: () => void
  /** Input only: accessible name of the remove button. The chip text is added after it ("Remove Label"). */
  removeLabel?: string
}

const Check = (
  <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="m3.5 9.5 3.5 3.5 7.5-8" />
  </svg>
)

const Close = (
  <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
    <path d="m4.5 4.5 9 9M13.5 4.5l-9 9" />
  </svg>
)

const textOf = (node: ReactNode): string =>
  typeof node === 'string' || typeof node === 'number' ? String(node) : ''

/** Compact element to filter content, show an entered value or start an action. Based on Material chips and Carbon Tag. */
export const Chip = forwardRef<HTMLButtonElement, ChipProps>(
  (
    {
      type = 'filter',
      children,
      icon,
      selected: selectedProp,
      defaultSelected = false,
      onSelectedChange,
      onRemove,
      removeLabel = 'Remove',
      disabled,
      className,
      onClick,
      ...rest
    },
    ref,
  ) => {
    const [selectedState, setSelectedState] = useState(defaultSelected)
    const selected = type === 'filter' && (selectedProp ?? selectedState)
    const lead = selected ? Check : icon
    const classes = [
      styles.root,
      styles[type],
      lead ? styles.withLead : null,
      selected ? styles.selected : null,
      disabled ? styles.disabled : null,
      className,
    ]
      .filter(Boolean)
      .join(' ')

    const content = (
      <>
        {lead ? (
          <span className={styles.icon} aria-hidden="true">
            {lead}
          </span>
        ) : null}
        <span className={`text-body-s-medium ${styles.label}`}>{children}</span>
      </>
    )

    if (type === 'input') {
      const name = textOf(children)
      return (
        <span className={[classes, onRemove ? styles.removable : null].filter(Boolean).join(' ')}>
          {content}
          {onRemove ? (
            <button
              ref={ref}
              type="button"
              className={styles.remove}
              aria-label={name ? `${removeLabel} ${name}` : removeLabel}
              disabled={disabled}
              onClick={onRemove}
              {...rest}
            >
              <span className={styles.icon} aria-hidden="true">
                {Close}
              </span>
            </button>
          ) : null}
        </span>
      )
    }

    return (
      <button
        ref={ref}
        type="button"
        className={`${classes} ${styles.button}`}
        aria-pressed={type === 'filter' ? selected : undefined}
        disabled={disabled}
        onClick={(event) => {
          onClick?.(event)
          if (event.defaultPrevented || type !== 'filter') return
          const next = !selected
          if (selectedProp === undefined) setSelectedState(next)
          onSelectedChange?.(next)
        }}
        {...rest}
      >
        {content}
      </button>
    )
  },
)
Chip.displayName = 'Chip'
