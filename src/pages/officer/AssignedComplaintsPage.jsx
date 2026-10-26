// 13 — Assigned complaints: tabs, scope, search and table · Alia

import { useState } from 'react'
import PageHeader from '../../layouts/PageHeader'
import Card from '../../components/Card'
import Tabs from '../../components/Tabs'
import SearchFilters from '../../components/SearchFilters'
import Pagination from '../../components/Pagination'
import ComplaintsTable from '../../components/ComplaintsTable'
import { OFFICER_LINKS } from '../../constants/navigation'
import { DONE_STATUSES, STATUS_LABELS } from '../../constants/statuses'
import { DEMO_ASSIGNED } from '../../data/demoAssigned'
import { DEMO_OFFICER } from '../../data/demoUser'
import { daysLeft } from '../../utils/formatDate'

const PAGE_SIZE = 7
const COLUMNS = ['id', 'title', 'street', 'priority', 'deadline', 'status']
const PRIORITY_ORDER = { high: 0, medium: 1, normal: 2 }

const isDone = ({ status }) => DONE_STATUSES.includes(status)
const isLate = (complaint) => !isDone(complaint) && daysLeft(complaint.dueDate) < 0
const hasStatus = (status) => (complaint) => complaint.status === status

// Each tab picks its complaints
const TABS = [
  { value: 'all', label: 'الكل', match: () => true },
  { value: 'assigned', label: 'جديدة مسندة', match: hasStatus('assigned') },
  { value: 'in_progress', label: STATUS_LABELS.in_progress, match: hasStatus('in_progress') },
  { value: 'late', label: 'متأخرة', match: isLate },
  { value: 'resolved', label: STATUS_LABELS.resolved, match: hasStatus('resolved') },
]

// Finished complaints always go last
const SORTS = {
  deadline: (a, b) => isDone(a) - isDone(b) || new Date(a.dueDate) - new Date(b.dueDate),
  priority: (a, b) => isDone(a) - isDone(b) || PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority],
}

const EMPTY_QUERY = { tab: 'all', search: '', scope: 'mine', street: '', sort: 'deadline' }

export default function AssignedComplaintsPage() {
  const user = DEMO_OFFICER
  const complaints = DEMO_ASSIGNED
  const [query, setQuery] = useState(EMPTY_QUERY)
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

  const streets = [...new Set(complaints.map(({ street }) => street))]
  const filters = [
    { name: 'scope', label: 'النطاق', options: [{ value: 'mine', label: 'المسندة إليّ' }, { value: 'department', label: 'شكاوى القسم' }] },
    { name: 'street', label: 'الشارع', options: [{ value: '', label: 'الكل' }, ...streets.map((street) => ({ value: street, label: street }))] },
    { name: 'sort', label: 'الترتيب', options: [{ value: 'deadline', label: 'الأقرب للمهلة' }, { value: 'priority', label: 'الأولوية' }] },
  ]

  const inScope = query.scope === 'mine' ? complaints.filter(({ officerId }) => officerId === user.id) : complaints
  const tab = TABS.find(({ value }) => value === query.tab)
  const text = query.search.trim().toUpperCase()
  const visible = inScope
    .filter(
      (complaint) =>
        tab.match(complaint) &&
        (!query.street || complaint.street === query.street) &&
        (!text || complaint.id.includes(text) || complaint.title.includes(text)),
    )
    .toSorted(SORTS[query.sort])

  const first = (page - 1) * PAGE_SIZE
  const rows = visible.slice(first, first + PAGE_SIZE)
  const tabs = TABS.map((item) => ({ ...item, count: inScope.filter(item.match).length }))
  const late = inScope.filter(isLate).length

  return (
    <>
      <PageHeader title="الشكاوى المسندة إليّ" subtitle={`${inScope.length} شكوى — ${late} منها متأخرة`} />

      <Tabs tabs={tabs} value={query.tab} onChange={(value) => change('tab', value)} />

      <SearchFilters
        search={query.search}
        onSearch={(value) => change('search', value)}
        placeholder="ابحث برقم الشكوى أو العنوان…"
        filters={filters}
        values={query}
        onChange={change}
        onClear={clear}
      />

      <Card>
        <ComplaintsTable rows={rows} columns={COLUMNS} linkTo={(row) => `${OFFICER_LINKS.complaints}/${row.id}`} />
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