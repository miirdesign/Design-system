import { expect } from 'storybook/test'

/** Project rule: clickable elements have a hit area of at least 48x48 CSS px (Button: 44x44). */
export const TOUCH_TARGET = 48

/** Buttons only need WCAG 2.5.5 (AAA) = 44px; icon-only controls keep 48px. */
export const TOUCH_MIN = 44

/**
 * Checks the touch target with real hit-testing. The clickable area can be larger than
 * what is drawn (padding, or a pseudo-element), so measuring the element is not enough:
 * the four corners of a 48x48 square centred on the element must land on the element or
 * one of its descendants.
 *
 * Render the component on its own in the story: neighbours would steal clicks.
 * Pass the element that receives the click (for checkbox, radio and toggle: the <label>).
 * (WCAG 2.2 asks for 24px at AA and 44px at AAA; 48px is this design system's rule.)
 */
export function expectTouchTarget(el: HTMLElement, size = TOUCH_TARGET) {
  el.scrollIntoView({ block: 'center', inline: 'center' })
  const { left, top, width, height } = el.getBoundingClientRect()
  const cx = left + width / 2
  const cy = top + height / 2
  const half = size / 2 - 1
  const corners = [
    [-half, -half],
    [half, -half],
    [-half, half],
    [half, half],
  ] as const
  for (const [dx, dy] of corners) {
    const hit = document.elementFromPoint(cx + dx, cy + dy)
    expect(hit !== null && (hit === el || el.contains(hit)), `corner ${dx},${dy} is outside the ${size}px target`).toBe(true)
  }
}
