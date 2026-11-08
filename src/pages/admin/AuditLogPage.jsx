// 23 — Audit log: who changed what and when; read only

import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../../layouts/PageHeader'
import Card from '../../components/Card'
import Tabs from '../../components/Tabs'
import SearchFilters from '../../components/SearchFilters'
import Table from '../../components/Table'
import Pagination from '../../components/Pagination'
import { ADMIN_LINKS } from '../../constants/navigation'
import { ROLE_LABELS, ROLE_OPTIONS } from '../../constants/roles'
import { DEMO_AUDIT_LOG } from '../../data/demoAuditLog'
import { DEMO_COMPLAINTS } from '../../data/demoComplaints'
import { formatDate } from '../../utils/formatDate'

const PAGE_SIZE = 10

// Each action: its name, its group (tab) and its colors
const ACTIONS = {
  complaint_create: { label: 'تقديم شكوى', area: 'complaints', colors: 'bg-line-2 text-ink-2' },
  complaint_assign: { label: 'إسناد شكوى', area: 'complaints', colors: 'bg-forest-50 text-forest-700' },
  complaint_reassign: { label: 'نقل شكوى', area: 'complaints', colors: 'bg-forest-50 text-forest-700' },
  status_change: { label: 'تحديث حالة', area: 'complaints', colors: 'bg-forest-50 text-forest-700' },
  note_add: { label: 'إضافة ملاحظة', area: 'complaints', colors: 'bg-line-2 text-ink-2' },
  complaint_close: { label: 'إغلاق شكوى', area: 'complaints', colors: 'bg-forest-700 text-white' },
  complaint_reject: { label: 'رفض شكوى', area: 'complaints', colors: 'bg-umber-50 text-umber-500' },
  user_approve: { label: 'اعتماد حساب', area: 'accounts', colors: 'bg-wheat-50 text-wheat-800' },
  user_suspend: { label: 'إيقاف حساب', area: 'accounts', colors: 'bg-umber-50 text-umber-500' },
  user_reactivate: { label: 'إعادة تفعيل', area: 'accounts', colors: 'bg-wheat-50 text-wheat-800' },
  department_add: { label: 'إضافة قسم', area: 'departments', colors: 'bg-wheat-50 text-wheat-800' },
  department_edit: { label: 'تعديل قسم', area: 'departments', colors: 'bg-wheat-50 text-wheat-800' },
}

const inArea = (area) => ({ action }) => ACTIONS[action].area === area

const TABS = [
  { value: 'all', label: 'الكل', match: () => true },
  { value: 'complaints', label: 'الشكاوى', match: inArea('complaints') },
  { value: 'accounts', label: 'الحسابات', match: inArea('accounts') },
  { value: 'departments', label: 'الأقسام', match: inArea('departments') },
]

const FILTERS = [{ name: 'role', label: 'المستخدم', options: [{ value: '', label: 'الكل' }, ...ROLE_OPTIONS] }]

const EMPTY_QUERY = { tab: 'all', search: '', role: '' }

const COMPLAINT_IDS = new Set(DEMO_COMPLAINTS.map(({ id }) => id))

// Newest first
const LOG = DEMO_AUDIT_LOG.toSorted((a, b) => new Date(b.time) - new Date(a.time))

const COLUMNS = [
  { key: 'time', label: 'الوقت', render: ({ time }) => formatDate(time) },
  {
    key: 'actor',
    label: 'المستخدم',
    render: ({ actor }) => (
      <>
        <b className="block font-medium">{actor.name}</b>
        <span className="text-caption text-ink-2">{ROLE_LABELS[actor.role]}</span>
      </>
    ),
  },
  {
    key: 'action',
    label: 'الإجراء',
    render: ({ action }) => <span className={`rounded-full px-2.5 py-0.5 text-badge font-medium ${ACTIONS[action].colors}`}>{ACTIONS[action].label}</span>,
  },
  {
    key: 'target',
    label: 'العنصر',
    // A complaint number opens its details
    render: ({ target }) =>
      COMPLAINT_IDS.has(target) ? (
        <Link to={`${ADMIN_LINKS.complaints}/${target}`} dir="ltr" className="font-medium text-forest-500 underline hover:text-forest-700">
          {target}
        </Link>
      ) : (
        <span dir="ltr">{target}</span>
      ),
  },
  { key: 'details', label: 'التفاصيل', render: ({ details }) => <span className="text-ink-2">{details}</span> },
]

export default function AuditLogPage() {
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
  const text = query.search.trim().toLowerCase()
  const visible = LOG.filter(
    (entry) =>
      tab.match(entry) &&
      (!query.role || entry.actor.role === query.role) &&
      (!text || [entry.actor.name, entry.target, entry.details].some((value) => value.toLowerCase().includes(text))),
  )

  const first = (page - 1) * PAGE_SIZE
  const rows = visible.slice(first, first + PAGE_SIZE)
  const tabs = TABS.map((item) => ({ ...item, count: LOG.filter(item.match).length }))

  return (
    <>
      <PageHeader title="سجل التغييرات" subtitle={`${LOG.length} عملية — للقراءة فقط، لا يمكن تعديله أو حذفه`} />

      <Tabs tabs={tabs} value={query.tab} onChange={(value) => change('tab', value)} />

      <SearchFilters
        search={query.search}
        onSearch={(value) => change('search', value)}
        placeholder="ابحث باسم المستخدم أو رقم الشكوى أو التفاصيل…"
        filters={FILTERS}
        values={query}
        onChange={change}
        onClear={changed ? clear : undefined}
      />

      <Card>
        <Table columns={COLUMNS} rows={rows} empty="لا توجد عمليات مطابقة" />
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
