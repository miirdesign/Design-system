import {
  forwardRef,
  useId,
  useState,
  type ChangeEvent,
  type ComponentPropsWithoutRef,
  type CSSProperties,
  type ReactNode,
} from 'react'
import styles from './Slider.module.css'

type InputProps = Omit<ComponentPropsWithoutRef<'input'>, 'type' | 'value' | 'defaultValue' | 'onChange' | 'min' | 'max' | 'step' | 'size'>

interface SliderBaseProps {
  /** Visible label (Figma: Label). Without it, pass `aria-label`. */
  label?: ReactNode
  /** Lowest value (Figma: Min). */
  min?: number
  /** Highest value (Figma: Max). */
  max?: number
  /** Step between values. */
  step?: number
  /** Shows a dot for each step (Figma: Type=Discrete). Only drawn when there are 20 steps or fewer. */
  ticks?: boolean
  /** Shows the current value next to the label (Figma: Show value). */
  showValue?: boolean
  /** Shows min and max under the track (Figma: Show min/max). */
  showMinMax?: boolean
  /** Shows the value in a bubble above the thumb while dragging (Figma: Show value label). */
  showValueLabel?: boolean
  /** Icon before the track (Figma: Start icon), e.g. minus or a quiet speaker. Decorative. */
  startIcon?: ReactNode
  /** Icon after the track (Figma: End icon). Decorative. */
  endIcon?: ReactNode
  /** Formats values for display and for screen readers (aria-valuetext), e.g. `(v) => `${v} %``. */
  formatValue?: (value: number) => string
  disabled?: boolean
  className?: string
}

export interface SliderProps extends SliderBaseProps, InputProps {
  value?: number
  defaultValue?: number
  /** Called with the new value while the thumb moves. */
  onValueChange?: (value: number) => void
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void
}

export interface RangeSliderProps extends SliderBaseProps {
  value?: [number, number]
  defaultValue?: [number, number]
  onValueChange?: (value: [number, number]) => void
  /** Accessible names of the two thumbs; the label is added before them ("Price, minimum"). */
  thumbLabels?: [string, string]
  'aria-label'?: string
  id?: string
}

const pct = (v: number, min: number, max: number) => (max === min ? 0 : (v - min) / (max - min))
const fmt = (f: SliderBaseProps['formatValue'], v: number) => (f ? f(v) : String(v))

function Frame({
  id,
  label,
  valueText,
  showValue,
  showMinMax,
  min,
  max,
  formatValue,
  startIcon,
  endIcon,
  disabled,
  className,
  children,
}: SliderBaseProps & { id: string; valueText: string; children: ReactNode; min: number; max: number }) {
  return (
    <div className={[styles.root, disabled ? styles.disabled : null, className].filter(Boolean).join(' ')}>
      {(label != null || showValue) && (
        <div className={styles.header}>
          {label != null && (
            <span id={`${id}-label`} className={`text-body-s-medium ${styles.label}`}>
              {label}
            </span>
          )}
          {showValue && (
            <output htmlFor={id} className={`text-body-s-medium ${styles.value}`} aria-hidden="true">
              {valueText}
            </output>
          )}
        </div>
      )}
      <div className={styles.control}>
        {startIcon ? <span className={styles.icon} aria-hidden="true">{startIcon}</span> : null}
        <div className={styles.track}>{children}</div>
        {endIcon ? <span className={styles.icon} aria-hidden="true">{endIcon}</span> : null}
      </div>
      {showMinMax && (
        <div className={`text-caption-regular ${styles.minMax}`} aria-hidden="true">
          <span>{fmt(formatValue, min)}</span>
          <span>{fmt(formatValue, max)}</span>
        </div>
      )}
    </div>
  )
}

function Ticks({ min, max, step, from, to }: { min: number; max: number; step: number; from: number; to: number }) {
  const count = Math.round((max - min) / step)
  if (!(count > 0 && count <= 20)) return null
  return (
    <span className={styles.ticks} aria-hidden="true">
      {Array.from({ length: count + 1 }, (_, i) => {
        const v = min + i * step
        const on = v >= from && v <= to
        return <span key={i} className={[styles.tick, on ? styles.tickOn : null].filter(Boolean).join(' ')} style={{ '--p': i / count } as CSSProperties} />
      })}
    </span>
  )
}

function Bubble({ show, value, p }: { show: boolean; value: string; p: number }) {
  if (!show) return null
  return (
    <span className={`text-caption-medium ${styles.bubble}`} style={{ '--p': p } as CSSProperties} aria-hidden="true">
      {value}
    </span>
  )
}

/** Picks a value in a range by dragging a thumb along a track. Native `input type="range"`. Based on Material and Carbon sliders. */
export const Slider = forwardRef<HTMLInputElement, SliderProps>(
  (
    {
      label,
      min = 0,
      max = 100,
      step = 1,
      ticks = false,
      showValue = true,
      showMinMax = true,
      showValueLabel = true,
      startIcon,
      endIcon,
      formatValue,
      disabled,
      className,
      value: valueProp,
      defaultValue,
      onValueChange,
      onChange,
      id: idProp,
      onPointerDown,
      onPointerUp,
      onBlur,
      ...rest
    },
    ref,
  ) => {
    const autoId = useId()
    const id = idProp ?? autoId
    const [inner, setInner] = useState(defaultValue ?? min)
    const [dragging, setDragging] = useState(false)
    const value = valueProp ?? inner
    const text = fmt(formatValue, value)
    const p = pct(value, min, max)
    return (
      <Frame {...{ id, label, showValue, showMinMax, min, max, formatValue, startIcon, endIcon, disabled, className }} valueText={text}>
        <span className={`${styles.rail} ${styles.fromStart}`} style={{ '--start': 0, '--end': p } as CSSProperties} aria-hidden="true" />
        {ticks && <Ticks min={min} max={max} step={step} from={min} to={value} />}
        <input
          {...rest}
          ref={ref}
          id={id}
          type="range"
          className={[styles.input, dragging ? styles.dragging : null].filter(Boolean).join(' ')}
          min={min}
          max={max}
          step={step}
          value={value}
          disabled={disabled}
          aria-labelledby={label != null && !rest['aria-label'] ? `${id}-label` : rest['aria-labelledby']}
          aria-valuetext={formatValue ? text : undefined}
          onChange={(e) => {
            const v = Number(e.target.value)
            if (valueProp === undefined) setInner(v)
            onValueChange?.(v)
            onChange?.(e)
          }}
          onPointerDown={(e) => {
            setDragging(true)
            onPointerDown?.(e)
          }}
          onPointerUp={(e) => {
            setDragging(false)
            onPointerUp?.(e)
          }}
          onBlur={(e) => {
            setDragging(false)
            onBlur?.(e)
          }}
        />
        <Bubble show={showValueLabel && dragging && !disabled} value={text} p={p} />
      </Frame>
    )
  },
)
Slider.displayName = 'Slider'

/** Slider with two thumbs to pick a range (Figma: Type=Range). Two native range inputs share one track. */
export function RangeSlider({
  label,
  min = 0,
  max = 100,
  step = 1,
  ticks = false,
  showValue = true,
  showMinMax = true,
  showValueLabel = true,
  startIcon,
  endIcon,
  formatValue,
  disabled,
  className,
  value: valueProp,
  defaultValue,
  onValueChange,
  thumbLabels = ['minimum', 'maximum'],
  'aria-label': ariaLabel,
  id: idProp,
}: RangeSliderProps) {
  const autoId = useId()
  const id = idProp ?? autoId
  const [inner, setInner] = useState<[number, number]>(defaultValue ?? [min, max])
  const [dragging, setDragging] = useState<0 | 1 | null>(null)
  const [lo, hi] = valueProp ?? inner
  const text = `${fmt(formatValue, lo)} – ${fmt(formatValue, hi)}`
  const name = typeof label === 'string' ? label : ariaLabel ?? ''
  const set = (i: 0 | 1, v: number) => {
    const next: [number, number] = i === 0 ? [Math.min(v, hi), hi] : [lo, Math.max(v, lo)]
    if (valueProp === undefined) setInner(next)
    onValueChange?.(next)
  }
  const thumb = (i: 0 | 1) => {
    const v = i === 0 ? lo : hi
    return (
      <input
        key={i}
        id={i === 0 ? id : `${id}-end`}
        type="range"
        className={[styles.input, styles.rangeInput, dragging === i ? styles.dragging : null].filter(Boolean).join(' ')}
        min={min}
        max={max}
        step={step}
        value={v}
        disabled={disabled}
        aria-label={name ? `${name}, ${thumbLabels[i]}` : thumbLabels[i]}
        aria-valuetext={formatValue ? fmt(formatValue, v) : undefined}
        onChange={(e) => set(i, Number(e.target.value))}
        onPointerDown={() => setDragging(i)}
        onPointerUp={() => setDragging(null)}
        onBlur={() => setDragging(null)}
      />
    )
  }
  return (
    <Frame {...{ id, label, showValue, showMinMax, min, max, formatValue, startIcon, endIcon, disabled, className }} valueText={text}>
      <span className={styles.rail} style={{ '--start': pct(lo, min, max), '--end': pct(hi, min, max) } as CSSProperties} aria-hidden="true" />
      {ticks && <Ticks min={min} max={max} step={step} from={lo} to={hi} />}
      {thumb(0)}
      {thumb(1)}
      <Bubble show={showValueLabel && dragging !== null && !disabled} value={fmt(formatValue, dragging === 1 ? hi : lo)} p={pct(dragging === 1 ? hi : lo, min, max)} />
    </Frame>
  )
}
