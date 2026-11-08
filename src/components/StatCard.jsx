// K11 — Stat card

import { BOX } from './styles'

// Colors per tone
const TONES = {
  normal: { color: 'text-forest-700', box: 'bg-forest-50' },
  warning: { color: 'text-umber-500', box: 'bg-umber-50' },
}

export default function StatCard({ icon: Icon, value, label, hint, tone = 'normal' }) {
  const { color, box } = TONES[tone] ?? TONES.normal

  return (
    <div className={`flex min-h-22 items-center gap-3 p-4 ${BOX}`}>
      <span className={`flex size-10.5 shrink-0 items-center justify-center rounded-icon ${box} ${color}`}>
        <Icon size={20} />
      </span>
      <div className="min-w-0">
        <b className={`block text-xl font-bold md:text-stat ${color}`}>{value}</b>
        <span className="block text-label text-ink-2">{label}</span>
        {hint && <span className="block text-caption font-medium text-wheat-600">{hint}</span>}
      </div>
    </div>
  )
}