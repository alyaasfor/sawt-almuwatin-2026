// 22b — One account's details for the admin: what every account has; each kind adds its own part later

import { Navigate, useParams } from 'react-router-dom'
import { ArrowRight, Check, List, RefreshCw } from 'lucide-react'
import PageHeader from '../../layouts/PageHeader'
import Card from '../../components/Card'
import Button from '../../components/Button'
import Avatar from '../../components/Avatar'
import StatCard from '../../components/StatCard'
import InfoList from '../../components/InfoList'
import { AccountBadge } from '../../components/Badges'
import { ACCOUNT_PAGES } from '../../constants/accounts'
import { ADMIN_LINKS } from '../../constants/navigation'
import { SOLVED_STATUSES, isDone } from '../../constants/statuses'
import { DEMO_COMPLAINTS } from '../../data/demoComplaints'
import { DEMO_DEPARTMENTS } from '../../data/demoDepartments'
import { DEMO_USERS } from '../../data/demoUser'
import { DATE_ONLY, formatDate } from '../../utils/formatDate'

// role = 'citizen' | 'officer' | 'admin'
export default function AccountDetailsPage({ role }) {
  const { id } = useParams()
  const { single, to } = ACCOUNT_PAGES[role]
  const account = DEMO_USERS.find((item) => item.id === id && item.role === role)

  // Unknown number, or an account of another kind: back to the list
  if (!account) return <Navigate to={to} replace />

  const isOfficer = role === 'officer'
  const department = DEMO_DEPARTMENTS.find(({ id }) => id === account.departmentId)

  // Never the password: the page shows only what the account list holds
  const info = [
    { label: isOfficer ? 'الرقم الوظيفي' : 'رقم الحساب', value: <span dir="ltr">{account.id}</span> },
    isOfficer && { label: 'المسمّى الوظيفي', value: account.jobTitle },
    isOfficer && { label: 'القسم', value: department?.name },
    isOfficer && { label: 'تاريخ التعيين', value: formatDate(account.hireDate, DATE_ONLY) },
    { label: 'البريد الإلكتروني', value: <span dir="ltr">{account.email}</span> },
    { label: 'رقم الجوال', value: <span dir="ltr">{account.phone}</span> },
    { label: 'تاريخ إنشاء الحساب', value: formatDate(account.joinedAt, DATE_ONLY) },
    { label: 'حالة الحساب', value: <AccountBadge status={account.status} /> },
  ].filter(Boolean)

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
      {role === 'citizen' && (
        <ComplaintsCard
          title="شكاواه"
          complaints={DEMO_COMPLAINTS.filter(({ citizenId }) => citizenId === account.id)}
          labels={['كل الشكاوى', 'مفتوحة', 'محلولة']}
          link={`${ADMIN_LINKS.complaints}?citizen=${account.id}`}
          linkLabel="عرض شكاواه"
          empty="لم يقدّم هذا المواطن أي شكوى بعد."
        />
      )}
      {isOfficer && (
        <ComplaintsCard
          title="الشكاوى المسندة"
          complaints={DEMO_COMPLAINTS.filter(({ officerId }) => officerId === account.id)}
          labels={['مسندة إليه', 'قيد العمل', 'محلولة']}
          link={`${ADMIN_LINKS.complaints}?officer=${account.id}`}
          linkLabel="عرض الشكاوى المسندة"
          empty="لم تُسند إليه أي شكوى بعد."
        />
      )}
    </>
  )
}

// Three counts of the account's complaints, or a line when there are none
function ComplaintsCard({ title, complaints, labels, link, linkLabel, empty }) {
  const stats = [
    { icon: List, value: complaints.length },
    { icon: RefreshCw, value: complaints.filter((complaint) => !isDone(complaint)).length },
    { icon: Check, value: complaints.filter(({ status }) => SOLVED_STATUSES.includes(status)).length },
  ]

  return (
    <Card
      title={title}
      action={
        link &&
        complaints.length > 0 && (
          <Button to={link} variant="link">
            {linkLabel}
          </Button>
        )
      }
    >
      {complaints.length > 0 ? (
        <div className="grid gap-3 sm:grid-cols-3">
          {stats.map((stat, index) => (
            <StatCard key={labels[index]} {...stat} label={labels[index]} />
          ))}
        </div>
      ) : (
        <p className="text-body text-ink-2">{empty}</p>
      )}
    </Card>
  )
}
