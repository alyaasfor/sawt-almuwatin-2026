// K5 — Notifications / updates list
import { AlarmClock, Archive, Check, CircleAlert, Eye, Forward, RefreshCw } from 'lucide-react'
import Button from './Button'
import { timeAgo } from '../utils/formatDate'

const ALERT = { icon: CircleAlert, colors: 'bg-umber-50 text-umber-500' }

// Icon and colors per complaint status
const STATUS_KINDS = {
  received: { icon: Check, colors: 'bg-forest-50 text-forest-700' },
  review: { icon: Eye, colors: 'bg-forest-50 text-forest-700' },
  assigned: { icon: Forward, colors: 'bg-forest-50 text-forest-700' },
  in_progress: { icon: RefreshCw, colors: 'bg-forest-50 text-forest-700' },
  resolved: { icon: Check, colors: 'bg-forest-700 text-white' },
  closed: { icon: Archive, colors: 'bg-wheat-50 text-wheat-600' },
  rejected: ALERT,
}

// Icon and colors per staff notification type; «status_changed» uses the new status instead
const TYPE_KINDS = {
  assigned: STATUS_KINDS.assigned,
  reminder: { icon: AlarmClock, colors: 'bg-wheat-50 text-wheat-600' },
  late: ALERT,
  new: STATUS_KINDS.received,
  returned: STATUS_KINDS.review,
  awaiting_close: STATUS_KINDS.resolved,
}

const kindOf = ({ type, status }) => (type === 'status_changed' ? STATUS_KINDS[status] : TYPE_KINDS[type]) ?? STATUS_KINDS.in_progress

// items = [{ id, type, status?, title, text, createdAt, unread?, to? }]; «to» adds a «عرض» button, which calls onOpen(id)
export default function NotificationList({ items, empty = 'لا توجد تحديثات بعد', onOpen }) {
  if (items.length === 0) return <p className="py-6 text-center text-table text-ink-2">{empty}</p>

  return (
    <ul>
      {items.map((item) => {
        const { id, title, text, createdAt, unread, to } = item
        const { icon: Icon, colors } = kindOf(item)

        return (
          <li key={id} className={`flex items-center gap-3 border-t border-line-2 px-2 py-3 first:border-t-0 ${unread ? 'bg-unread' : ''}`}>
            <span className={`size-2 shrink-0 rounded-full ${unread ? 'bg-forest-500' : ''}`} />
            <span className={`flex size-9 shrink-0 items-center justify-center rounded-icon ${colors}`}>
              <Icon size={18} />
            </span>
            <div className="min-w-0 flex-1">
              <b className="block text-table text-ink">{title}</b>
              <span className="block truncate text-label text-ink-2">{text}</span>
            </div>
            <time dateTime={createdAt} className="shrink-0 text-caption text-ink-2">
              {timeAgo(createdAt)}
            </time>
            {to && (
              <Button to={to} variant="secondary" size="sm" onClick={() => onOpen?.(id)}>
                عرض
              </Button>
            )}
          </li>
        )
      })}
    </ul>
  )
}