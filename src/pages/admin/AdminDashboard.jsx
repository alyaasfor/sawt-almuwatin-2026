// 17 — Admin dashboard: the whole municipality at a glance

import { useOutletContext } from 'react-router-dom'
import { Check, CircleAlert, Inbox, RefreshCw } from 'lucide-react'
import PageHeader from '../../layouts/PageHeader'
import Button from '../../components/Button'
import Card from '../../components/Card'
import ViewAllButton from '../../components/ViewAllButton'
import StatCard from '../../components/StatCard'
import ComplaintsTable from '../../components/ComplaintsTable'
import NotificationList from '../../components/NotificationList'
import MapPlaceholder from '../../components/MapPlaceholder'
import HBarList from '../../components/charts/HBarList'
import { ADMIN_LINKS } from '../../constants/navigation'
import { DONE_STATUSES, STATUS_LABELS } from '../../constants/statuses'
import { DEMO_ALL_COMPLAINTS } from '../../data/demoAllComplaints'
import { daysLeft } from '../../utils/formatDate'

const URGENT_COLUMNS = ['id', 'title', 'street', 'deadline', 'status']

// Before a complaint is assigned to a department
const WAITING_STATUSES = ['received', 'review']

export default function AdminDashboard() {
  const { user, notifications } = useOutletContext()
  const complaints = DEMO_ALL_COMPLAINTS

  const count = (status) => complaints.filter((complaint) => complaint.status === status).length
  const waiting = complaints.filter(({ status }) => WAITING_STATUSES.includes(status))
  const working = complaints.filter(({ status }) => !WAITING_STATUSES.includes(status) && !DONE_STATUSES.includes(status))
  // Most overdue first
  const late = working.filter(({ dueDate }) => daysLeft(dueDate) < 0).toSorted((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
  const urgent = [...late, ...waiting].slice(0, 5)

  const stats = [
    { icon: Inbox, value: waiting.length, label: 'شكاوى بانتظار الإسناد', hint: 'تحتاج تحويلًا' },
    { icon: RefreshCw, value: working.length, label: 'لدى الأقسام المختصة' },
    { icon: Check, value: count('resolved'), label: STATUS_LABELS.resolved },
    { icon: CircleAlert, value: late.length, label: 'متأخرة عن المهلة', hint: 'تحتاج متابعة', tone: 'warning' },
  ]
  // Only the statuses that have complaints
  const byStatus = Object.keys(STATUS_LABELS)
    .map((status) => ({ label: STATUS_LABELS[status], value: count(status) }))
    .filter(({ value }) => value > 0)

  return (
    <>
      <PageHeader
        title="لوحة التحكم"
        subtitle={`مرحبًا ${user.name} — ${user.subtitle}`}
        actions={<Button to={ADMIN_LINKS.complaints}>إدارة الشكاوى</Button>}
      />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="min-w-0 lg:col-span-2">
          <Card title="شكاوى تحتاج إجراء" action={<ViewAllButton to={ADMIN_LINKS.complaints} />}>
            <ComplaintsTable rows={urgent} columns={URGENT_COLUMNS} linkTo={(row) => `${ADMIN_LINKS.complaints}/${row.id}`} />
          </Card>
        </div>

        <Card title="مواقع الشكاوى" action={<ViewAllButton to={ADMIN_LINKS.map} />}>
          <MapPlaceholder className="min-h-60 flex-1" />
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card title="آخر الإشعارات" action={<ViewAllButton to={ADMIN_LINKS.notifications} />}>
          <NotificationList items={notifications.slice(0, 3)} />
        </Card>
        <Card title="الشكاوى حسب الحالة" action={<ViewAllButton to={ADMIN_LINKS.reports} />}>
          <HBarList data={byStatus} />
        </Card>
      </div>
    </>
  )
}