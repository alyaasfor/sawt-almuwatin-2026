// App entry — routes (demo pages for now) · Alia

import { useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Check, CircleAlert, Inbox, RefreshCw } from 'lucide-react'
import DashboardLayout from './layouts/DashboardLayout'
import PageHeader from './layouts/PageHeader'
import Tabs from './components/Tabs'
import Pagination from './components/Pagination'
import StatCard from './components/StatCard'
import { MENUS } from './constants/navigation'

// Demo users — replaced by real login data later
const DEMO_USERS = [
  { name: 'أ. سارة الحربي', subtitle: 'مدير النظام', role: 'admin', notifications: 0 },
  { name: 'محمد الشمري', subtitle: 'مواطن', role: 'citizen', notifications: 4 },
  { name: 'م. خالد العتيبي', subtitle: 'قسم الطرق والحفريات', role: 'officer', notifications: 9 },
]

// Temporary — to test Tabs
const DEMO_TABS = [
  { value: 'all', label: 'الكل', count: 12 },
  { value: 'in_progress', label: 'قيد المعالجة', count: 3 },
  { value: 'resolved', label: 'تم الحل', count: 7 },
]

// Temporary — to test StatCard
const DEMO_STATS = [
  { icon: Inbox, value: 5, label: 'شكاوى جديدة مسندة', hint: 'بانتظار البدء' },
  { icon: RefreshCw, value: 7, label: 'قيد المعالجة' },
  { icon: Check, value: 23, label: 'تم حلها هذا الشهر' },
  { icon: CircleAlert, value: 2, label: 'متأخرة عن المهلة', hint: 'تحتاج إجراءً', tone: 'warning' },
]

// Placeholder page — replaced by real pages later
function Demo({ title }) {
  const [status, setStatus] = useState('all')
  const [page, setPage] = useState(1)

  return (
    <>
      <PageHeader title={title} subtitle="صفحة تجريبية داخل القالب" />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {DEMO_STATS.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>
      <Tabs tabs={DEMO_TABS} value={status} onChange={setStatus} />
      <Pagination page={page} total={12} onChange={setPage} />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        {DEMO_USERS.map((user) => (
          <Route
            key={user.role}
            path={`/${user.role}`}
            element={<DashboardLayout user={user} counts={{ notifications: user.notifications }} />}
          >
            {MENUS[user.role].map(({ to, label }) => (
              <Route key={to} path={to} element={<Demo title={label} />} />
            ))}
          </Route>
        ))}
        <Route path="*" element={<Navigate to="/admin" />} />
      </Routes>
    </BrowserRouter>
  )
}