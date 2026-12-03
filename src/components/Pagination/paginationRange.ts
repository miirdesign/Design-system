/**
 * Page numbers to show: at most 5 slots (Figma: 1 2 3 … 10), so the whole row fits in 328px.
 * `null` is an ellipsis.
 */
export function paginationRange(page: number, total: number): (number | null)[] {
  if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1)
  if (page <= 3) return [1, 2, 3, null, total]
  if (page >= total - 2) return [1, null, total - 2, total - 1, total]
  return [1, null, page, null, total]
}
