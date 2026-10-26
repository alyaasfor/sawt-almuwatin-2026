// 05 — Citizen dashboard · Alia

import { Archive, Check, List, RefreshCw } from 'lucide-react'
import PageHeader from '../../layouts/PageHeader'
import Card from '../../components/Card'
import ViewAllButton from '../../components/ViewAllButton'
import StatCard from '../../components/StatCard'
import ComplaintsTable from '../../components/ComplaintsTable'
import NewComplaintButton from '../../components/NewComplaintButton'
import NotificationList from '../../components/NotificationList'
import HBarList from '../../components/charts/HBarList'
import { CITIZEN_LINKS } from '../../constants/navigation'
import { STATUS_LABELS } from '../../constants/statuses'
import { DEMO_COMPLAINTS } from '../../data/demoComplaints'
import { DEMO_NOTIFICATIONS } from '../../data/demoNotifications'
import { DEMO_CITIZEN } from '../../data/demoUser'

export default function CitizenDashboard() {
  const user = DEMO_CITIZEN
  const complaints = DEMO_COMPLAINTS

  const count = (status) => complaints.filter((complaint) => complaint.status === status).length

  const stats = [
    { icon: List, value: complaints.length, label: 'إجمالي شكاواي' },
    { icon: RefreshCw, value: count('in_progress'), label: STATUS_LABELS.in_progress },
    { icon: Check, value: count('resolved'), label: STATUS_LABELS.resolved },
    { icon: Archive, value: count('closed'), label: STATUS_LABELS.closed },
  ]
  // Only the statuses the citizen has
  const byStatus = Object.keys(STATUS_LABELS)
    .map((status) => ({ label: STATUS_LABELS[status], value: count(status) }))
    .filter(({ value }) => value > 0)

  return (
    <>
      <PageHeader
        title="لوحة التحكم"
        subtitle={`مرحبًا ${user.firstName}، هذا ملخّص شكاواك وآخر التحديثات`}
        actions={<NewComplaintButton />}
      />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <Card
        title="آخر شكاواي"
        action={<ViewAllButton to={CITIZEN_LINKS.complaints} />}
      >
        <ComplaintsTable rows={complaints.slice(0, 4)} />
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card
          title="آخر التحديثات"
          action={<ViewAllButton to={CITIZEN_LINKS.notifications} />}
        >
          <NotificationList items={DEMO_NOTIFICATIONS.slice(0, 3)} />
        </Card>
        <Card title="شكاواي حسب الحالة">
          <HBarList data={byStatus} />
        </Card>
      </div>
    </>
  )
}