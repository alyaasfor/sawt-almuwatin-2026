// 22b — One account's details for the admin: what every account has; each kind adds its own part later

import { Navigate, useParams } from 'react-router-dom'
import { ArrowRight, Check, List, RefreshCw } from 'lucide-react'
import PageHeader from '../../layouts/PageHeader'
import Card from '../../components/Card'
import Button from '../../components/Button'
import Avatar from '../../components/Avatar'
import InfoList from '../../components/InfoList'
import StatCard from '../../components/StatCard'
import { AccountBadge } from '../../components/Badges'
import { ACCOUNT_PAGES } from '../../constants/accounts'
import { ADMIN_LINKS } from '../../constants/navigation'
import { SOLVED_STATUSES, isDone } from '../../constants/statuses'
import { DEMO_COMPLAINTS } from '../../data/demoComplaints'
import { DEMO_USERS } from '../../data/demoUser'
import { DATE_ONLY, formatDate } from '../../utils/formatDate'

// role = 'citizen' | 'officer' | 'admin'
export default function AccountDetailsPage({ role }) {
  const { id } = useParams()
  const { single, to } = ACCOUNT_PAGES[role]
  const account = DEMO_USERS.find((item) => item.id === id && item.role === role)

  // Unknown number, or an account of another kind: back to the list
  if (!account) return <Navigate to={to} replace />

  // Never the password: the page shows only what the account list holds
  const info = [
    { label: 'رقم الحساب', value: <span dir="ltr">{account.id}</span> },
    { label: 'البريد الإلكتروني', value: <span dir="ltr">{account.email}</span> },
    { label: 'رقم الجوال', value: <span dir="ltr">{account.phone}</span> },
    { label: 'تاريخ إنشاء الحساب', value: formatDate(account.joinedAt, DATE_ONLY) },
    { label: 'حالة الحساب', value: <AccountBadge status={account.status} /> },
  ]

  return (
    <>
      <PageHeader
        title={account.name}
        subtitle={`ملف ${single}`}
        actions={
          <Button to={to} variant="secondary">
            <ArrowRight size={18} />
            العودة للقائمة
          </Button>
        }
      />
      <Card title="بيانات الحساب">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
          <Avatar name={account.name} src={account.photo} size="lg" />
          <InfoList items={info} />
        </div>
      </Card>
      {role === 'citizen' && <CitizenComplaints citizenId={account.id} />}
    </>
  )
}

// How many complaints the citizen sent, and a link to them in the admin's complaint list
function CitizenComplaints({ citizenId }) {
  const complaints = DEMO_COMPLAINTS.filter((complaint) => complaint.citizenId === citizenId)

  const stats = [
    { icon: List, value: complaints.length, label: 'كل الشكاوى' },
    { icon: RefreshCw, value: complaints.filter((complaint) => !isDone(complaint)).length, label: 'مفتوحة' },
    { icon: Check, value: complaints.filter(({ status }) => SOLVED_STATUSES.includes(status)).length, label: 'محلولة' },
  ]

  return (
    <Card
      title="شكاواه"
      action={
        complaints.length > 0 && (
          <Button to={`${ADMIN_LINKS.complaints}?citizen=${citizenId}`} variant="link">
            عرض شكاواه
          </Button>
        )
      }
    >
      {complaints.length > 0 ? (
        <div className="grid gap-3 sm:grid-cols-3">
          {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>
      ) : (
        <p className="text-body text-ink-2">لم يقدّم هذا المواطن أي شكوى بعد.</p>
      )}
    </Card>
  )
}
