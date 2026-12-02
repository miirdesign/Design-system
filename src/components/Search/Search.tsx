import {
  forwardRef,
  useCallback,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type ComponentPropsWithoutRef,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import { IconButton } from '../IconButton'
import styles from './Search.module.css'

export interface SearchProps extends Omit<ComponentPropsWithoutRef<'input'>, 'type' | 'size'> {
  /** Visible label above the field. Without it, pass `aria-label` (for example "Buscar productos"). */
  label?: ReactNode
  /** Accessible name of the clear button (localise it). */
  clearLabel?: string
  /** Called after the field is cleared with the button or with Escape. `onChange` also fires with an empty value. */
  onClear?: () => void
  /** Wraps the field in a `role="search"` landmark. Turn it off when it is already inside a `<search>` or a form with `role="search"`. */
  landmark?: boolean
  /** Class applied to the outer container. */
  className?: string
}

const SearchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true" focusable="false">
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
)

const ClearIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
    <path d="m6 6 12 12M18 6 6 18" />
  </svg>
)

/** Sets the value the way the browser does, so React's onChange fires for controlled and uncontrolled fields. */
function setNativeValue(el: HTMLInputElement, value: string) {
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set
  setter?.call(el, value)
  el.dispatchEvent(new Event('input', { bubbles: true }))
}

export const Search = forwardRef<HTMLInputElement, SearchProps>(
  (
    {
      label,
      clearLabel = 'Clear search',
      onClear,
      landmark = true,
      id,
      value,
      defaultValue,
      onChange,
      onKeyDown,
      disabled,
      readOnly,
      placeholder = 'Search',
      className,
      ...rest
    },
    forwardedRef,
  ) => {
    const autoId = useId()
    const inputId = id ?? autoId
    const innerRef = useRef<HTMLInputElement | null>(null)
    const controlled = value !== undefined
    const [uncontrolledFilled, setUncontrolledFilled] = useState(() => String(defaultValue ?? '').length > 0)
    const filled = controlled ? String(value).length > 0 : uncontrolledFilled

    const setRef = useCallback(
      (node: HTMLInputElement | null) => {
        innerRef.current = node
        if (typeof forwardedRef === 'function') forwardedRef(node)
        else if (forwardedRef) forwardedRef.current = node
      },
      [forwardedRef],
    )

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
      if (!controlled) setUncontrolledFilled(event.target.value.length > 0)
      onChange?.(event)
    }

    const clear = () => {
      const el = innerRef.current
      if (!el) return
      setNativeValue(el, '')
      el.focus()
      onClear?.()
    }

    const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
      onKeyDown?.(event)
      if (event.defaultPrevented) return
      if (event.key === 'Escape' && filled && !readOnly) {
        event.preventDefault()
        clear()
      }
    }

    const field = (
      <div className={styles.root} data-disabled={disabled ? '' : undefined}>
        <span className={styles.icon}>
          <SearchIcon />
        </span>
        <input
          {...rest}
          ref={setRef}
          id={inputId}
          type="search"
          className={styles.input}
          value={value}
          defaultValue={defaultValue}
          placeholder={placeholder}
          disabled={disabled}
          readOnly={readOnly}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
        />
        {filled && !disabled && !readOnly ? (
          <IconButton
            variant="ghost"
            size="sm"
            aria-label={clearLabel}
            aria-controls={inputId}
            icon={ClearIcon}
            onClick={clear}
          />
        ) : null}
      </div>
    )

    return (
      <div
        className={[styles.container, className].filter(Boolean).join(' ')}
        role={landmark ? 'search' : undefined}
        // The landmark takes the field's name so several search regions on a page stay distinguishable.
        aria-labelledby={landmark && label != null ? `${inputId}-label` : undefined}
        aria-label={landmark && label == null ? rest['aria-label'] : undefined}
      >
        {label != null ? (
          <label id={`${inputId}-label`} className={styles.label} htmlFor={inputId} data-disabled={disabled ? '' : undefined}>
            {label}
          </label>
        ) : null}
        {field}
      </div>
    )
  },
)
Search.displayName = 'Search'
