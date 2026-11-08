// 09 — My complaints: tabs, search, filters and table

import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import PageHeader from '../../layouts/PageHeader'
import Card from '../../components/Card'
import Tabs from '../../components/Tabs'
import SearchFilters from '../../components/SearchFilters'
import Pagination from '../../components/Pagination'
import ComplaintsTable from '../../components/ComplaintsTable'
import NewComplaintButton from '../../components/NewComplaintButton'
import { COMPLAINT_TYPES } from '../../constants/complaintTypes'
import { CITIZEN_LINKS } from '../../constants/navigation'
import { STATUS_LABELS, WAITING_STATUSES, WORKING_STATUSES } from '../../constants/statuses'
import { DEMO_COMPLAINTS } from '../../data/demoComplaints'
import { DAY } from '../../utils/formatDate'

const PAGE_SIZE = 7

// Each tab groups one or more status keys
const TABS = [
  { value: 'all', label: 'الكل' },
  { value: 'review', label: STATUS_LABELS.review, statuses: WAITING_STATUSES },
  { value: 'progress', label: STATUS_LABELS.in_progress, statuses: WORKING_STATUSES },
  { value: 'resolved', label: STATUS_LABELS.resolved, statuses: ['resolved'] },
  { value: 'closed', label: STATUS_LABELS.closed, statuses: ['closed'] },
  { value: 'rejected', label: STATUS_LABELS.rejected, statuses: ['rejected'] },
]

const FILTERS = [
  { name: 'type', label: 'النوع', options: [{ value: '', label: 'الكل' }, ...COMPLAINT_TYPES] },
  {
    name: 'period',
    label: 'الفترة',
    options: [
      { value: '', label: 'الكل' },
      { value: '30', label: 'آخر شهر' },
      { value: '90', label: 'آخر 3 أشهر' },
      { value: '365', label: 'آخر سنة' },
    ],
  },
]

const EMPTY_QUERY = { tab: 'all', search: '', type: '', period: '' }

const inTab = (tab, status) => !tab.statuses || tab.statuses.includes(status)

export default function MyComplaintsPage() {
  const { user } = useOutletContext()
  const complaints = DEMO_COMPLAINTS.filter(({ citizenId }) => citizenId === user.id)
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

  const tab = TABS.find(({ value }) => value === query.tab)
  // «مسح» shows only after a search or filter changed
  const changed = Object.keys(EMPTY_QUERY).some((key) => key !== 'tab' && query[key] !== EMPTY_QUERY[key])
  const text = query.search.trim()
  const visible = complaints.filter(
    (complaint) =>
      inTab(tab, complaint.status) &&
      (!query.type || complaint.type === query.type) &&
      (!query.period || Date.now() - new Date(complaint.createdAt) <= query.period * DAY) &&
      (!text || complaint.id.includes(text.toUpperCase()) || complaint.title.includes(text)),
  )

  const first = (page - 1) * PAGE_SIZE
  const rows = visible.slice(first, first + PAGE_SIZE)
  const tabs = TABS.map((item) => ({ ...item, count: complaints.filter(({ status }) => inTab(item, status)).length }))

  return (
    <>
      <PageHeader title="شكاواي" subtitle={`${complaints.length} شكوى`} actions={<NewComplaintButton />} />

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
        <ComplaintsTable rows={rows} linkTo={(row) => `${CITIZEN_LINKS.complaints}/${row.id}`} />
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