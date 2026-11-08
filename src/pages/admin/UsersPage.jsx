// 22 — Users and staff: every account, approving new staff, suspending and reactivating

import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import PageHeader from '../../layouts/PageHeader'
import Card from '../../components/Card'
import Tabs from '../../components/Tabs'
import SearchFilters from '../../components/SearchFilters'
import Table from '../../components/Table'
import Pagination from '../../components/Pagination'
import Button from '../../components/Button'
import Alert from '../../components/Alert'
import { AccountBadge, RoleBadge } from '../../components/Badges'
import { DEMO_DEPARTMENTS, DEPARTMENT_NAMES } from '../../data/demoDepartments'
import { DEMO_USERS } from '../../data/demoUser'
import { DATE_ONLY, formatDate } from '../../utils/formatDate'

const PAGE_SIZE = 8

const TABS = [
  { value: 'all', label: 'الكل', match: () => true },
  { value: 'citizen', label: 'المواطنون', match: ({ role }) => role === 'citizen' },
  { value: 'staff', label: 'الموظفون', match: ({ role }) => role !== 'citizen' },
  { value: 'pending', label: 'بانتظار الاعتماد', match: ({ status }) => status === 'pending' },
  { value: 'suspended', label: 'موقوفة', match: ({ status }) => status === 'suspended' },
]

const FILTERS = [
  { name: 'department', label: 'القسم', options: [{ value: '', label: 'الكل' }, ...DEMO_DEPARTMENTS.map(({ id, name }) => ({ value: id, label: name }))] },
]

const EMPTY_QUERY = { tab: 'all', search: '', department: '' }

export default function UsersPage() {
  const { user } = useOutletContext()
  const [users, setUsers] = useState(DEMO_USERS)
  const [query, setQuery] = useState(EMPTY_QUERY)
  const [page, setPage] = useState(1)
  const [notice, setNotice] = useState('')

  // Any change starts again from page 1
  const change = (name, value) => {
    setQuery({ ...query, [name]: value })
    setPage(1)
  }
  const clear = () => {
    setQuery({ ...EMPTY_QUERY, tab: query.tab })
    setPage(1)
  }

  // Shown at once; sent to the backend later
  const setStatus = (account, status, message) => {
    setUsers(users.map((item) => (item.id === account.id ? { ...item, status } : item)))
    setNotice(message)
  }
  const reject = (account) => {
    setUsers(users.filter((item) => item.id !== account.id))
    setNotice(`رُفض طلب ${account.name}.`)
  }

  const tab = TABS.find(({ value }) => value === query.tab)
  // «مسح» shows only after a search or filter changed
  const changed = Object.keys(EMPTY_QUERY).some((key) => key !== 'tab' && query[key] !== EMPTY_QUERY[key])
  const text = query.search.trim().toLowerCase()
  const visible = users.filter(
    (account) =>
      tab.match(account) &&
      (!query.department || account.departmentId === query.department) &&
      (!text || [account.name, account.id, account.phone, account.email].some((value) => value.toLowerCase().includes(text))),
  )

  const first = (page - 1) * PAGE_SIZE
  const rows = visible.slice(first, first + PAGE_SIZE)
  const tabs = TABS.map((item) => ({ ...item, count: users.filter(item.match).length }))
  const pending = users.filter(({ status }) => status === 'pending').length

  const columns = [
    {
      key: 'name',
      label: 'الاسم',
      render: ({ name, id }) => (
        <>
          <b className="block font-medium">{name}</b>
          <span dir="ltr" className="text-caption text-ink-2">
            {id}
          </span>
        </>
      ),
    },
    { key: 'role', label: 'الدور', render: ({ role }) => <RoleBadge role={role} /> },
    { key: 'department', label: 'القسم', render: ({ departmentId }) => DEPARTMENT_NAMES[departmentId] ?? '—' },
    { key: 'phone', label: 'الجوال', render: ({ phone }) => <span dir="ltr">{phone}</span> },
    { key: 'joinedAt', label: 'تاريخ الانضمام', render: ({ joinedAt }) => formatDate(joinedAt, DATE_ONLY) },
    { key: 'status', label: 'الحالة', render: ({ status }) => <AccountBadge status={status} /> },
    { key: 'actions', label: 'الإجراء', render: (account) => <Actions account={account} self={account.id === user.id} onStatus={setStatus} onReject={reject} /> },
  ]

  return (
    <>
      <PageHeader title="المستخدمون والموظفون" subtitle={[`${users.length} حسابًا`, pending && `${pending} بانتظار الاعتماد`].filter(Boolean).join(' — ')} />

      {notice && <Alert type="success">{notice}</Alert>}
      {pending > 0 && query.tab !== 'pending' && (
        <Alert title="طلبات بانتظار اعتمادك">
          سجّل {pending} من الموظفين ويحتاجون موافقتك قبل الدخول.{' '}
          <Button variant="link" onClick={() => change('tab', 'pending')}>
            عرض الطلبات
          </Button>
        </Alert>
      )}

      <Tabs tabs={tabs} value={query.tab} onChange={(value) => change('tab', value)} />

      <SearchFilters
        search={query.search}
        onSearch={(value) => change('search', value)}
        placeholder="ابحث بالاسم أو الرقم أو الجوال أو البريد…"
        filters={FILTERS}
        values={query}
        onChange={change}
        onClear={changed ? clear : undefined}
      />

      <Card>
        <Table columns={columns} rows={rows} empty="لا توجد حسابات مطابقة" />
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

// New staff: approve or reject; others: suspend or reactivate; never your own account
function Actions({ account, self, onStatus, onReject }) {
  if (self) return <span className="text-caption text-ink-2">حسابك</span>

  if (account.status === 'pending') {
    return (
      <div className="flex gap-2">
        <Button size="sm" onClick={() => onStatus(account, 'active', `اعتُمد حساب ${account.name}.`)}>
          اعتماد
        </Button>
        <Button size="sm" variant="dangerOutline" onClick={() => onReject(account)}>
          رفض
        </Button>
      </div>
    )
  }

  if (account.status === 'suspended') {
    return (
      <Button size="sm" variant="secondary" onClick={() => onStatus(account, 'active', `أُعيد تفعيل حساب ${account.name}.`)}>
        إعادة التفعيل
      </Button>
    )
  }

  return (
    <Button size="sm" variant="dangerOutline" onClick={() => onStatus(account, 'suspended', `أُوقف حساب ${account.name}.`)}>
      إيقاف
    </Button>
  )
}
