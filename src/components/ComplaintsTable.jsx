// Complaints table for the citizen pages · Alia

import Table from './Table'
import Button from './Button'
import { StatusBadge } from './Badges'
import { TYPE_LABELS } from '../constants/complaintTypes'
import { CITIZEN_LINKS } from '../constants/navigation'
import { formatDate } from '../utils/formatDate'

const DAY_MONTH = { day: '2-digit', month: '2-digit' }

const COLUMNS = [
  { key: 'id', label: 'رقم الشكوى', render: (row) => <b className="text-forest-700" dir="ltr">{row.id}</b> },
  { key: 'title', label: 'العنوان' },
  { key: 'type', label: 'النوع', render: (row) => TYPE_LABELS[row.type] },
  { key: 'createdAt', label: 'تاريخ التقديم', render: (row) => formatDate(row.createdAt, DAY_MONTH) },
  { key: 'status', label: 'الحالة', render: (row) => <StatusBadge status={row.status} /> },
]

// Opens the complaint details (page 10)
const VIEW_COLUMN = {
  key: 'view',
  label: '',
  render: (row) => (
    <Button to={`${CITIZEN_LINKS.complaints}/${row.id}`} variant="secondary" size="sm">
      عرض
    </Button>
  ),
}

// withView adds the «عرض» column
export default function ComplaintsTable({ rows, withView = false }) {
  return <Table columns={withView ? [...COLUMNS, VIEW_COLUMN] : COLUMNS} rows={rows} empty="لا توجد شكاوى" />
}