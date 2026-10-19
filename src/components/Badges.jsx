// K14 — Badges · Alia

// Shared shapes
const BASE = 'inline-flex items-center whitespace-nowrap'
const PILL = `${BASE} h-5.5 rounded-full px-2.5 text-badge font-medium`
const TAG = `${BASE} h-5 rounded-tag px-1.5 text-caption`
const WHEAT_TAG = 'bg-wheat-50 text-st-review-text'

// Complaint statuses
const STATUSES = {
  received: { label: 'تم الاستلام', colors: 'bg-st-received-bg text-st-received-text' },
  review: { label: 'قيد المراجعة', colors: 'bg-st-review-bg text-st-review-text' },
  assigned: { label: 'تم التحويل إلى المختص', colors: 'bg-st-assigned-bg text-st-assigned-text' },
  in_progress: { label: 'قيد المعالجة', colors: 'bg-st-progress-bg text-st-progress-text' },
  resolved: { label: 'تم الحل', colors: 'bg-st-resolved-bg text-st-resolved-text' },
  closed: { label: 'مغلقة', colors: 'bg-st-closed-bg text-st-closed-text border border-st-closed-border' },
  rejected: { label: 'مرفوضة', colors: 'bg-st-rejected-bg text-st-rejected-text' },
}

// Complaint priorities
const PRIORITIES = {
  normal: { label: 'عادية', colors: WHEAT_TAG },
  medium: { label: 'متوسطة', colors: WHEAT_TAG },
  high: { label: 'عالية', colors: 'bg-umber-50 text-umber-500' },
}

// Account statuses — reuse a complaint status color
const ACCOUNT_STATUSES = {
  active: { label: 'نشط', tone: 'resolved' },
  suspended: { label: 'موقوف', tone: 'rejected' },
}

// User roles
const ROLES = {
  citizen: 'المواطن',
  officer: 'المسؤول المختص',
  admin: 'مدير النظام',
}

// Late text by number of days
function lateText(days) {
  if (!days || days < 1) return 'متأخرة'
  if (days === 1) return 'متأخرة يومًا'
  if (days === 2) return 'متأخرة يومين'
  if (days <= 10) return `متأخرة ${days} أيام`
  return `متأخرة ${days} يومًا`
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
  const config = STATUSES[status]
  if (!config) return null

  return <Badge colors={config.colors}>{label ?? config.label}</Badge>
}

// Account status badge
export function AccountBadge({ status }) {
  const config = ACCOUNT_STATUSES[status]
  if (!config) return null

  return <StatusBadge status={config.tone} label={config.label} />
}

// Priority badge
export function PriorityBadge({ priority, label }) {
  const config = PRIORITIES[priority]
  if (!config) return null

  return <span className={`${TAG} font-medium ${config.colors}`}>{label ?? config.label}</span>
}

// User role badge
export function RoleBadge({ role }) {
  const label = ROLES[role]
  if (!label) return null

  return <span className={`${PILL} border border-wheat-400 bg-wheat-50 text-wheat-600`}>{label}</span>
}

// Late flag
export function LateFlag({ days }) {
  return <span className={`${TAG} bg-umber-500 font-bold text-white`}>{lateText(days)}</span>
}