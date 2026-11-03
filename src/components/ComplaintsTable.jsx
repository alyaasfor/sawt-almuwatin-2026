// Complaints table for every role; each page picks its columns

import Table from './Table'
import Button from './Button'
import { LateFlag, PriorityBadge, StatusBadge } from './Badges'
import { TYPE_LABELS } from '../constants/complaintTypes'
import { isDone } from '../constants/statuses'
import { DEPARTMENT_NAMES } from '../data/demoDepartments'
import { daysLeft, daysText, formatDate } from '../utils/formatDate'

const DAY_MONTH = { day: '2-digit', month: '2-digit' }

// «—» before assignment (no due date) or when the work is done; a late flag when the date has passed
export function Deadline({ dueDate, status }) {
  if (!dueDate || isDone({ status })) return '—'
  const days = daysLeft(dueDate)
  if (days < 0) return <LateFlag days={-days} />
  return days === 0 ? 'اليوم' : daysText(days)
}

// Every column a complaints table can show
const COLUMNS = {
  id: { key: 'id', label: 'رقم الشكوى', render: (row) => <b className="text-forest-700" dir="ltr">{row.id}</b> },
  title: { key: 'title', label: 'العنوان' },
  type: { key: 'type', label: 'النوع', render: (row) => TYPE_LABELS[row.type] },
  createdAt: { key: 'createdAt', label: 'تاريخ التقديم', render: (row) => formatDate(row.createdAt, DAY_MONTH) },
  street: { key: 'street', label: 'الشارع' },
  department: { key: 'departmentId', label: 'القسم', render: (row) => DEPARTMENT_NAMES[row.departmentId] ?? '—' },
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