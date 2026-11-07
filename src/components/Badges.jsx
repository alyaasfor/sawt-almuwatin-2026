// K14 — Badges

import { PRIORITY_LABELS } from '../constants/priorities'
import { ROLE_LABELS } from '../constants/roles'
import { STATUS_LABELS } from '../constants/statuses'
import { daysText } from '../utils/formatDate'

// Shared shapes
const BASE = 'inline-flex items-center whitespace-nowrap'
const PILL = `${BASE} h-5.5 rounded-full px-2.5 text-badge font-medium`
const TAG = `${BASE} h-5 rounded-tag px-1.5 text-caption`

// Unknown values show in gray with their raw text, so a wrong value is easy to spot
const NEUTRAL = 'bg-line-2 text-ink-2'

// Complaint status colors; names come from STATUS_LABELS
const STATUS_COLORS = {
  received: 'bg-st-received-bg text-st-received-text',
  review: 'bg-st-review-bg text-st-review-text',
  assigned: 'bg-st-assigned-bg text-st-assigned-text',
  in_progress: 'bg-st-progress-bg text-st-progress-text',
  resolved: 'bg-st-resolved-bg text-st-resolved-text',
  closed: 'bg-st-closed-bg text-st-closed-text border border-st-closed-border',
  rejected: 'bg-st-rejected-bg text-st-rejected-text',
}

// Complaint priority colors: neutral, wheat, umber; names come from PRIORITY_LABELS
const PRIORITY_COLORS = {
  normal: NEUTRAL,
  medium: 'bg-wheat-50 text-wheat-800',
  high: 'bg-umber-50 text-umber-500',
}

// Account statuses — reuse a complaint status color
const ACCOUNT_STATUSES = {
  active: { label: 'نشط', tone: 'resolved' },
  pending: { label: 'بانتظار الاعتماد', tone: 'review' },
  suspended: { label: 'موقوف', tone: 'rejected' },
}

// Pill with dot — base for status badges
export function Badge({ colors, children }) {
  return (
    <span className={`${PILL} gap-1.5 ${colors}`}>
      <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-current" />
      {children}
    </span>
  )
}

// Complaint status badge
export function StatusBadge({ status, label }) {
  if (!status) return null

  return <Badge colors={STATUS_COLORS[status] ?? NEUTRAL}>{label ?? STATUS_LABELS[status] ?? status}</Badge>
}

// Account status badge
export function AccountBadge({ status }) {
  if (!status) return null
  const config = ACCOUNT_STATUSES[status] ?? { label: status }

  return <StatusBadge status={config.tone ?? status} label={config.label} />
}

// Priority badge
export function PriorityBadge({ priority, label }) {
  if (!priority) return null

  return <span className={`${TAG} font-medium ${PRIORITY_COLORS[priority] ?? NEUTRAL}`}>{label ?? PRIORITY_LABELS[priority] ?? priority}</span>
}

// User role badge
export function RoleBadge({ role }) {
  if (!role) return null

  return <span className={`${PILL} border border-wheat-400 bg-wheat-50 text-wheat-600`}>{ROLE_LABELS[role] ?? role}</span>
}

// Late flag, e.g. «متأخرة يومين»
export function LateFlag({ days }) {
  const text = days >= 1 ? `متأخرة ${daysText(days, 'يومًا', 'يومين')}` : 'متأخرة'
  return <span className={`${TAG} bg-umber-500 font-bold text-white`}>{text}</span>
}