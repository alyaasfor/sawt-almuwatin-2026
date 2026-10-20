// K18 — Shared chart styles · Alia

// Series colors in brand order (chart-7 for rejected/alerts only)
export const COLORS = [
  'var(--color-chart-1)',
  'var(--color-chart-2)',
  'var(--color-chart-3)',
  'var(--color-chart-4)',
  'var(--color-chart-5)',
  'var(--color-chart-6)',
  'var(--color-chart-7)',
]

// Axis labels
export const TICK = { fill: 'var(--color-ink-2)', fontSize: 'var(--text-caption)' }

// Tooltip box and text
export const TOOLTIP = {
  contentStyle: { borderRadius: 'var(--radius-btn)', borderColor: 'var(--color-line)', fontSize: 'var(--text-label)' },
  itemStyle: { color: 'var(--color-ink)' },
}