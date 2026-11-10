// Complaints management: every complaint in the municipality with tabs, search, filters and table

import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageHeader from '../../layouts/PageHeader'
import Card from '../../components/Card'
import Button from '../../components/Button'
import Tabs from '../../components/Tabs'
import SearchFilters from '../../components/SearchFilters'
import Pagination from '../../components/Pagination'
import ComplaintsTable from '../../components/ComplaintsTable'
import { ACCOUNT_PAGES } from '../../constants/accounts'
import { COMPLAINT_TYPES } from '../../constants/complaintTypes'
import { ADMIN_LINKS } from '../../constants/navigation'
import { PRIORITY_OPTIONS, PRIORITY_ORDER } from '../../constants/priorities'
import { STATUS_LABELS, WAITING_STATUSES, WORKING_STATUSES, isDone, isLate } from '../../constants/statuses'
import { DEMO_COMPLAINTS } from '../../data/demoComplaints'
import { DEMO_DEPARTMENTS } from '../../data/demoDepartments'
import { DEMO_USERS } from '../../data/demoUser'

const PAGE_SIZE = 7
const COLUMNS = ['id', 'title', 'type', 'department', 'priority', 'deadline', 'status']

const inStatuses = (statuses) => (complaint) => statuses.includes(complaint.status)

// Each tab picks its complaints
const TABS = [
  { value: 'all', label: 'الكل', match: () => true },
  { value: 'waiting', label: 'بانتظار الإسناد', match: inStatuses(WAITING_STATUSES) },
  { value: 'working', label: 'لدى الأقسام', match: inStatuses(WORKING_STATUSES) },
  { value: 'late', label: 'متأخرة', match: isLate },
  { value: 'resolved', label: STATUS_LABELS.resolved, match: inStatuses(['resolved']) },
  { value: 'closed', label: STATUS_LABELS.closed, match: inStatuses(['closed']) },
  { value: 'rejected', label: STATUS_LABELS.rejected, match: inStatuses(['rejected']) },
]

// Opened from an account's details (?citizen= or ?officer=): only that account's complaints
const BY_ACCOUNT = {
  citizen: { field: 'citizenId', title: 'شكاوى' },
  officer: { field: 'officerId', title: 'الشكاوى المسندة إلى' },
}

// Complaints with no due date yet go after the dated ones; finished ones always go last
const dueTime = ({ dueDate }) => (dueDate ? new Date(dueDate).getTime() : Infinity)
const SORTS = {
  newest: (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
  deadline: (a, b) => isDone(a) - isDone(b) || dueTime(a) - dueTime(b),
  priority: (a, b) => isDone(a) - isDone(b) || PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority],
}

const ALL = { value: '', label: 'الكل' }
const FILTERS = [
  { name: 'department', label: 'القسم', options: [ALL, ...DEMO_DEPARTMENTS.map(({ id, name }) => ({ value: id, label: name }))] },
  { name: 'type', label: 'النوع', options: [ALL, ...COMPLAINT_TYPES] },
  { name: 'priority', label: 'الأولوية', options: [ALL, ...PRIORITY_OPTIONS] },
  {
    name: 'sort',
    label: 'الترتيب',
    options: [
      { value: 'newest', label: 'الأحدث' },
      { value: 'deadline', label: 'الأقرب للمهلة' },
      { value: 'priority', label: 'الأولوية' },
    ],
  },
]

const EMPTY_QUERY = { tab: 'all', search: '', department: '', type: '', priority: '', sort: 'newest' }

export default function ManageComplaintsPage() {
  const [params] = useSearchParams()
  const role = Object.keys(BY_ACCOUNT).find((key) => params.has(key))
  const account = role && DEMO_USERS.find((user) => user.id === params.get(role) && user.role === role)
  const complaints = account ? DEMO_COMPLAINTS.filter((complaint) => complaint[BY_ACCOUNT[role].field] === account.id) : DEMO_COMPLAINTS
  const [query, setQuery] = useState({ ...EMPTY_QUERY, department: params.get('department') ?? '' })
  const [page, setPage] = useState(1)

  // Any change starts again from page 1
  const change = (name, value) => {
    setQuery({ ...query, [name]: value })
    setPage(1)
  }
  const clear = () => {
    setQuery({ ...EMPTY_QUERY, tab: query.tab })
    setPage(1)
  }

  const tab = TABS.find(({ value }) => value === query.tab)
  // «مسح» shows only after a search or filter changed
  const changed = Object.keys(EMPTY_QUERY).some((key) => key !== 'tab' && query[key] !== EMPTY_QUERY[key])
  const text = query.search.trim()
  const visible = complaints
    .filter(
      (complaint) =>
        tab.match(complaint) &&
        (!query.department || complaint.departmentId === query.department) &&
        (!query.type || complaint.type === query.type) &&
        (!query.priority || complaint.priority === query.priority) &&
        (!text || complaint.id.includes(text.toUpperCase()) || complaint.title.includes(text)),
    )
    .toSorted(SORTS[query.sort])

  const first = (page - 1) * PAGE_SIZE
  const rows = visible.slice(first, first + PAGE_SIZE)
  const tabs = TABS.map((item) => ({ ...item, count: complaints.filter(item.match).length }))
  const waiting = complaints.filter(inStatuses(WAITING_STATUSES)).length
  const late = complaints.filter(isLate).length
  // Only the parts with a count
  const subtitle = [account && `${BY_ACCOUNT[role].title} ${account.name}`, `${complaints.length} شكوى`, waiting && `${waiting} بانتظار الإسناد`, late && `${late} متأخرة`]
    .filter(Boolean)
    .join(' — ')

  return (
    <>
      <PageHeader
        title="إدارة الشكاوى"
        subtitle={subtitle}
        actions={
          account && (
            <>
              <Button to={`${ACCOUNT_PAGES[role].to}/${account.id}`} variant="secondary">
                ملف {ACCOUNT_PAGES[role].single}
              </Button>
              <Button to={ADMIN_LINKS.complaints} variant="link">
                كل الشكاوى
              </Button>
            </>
          )
        }
      />
      <Tabs tabs={tabs} value={query.tab} onChange={(value) => change('tab', value)} />
      <SearchFilters
        search={query.search}
        onSearch={(value) => change('search', value)}
        placeholder="ابحث برقم الشكوى أو العنوان…"
        filters={FILTERS}
        values={query}
        onChange={change}
        onClear={changed ? clear : undefined}
      />
      <Card>
        <ComplaintsTable rows={rows} columns={COLUMNS} linkTo={(row) => `${ADMIN_LINKS.complaints}/${row.id}`} />
        {rows.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-label text-ink-2">
              عرض {first + 1}–{first + rows.length} من {visible.length}
            </span>
            <Pagination page={page} total={Math.ceil(visible.length / PAGE_SIZE)} onChange={setPage} />
          </div>
        )}
      </Card>
    </>
  )
}
