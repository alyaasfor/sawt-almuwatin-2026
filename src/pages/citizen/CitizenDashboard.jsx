// 05 — Citizen dashboard · Alia

import { Archive, Check, List, RefreshCw } from 'lucide-react'
import PageHeader from '../../layouts/PageHeader'
import Button from '../../components/Button'
import Card from '../../components/Card'
import StatCard from '../../components/StatCard'
import ComplaintsTable from '../../components/ComplaintsTable'
import NewComplaintButton from '../../components/NewComplaintButton'
import NotificationList from '../../components/NotificationList'
import HBarList from '../../components/charts/HBarList'
import { CITIZEN_LINKS } from '../../constants/navigation'
import { STATUS_LABELS } from '../../constants/statuses'
import { DEMO_COMPLAINTS } from '../../data/demoComplaints'

// Demo data — loaded from the backend later
const STATS = [
  { icon: List, value: 12, label: 'إجمالي شكاواي' },
  { icon: RefreshCw, value: 3, label: 'قيد المعالجة' },
  { icon: Check, value: 7, label: 'تم حلها' },
  { icon: Archive, value: 1, label: 'مغلقة' },
]
const UPDATES = [
  { id: 1, status: 'in_progress', title: 'بدأت معالجة شكواك', text: 'CMP-004817 — قسم الطرق والحفريات', time: 'منذ ساعتين', unread: true },
  { id: 2, status: 'assigned', title: 'حُوّلت شكواك إلى المختص', text: 'CMP-004702 — قسم الإنارة', time: 'أمس', unread: true },
  { id: 3, status: 'resolved', title: 'تم حل شكواك', text: 'CMP-004533 — قيّم الخدمة', time: 'قبل 3 أيام' },
]
const BY_STATUS = [
  { label: STATUS_LABELS.review, value: 1 },
  { label: STATUS_LABELS.assigned, value: 1 },
  { label: STATUS_LABELS.in_progress, value: 2 },
  { label: STATUS_LABELS.resolved, value: 7 },
  { label: STATUS_LABELS.closed, value: 1 },
]

export default function CitizenDashboard() {
  return (
    <>
      <PageHeader
        title="لوحة التحكم"
        subtitle="مرحبًا محمد، هذا ملخّص شكاواك وآخر التحديثات"
        actions={<NewComplaintButton />}
      />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {STATS.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <Card
        title="آخر شكاواي"
        action={
          <Button to={CITIZEN_LINKS.complaints} variant="link">
            عرض الكل
          </Button>
        }
      >
        <ComplaintsTable rows={DEMO_COMPLAINTS.slice(0, 4)} />
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card
          title="آخر التحديثات"
          action={
            <Button to={CITIZEN_LINKS.notifications} variant="link">
              عرض الكل
            </Button>
          }
        >
          <NotificationList items={UPDATES} />
        </Card>
        <Card title="شكاواي حسب الحالة">
          <HBarList data={BY_STATUS} />
        </Card>
      </div>
    </>
  )
}