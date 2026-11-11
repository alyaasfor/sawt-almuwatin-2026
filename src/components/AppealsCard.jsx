// The citizen's appeals on a complaint, oldest first; nothing when there are none

import Card from './Card'
import { formatDate } from '../utils/formatDate'

const ORDINALS = ['الأول', 'الثاني']

export default function AppealsCard({ appeals }) {
  if (appeals.length === 0) return null

  return (
    <Card title="الاعتراضات">
      <ol className="flex flex-col gap-3">
        {appeals.map(({ time, reason }, index) => (
          <li key={time} className="flex flex-col gap-0.5 border-t border-line-2 pt-3 first:border-0 first:pt-0">
            <span className="text-label text-ink-2">
              الاعتراض {ORDINALS[index] ?? index + 1} · {formatDate(time)}
            </span>
            <p className="text-body text-ink">{reason}</p>
          </li>
        ))}
      </ol>
    </Card>
  )
}
