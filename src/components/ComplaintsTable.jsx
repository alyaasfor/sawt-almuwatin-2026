// Complaints table for every role; each page picks its columns · Alia

import Table from './Table'
import Button from './Button'
import { LateFlag, PriorityBadge, StatusBadge } from './Badges'
import { TYPE_LABELS } from '../constants/complaintTypes'
import { DONE_STATUSES } from '../constants/statuses'
import { daysLeft, formatDate } from '../utils/formatDate'

const DAY_MONTH = { day: '2-digit', month: '2-digit' }

// Remaining days, e.g. «يومان» or «3 أيام»
function daysText(days) {
  if (days === 0) return 'اليوم'
  if (days === 1) return 'يوم'
  if (days === 2) return 'يومان'
  if (days <= 10) return `${days} أيام`
  return `${days} يومًا`
}

// «—» when the work is done, a late flag when the due date has passed
export function Deadline({ dueDate, status }) {
  if (DONE_STATUSES.includes(status)) return '—'
  const days = daysLeft(dueDate)
  return days < 0 ? <LateFlag days={-days} /> : daysText(days)
}

// Every column a complaints table can show
const COLUMNS = {
  id: { key: 'id', label: 'رقم الشكوى', render: (row) => <b className="text-forest-700" dir="ltr">{row.id}</b> },
  title: { key: 'title', label: 'العنوان' },
  type: { key: 'type', label: 'النوع', render: (row) => TYPE_LABELS[row.type] },
  createdAt: { key: 'createdAt', label: 'تاريخ التقديم', render: (row) => formatDate(row.createdAt, DAY_MONTH) },
  street: { key: 'street', label: 'الشارع' },
  priority: { key: 'priority', label: 'الأولوية', render: (row) => <PriorityBadge priority={row.priority} /> },
  deadline: { key: 'dueDate', label: 'المهلة', render: (row) => <Deadline {...row} /> },
  status: { key: 'status', label: 'الحالة', render: (row) => <StatusBadge status={row.status} /> },
}
const CITIZEN_COLUMNS = ['id', 'title', 'type', 'createdAt', 'status']

// columns = names from COLUMNS; linkTo(row) adds an «عرض» column
export default function ComplaintsTable({ rows, columns = CITIZEN_COLUMNS, linkTo }) {
  const list = columns.map((name) => COLUMNS[name])
  const view = {
    key: 'view',
    label: '',
    render: (row) => (
      <Button to={linkTo(row)} variant="secondary" size="sm">
        عرض
      </Button>
    ),
  }

  return <Table columns={linkTo ? [...list, view] : list} rows={rows} empty="لا توجد شكاوى" />
}