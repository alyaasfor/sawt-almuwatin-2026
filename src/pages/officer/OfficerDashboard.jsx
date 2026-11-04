// 12 — Officer dashboard: assigned complaints at a glance

import { useOutletContext } from 'react-router-dom'
import { Check, CircleAlert, Inbox, List, RefreshCw } from 'lucide-react'
import PageHeader from '../../layouts/PageHeader'
import Button from '../../components/Button'
import Card from '../../components/Card'
import ViewAllButton from '../../components/ViewAllButton'
import StatCard from '../../components/StatCard'
import ComplaintsTable from '../../components/ComplaintsTable'
import NotificationList from '../../components/NotificationList'
import MapPlaceholder from '../../components/MapPlaceholder'
import BarChart from '../../components/charts/BarChart'
import { OFFICER_LINKS } from '../../constants/navigation'
import { SOLVED_STATUSES, STATUS_LABELS, isDone, isLate } from '../../constants/statuses'
import { DEMO_COMPLAINTS } from '../../data/demoComplaints'

const URGENT_COLUMNS = ['id', 'title', 'street', 'deadline', 'status']

// Demo data — loaded from the backend later
const SOLVED_THIS_WEEK = [
  { label: 'س', value: 0 },
  { label: 'ح', value: 1 },
  { label: 'ن', value: 0 },
  { label: 'ث', value: 1 },
  { label: 'ر', value: 0 },
  { label: 'خ', value: 0 },
  { label: 'ج', value: 0 },
]

export default function OfficerDashboard() {
  const { user, notifications } = useOutletContext()
  const complaints = DEMO_COMPLAINTS.filter(({ officerId }) => officerId === user.id)

  const count = (status) => complaints.filter((complaint) => complaint.status === status).length
  const open = complaints.filter((complaint) => !isDone(complaint))
  const late = open.filter(isLate)
  // Nearest due date first
  const urgent = open.toSorted((a, b) => new Date(a.dueDate) - new Date(b.dueDate)).slice(0, 4)

  const stats = [
    { icon: Inbox, value: count('assigned'), label: 'شكاوى جديدة مسندة', hint: 'بانتظار البدء' },
    { icon: RefreshCw, value: count('in_progress'), label: STATUS_LABELS.in_progress },
    { icon: Check, value: complaints.filter(({ status }) => SOLVED_STATUSES.includes(status)).length, label: STATUS_LABELS.resolved },
    { icon: CircleAlert, value: late.length, label: 'متأخرة عن المهلة', hint: 'تحتاج إجراءً', tone: 'warning' },
  ]

  return (
    <>
      <PageHeader
        title="لوحة التحكم"
        subtitle={`مرحبًا ${user.name} — ${user.subtitle}`}
        actions={
          <Button to={OFFICER_LINKS.complaints}>
            <List size={18} />
            الشكاوى المسندة إليّ
          </Button>
        }
      />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="min-w-0 lg:col-span-2">
          <Card title="شكاوى تحتاج اهتمامك" action={<ViewAllButton to={OFFICER_LINKS.complaints} />}>
            <ComplaintsTable rows={urgent} columns={URGENT_COLUMNS} linkTo={(row) => `${OFFICER_LINKS.complaints}/${row.id}`} />
          </Card>
        </div>

        <Card title="مواقع الشكاوى المسندة إليّ">
          <MapPlaceholder className="min-h-60 flex-1" />
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card title="آخر الإشعارات" action={<ViewAllButton to={OFFICER_LINKS.notifications} />}>
          <NotificationList items={notifications.slice(0, 3)} />
        </Card>
        <Card title="المحلولة هذا الأسبوع">
          <BarChart data={SOLVED_THIS_WEEK} />
        </Card>
      </div>
    </>
  )
}