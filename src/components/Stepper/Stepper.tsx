import { forwardRef, type ComponentPropsWithoutRef } from 'react'
import styles from './Stepper.module.css'

export interface StepperProps extends ComponentPropsWithoutRef<'div'> {
  /** Step names, in order. */
  steps: string[]
  /** Index of the current step, starting at 0. Earlier steps are complete. */
  current: number
  /** mobile: counter, current step, progress and next step. desktop: every step in a row (Figma: Device). */
  device?: 'mobile' | 'desktop'
  /** Counter text on mobile (localise it). */
  counterLabel?: (current: number, total: number) => string
  /** Next-step text on mobile (localise it). */
  nextLabel?: (step: string) => string
  /** Hidden text after complete steps on desktop (localise it). */
  completeLabel?: string
  /** Name of the stepper, e.g. the task it belongs to. */
  'aria-label'?: string
}

const check = (
  <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m4 9.5 3 3 7-7" />
  </svg>
)

/** Shows progress through a task split into steps. Based on Material and Carbon progress indicators. */
export const Stepper = forwardRef<HTMLDivElement, StepperProps>(
  (
    {
      steps,
      current,
      device = 'mobile',
      counterLabel = (c, t) => `Step ${c} of ${t}`,
      nextLabel = (s) => `Next: ${s}`,
      completeLabel = 'complete',
      'aria-label': label = 'Progress',
      className,
      ...rest
    },
    ref,
  ) => {
    const index = Math.min(Math.max(current, 0), steps.length - 1)
    const classes = [styles.root, styles[device], className].filter(Boolean).join(' ')

    if (device === 'mobile') {
      const next = steps[index + 1]
      return (
        <div ref={ref} role="group" aria-label={label} className={classes} {...rest}>
          <span className={`${styles.counter} text-caption-medium`}>{counterLabel(index + 1, steps.length)}</span>
          <span className={`${styles.currentName} text-body-m-bold`} aria-current="step">
            {steps[index]}
          </span>
          <span className={styles.progress} aria-hidden="true">
            {steps.map((step, i) => (
              <span key={step} className={[styles.segment, i <= index ? styles.done : null].filter(Boolean).join(' ')} />
            ))}
          </span>
          {next ? <span className={`${styles.next} text-caption-regular`}>{nextLabel(next)}</span> : null}
        </div>
      )
    }

    return (
      <div ref={ref} className={classes} {...rest}>
        <ol className={styles.list} aria-label={label}>
          {steps.map((step, i) => {
            const state = i < index ? 'complete' : i === index ? 'current' : 'upcoming'
            return (
              <li key={step} className={[styles.step, styles[state]].join(' ')} aria-current={state === 'current' ? 'step' : undefined}>
                <span className={`${styles.circle} text-body-s-bold`} aria-hidden="true">
                  {state === 'complete' ? check : i + 1}
                </span>
                <span className={`${styles.label} ${state === 'current' ? 'text-body-s-bold' : 'text-body-s-medium'}`}>
                  {step}
                  {state === 'complete' ? <span className={styles.hidden}>, {completeLabel}</span> : null}
                </span>
              </li>
            )
          })}
        </ol>
      </div>
    )
  },
)
Stepper.displayName = 'Stepper'
