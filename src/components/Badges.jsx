// K14 — Badges

import { PRIORITY_LABELS } from '../constants/priorities'
import { ROLE_LABELS } from '../constants/roles'
import { STATUS_LABELS } from '../constants/statuses'
import { daysText } from '../utils/formatDate'

// Shared shapes
const BASE = 'inline-flex items-center whitespace-nowrap'
const PILL = `${BASE} h-5.5 rounded-full px-2.5 text-badge font-medium`
const TAG = `${BASE} h-5 rounded-tag px-1.5 text-caption`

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
  normal: 'bg-line-2 text-ink-2',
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
      <span className="size-1.5 shrink-0 rounded-full bg-current" />
      {children}
    </span>
  )
}

// Complaint status badge
export function StatusBadge({ status, label }) {
  const colors = STATUS_COLORS[status]
  if (!colors) return null

  return <Badge colors={colors}>{label ?? STATUS_LABELS[status]}</Badge>
}

// Account status badge
export function AccountBadge({ status }) {
  const config = ACCOUNT_STATUSES[status]
  if (!config) return null

  return <StatusBadge status={config.tone} label={config.label} />
}

// Priority badge
export function PriorityBadge({ priority, label }) {
  const colors = PRIORITY_COLORS[priority]
  if (!colors) return null

  return <span className={`${TAG} font-medium ${colors}`}>{label ?? PRIORITY_LABELS[priority]}</span>
}

// User role badge
export function RoleBadge({ role }) {
  const label = ROLE_LABELS[role]
  if (!label) return null

  return <span className={`${PILL} border border-wheat-400 bg-wheat-50 text-wheat-600`}>{label}</span>
}

// Late flag, e.g. «متأخرة يومين»
export function LateFlag({ days }) {
  const text = days >= 1 ? `متأخرة ${daysText(days, 'يومًا', 'يومين')}` : 'متأخرة'
  return <span className={`${TAG} bg-umber-500 font-bold text-white`}>{text}</span>
}