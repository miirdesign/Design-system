import { expect } from 'storybook/test'

/** Narrowest width every component must survive without horizontal overflow (small phone, 320px minus gutters). */
export const NARROW = 240

/**
 * Responsive check: nothing inside `wrapper` may stick out of it horizontally.
 * Elements are measured with getBoundingClientRect, so text that overflows its box is caught too
 * (scrollWidth catches content that is clipped or scrolled).
 */
export function expectNoHorizontalOverflow(wrapper: HTMLElement) {
  const box = wrapper.getBoundingClientRect()
  const offenders: string[] = []
  for (const el of wrapper.querySelectorAll<HTMLElement>('*')) {
    const r = el.getBoundingClientRect()
    if (r.width === 0 || r.height === 0) continue
    // The invisible hit-area pseudo-element (::after) legitimately extends past small controls.
    const hitArea = (node: Element) => getComputedStyle(node, '::after').content !== 'none'
    const hasHitArea = hitArea(el) || Array.from(el.children).some(hitArea)
    if (!hasHitArea && el.scrollWidth > el.clientWidth + 1 && getComputedStyle(el).overflowX === 'visible' && el.clientWidth > 0 && el.tagName !== 'svg') {
      offenders.push(`${el.tagName}.${el.className} scrollWidth ${el.scrollWidth} > clientWidth ${el.clientWidth}`)
    }
    // Content of a box that clips or scrolls sideways (a scrolling tab bar, a progress track) is not overflow.
    if (insideClip(el, wrapper)) continue
    if (r.right > box.right + 0.5 || r.left < box.left - 0.5) {
      offenders.push(`${el.tagName}.${el.className} [${Math.round(r.left)}..${Math.round(r.right)}] outside [${Math.round(box.left)}..${Math.round(box.right)}]`)
    }
  }
  expect(offenders, offenders.join('\n')).toEqual([])
  expect(wrapper.scrollWidth, 'wrapper scrolls horizontally').toBeLessThanOrEqual(Math.ceil(box.width))
}

function insideClip(el: HTMLElement, wrapper: HTMLElement) {
  for (let p = el.parentElement; p && p !== wrapper; p = p.parentElement) {
    if (getComputedStyle(p).overflowX !== 'visible') return true
  }
  return false
}
