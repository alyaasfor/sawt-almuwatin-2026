// 05 — Citizen dashboard · Alia

import { Archive, Check, List, Plus, RefreshCw } from 'lucide-react'
import PageHeader from '../../layouts/PageHeader'
import Button from '../../components/Button'
import Card from '../../components/Card'
import StatCard from '../../components/StatCard'
import Table from '../../components/Table'
import NotificationList from '../../components/NotificationList'
import { StatusBadge } from '../../components/Badges'
import HBarList from '../../components/charts/HBarList'
import { TYPE_LABELS } from '../../constants/complaintTypes'

const COLUMNS = [
  { key: 'id', label: 'رقم الشكوى', render: (row) => <b className="text-forest-700" dir="ltr">{row.id}</b> },
  { key: 'title', label: 'العنوان' },
  { key: 'type', label: 'النوع', render: (row) => TYPE_LABELS[row.type] },
  { key: 'createdAt', label: 'التاريخ' },
  { key: 'status', label: 'الحالة', render: (row) => <StatusBadge status={row.status} /> },
]

// Demo data — loaded from the backend later
const STATS = [
  { icon: List, value: 12, label: 'إجمالي شكاواي' },
  { icon: RefreshCw, value: 3, label: 'قيد المعالجة' },
  { icon: Check, value: 7, label: 'تم حلها' },
  { icon: Archive, value: 1, label: 'مغلقة' },
]
const LATEST = [
  { id: 'CMP-004817', title: 'حفرة كبيرة أمام المدرسة', type: 'roads', createdAt: '14/10', status: 'in_progress' },
  { id: 'CMP-004702', title: 'عمود إنارة معطّل', type: 'lighting', createdAt: '09/10', status: 'assigned' },
  { id: 'CMP-004650', title: 'مخلفات بناء على الرصيف', type: 'building', createdAt: '05/10', status: 'review' },
  { id: 'CMP-004533', title: 'تراكم نفايات قرب الحديقة', type: 'cleaning', createdAt: '28/09', status: 'resolved' },
]
const UPDATES = [
  { id: 1, status: 'in_progress', title: 'بدأت معالجة شكواك', text: 'CMP-004817 — قسم الطرق والحفريات', time: 'منذ ساعتين', unread: true },
  { id: 2, status: 'assigned', title: 'حُوّلت شكواك إلى المختص', text: 'CMP-004702 — قسم الإنارة', time: 'أمس', unread: true },
  { id: 3, status: 'resolved', title: 'تم حل شكواك', text: 'CMP-004533 — قيّم الخدمة', time: 'قبل 3 أيام' },
]
const BY_STATUS = [
  { label: 'قيد المراجعة', value: 1 },
  { label: 'محوّلة', value: 1 },
  { label: 'قيد المعالجة', value: 2 },
  { label: 'تم الحل', value: 7 },
  { label: 'مغلقة', value: 1 },
]

export default function CitizenDashboard() {
  return (
    <>
      <PageHeader
        title="لوحة التحكم"
        subtitle="مرحبًا محمد، هذا ملخّص شكاواك وآخر التحديثات"
        actions={
          <Button to="/citizen/new">
            <Plus size={18} />
            تقديم شكوى جديدة
          </Button>
        }
      />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {STATS.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <Card
        title="آخر شكاواي"
        action={
          <Button to="/citizen/complaints" variant="link">
            عرض الكل
          </Button>
        }
      >
        <Table columns={COLUMNS} rows={LATEST} empty="لم تقدّم أي شكوى بعد" />
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card
          title="آخر التحديثات"
          action={
            <Button to="/citizen/notifications" variant="link">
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