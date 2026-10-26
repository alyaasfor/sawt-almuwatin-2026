// 12 — Officer dashboard: assigned complaints at a glance · Alia

import { Check, CircleAlert, Inbox, RefreshCw } from 'lucide-react'
import PageHeader from '../../layouts/PageHeader'
import Button from '../../components/Button'
import Card from '../../components/Card'
import StatCard from '../../components/StatCard'
import ComplaintsTable from '../../components/ComplaintsTable'
import NotificationList from '../../components/NotificationList'
import MapPlaceholder from '../../components/MapPlaceholder'
import BarChart from '../../components/charts/BarChart'
import { OFFICER_LINKS } from '../../constants/navigation'
import { DONE_STATUSES, STATUS_LABELS } from '../../constants/statuses'
import { DEMO_ASSIGNED } from '../../data/demoAssigned'
import { DEMO_OFFICER_NOTIFICATIONS } from '../../data/demoNotifications'
import { DEMO_OFFICER } from '../../data/demoUser'
import { daysLeft } from '../../utils/formatDate'

const URGENT_COLUMNS = ['id', 'title', 'street', 'deadline', 'status']

// Demo data — loaded from the backend later
const SOLVED_THIS_WEEK = [
  { label: 'س', value: 3 },
  { label: 'ح', value: 5 },
  { label: 'ن', value: 2 },
  { label: 'ث', value: 4 },
  { label: 'ر', value: 1 },
  { label: 'خ', value: 3 },
  { label: 'ج', value: 0 },
]

export default function OfficerDashboard() {
  const user = DEMO_OFFICER
  const complaints = DEMO_ASSIGNED

  const count = (status) => complaints.filter((complaint) => complaint.status === status).length
  const open = complaints.filter(({ status }) => !DONE_STATUSES.includes(status))
  const late = open.filter(({ dueDate }) => daysLeft(dueDate) < 0)
  // Nearest due date first
  const urgent = open.toSorted((a, b) => new Date(a.dueDate) - new Date(b.dueDate)).slice(0, 4)

  const stats = [
    { icon: Inbox, value: count('assigned'), label: 'شكاوى جديدة مسندة', hint: 'بانتظار البدء' },
    { icon: RefreshCw, value: count('in_progress'), label: STATUS_LABELS.in_progress },
    { icon: Check, value: count('resolved'), label: 'تم حلها هذا الشهر' },
    { icon: CircleAlert, value: late.length, label: 'متأخرة عن المهلة', hint: 'تحتاج إجراءً', tone: 'warning' },
  ]

  return (
    <>
      <PageHeader
        title="لوحة التحكم"
        subtitle={`مرحبًا ${user.name} — ${user.subtitle}`}
        actions={<Button to={OFFICER_LINKS.complaints}>الشكاوى المسندة إليّ</Button>}
      />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="min-w-0 lg:col-span-2">
          <Card
            title="شكاوى تحتاج اهتمامك"
            action={
              <Button to={OFFICER_LINKS.complaints} variant="link">
                عرض الكل
              </Button>
            }
          >
            <ComplaintsTable rows={urgent} columns={URGENT_COLUMNS} linkTo={(row) => `${OFFICER_LINKS.complaints}/${row.id}`} />
          </Card>
        </div>

        <Card title="مواقع شكاواي المسندة">
          <MapPlaceholder className="min-h-60 flex-1" />
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card
          title="آخر الإشعارات"
          action={
            <Button to={OFFICER_LINKS.notifications} variant="link">
              عرض الكل
            </Button>
          }
        >
          <NotificationList items={DEMO_OFFICER_NOTIFICATIONS} />
        </Card>
        <Card title="المحلولة هذا الأسبوع">
          <BarChart data={SOLVED_THIS_WEEK} />
        </Card>
      </div>
    </>
  )
}