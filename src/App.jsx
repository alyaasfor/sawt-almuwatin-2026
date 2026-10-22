// App entry — routes (demo pages for now) · Alia

import { useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Check, CircleAlert, Inbox, Plus, RefreshCw } from 'lucide-react'
import DashboardLayout from './layouts/DashboardLayout'
import PublicLayout from './layouts/PublicLayout'
import PageHeader from './layouts/PageHeader'
import AuthLayout from './layouts/AuthLayout'
import LoginPage from './pages/public/LoginPage'
import RegisterPage from './pages/public/RegisterPage'
import Tabs from './components/Tabs'
import Pagination from './components/Pagination'
import StatCard from './components/StatCard'
import SearchFilters from './components/SearchFilters'
import Card from './components/Card'
import { StatusBadge } from './components/Badges'
import { Checkbox, RadioCard, Toggle, Segmented } from './components/Choices'
import Button from './components/Button'
import TextField from './components/TextField'
import Timeline from './components/Timeline'
import BarChart from './components/charts/BarChart'
import DonutChart from './components/charts/DonutChart'
import LineChart from './components/charts/LineChart'
import HBarList from './components/charts/HBarList'
import { MENUS } from './constants/navigation'
import { ROLE_OPTIONS } from './constants/roles'

// Demo users — replaced by real login data later
const DEMO_USERS = [
  { name: 'أ. سارة الحربي', subtitle: 'مدير النظام', role: 'admin', notifications: 0 },
  { name: 'محمد الشمري', subtitle: 'مواطن', role: 'citizen', notifications: 4 },
  { name: 'م. خالد العتيبي', subtitle: 'قسم الطرق والحفريات', role: 'officer', notifications: 9 },
]

// Public pages — replaced by real pages later
const PUBLIC_PAGES = [
  { path: '/', title: 'الصفحة الرئيسية' },
]

// Auth pages — replaced by real pages later
const TO_LOGIN = { to: '/login', label: 'تسجيل الدخول' }

const AUTH_PAGES = [
  {
    path: '/forgot-password',
    title: 'استعادة كلمة المرور',
    subtitle: 'أدخل بريدك الإلكتروني لنرسل لك رابط إعادة التعيين',
    side: { title: 'تذكّرت كلمة المرور؟', text: 'عُد إلى صفحة الدخول وأكمل من حيث توقفت.', link: TO_LOGIN },
  },
]

// ───── Temporary demo data — removed when real pages are built ─────

const ALL = { value: 'all', label: 'الكل' }

const DEMO_BUTTONS = [
  { label: 'أساسي' },
  { label: 'ثانوي', variant: 'secondary' },
  { label: 'إجراء حسّاس', variant: 'danger' },
  { label: 'تنبيه ثانوي', variant: 'dangerOutline' },
  { label: 'رابط', variant: 'link' },
  { label: 'معطّل', disabled: true },
  { label: 'كبير', size: 'lg' },
  { label: 'صغير', size: 'sm' },
]

const DEMO_FIELDS = [
  { label: 'الاسم الكامل', required: true, placeholder: 'اكتب هنا…' },
  { label: 'الحي', required: true, as: 'select', options: [{ value: '', label: 'اختر الحي' }, { value: 'rawda', label: 'حي الروضة' }] },
  { label: 'رقم الجوال', required: true, dir: 'ltr', defaultValue: '05123', error: 'أدخل رقم جوال صحيحًا يبدأ بـ 05' },
  { label: 'البريد الإلكتروني', type: 'email', dir: 'ltr', defaultValue: 'mohammed@mail.com', success: 'تم التحقق من الصيغة' },
  { label: 'الاسم', readOnly: true, defaultValue: 'محمد' },
  { label: 'كلمة المرور', type: 'password' },
  { label: 'وصف المشكلة', as: 'textarea', placeholder: 'اكتب وصفًا مختصرًا…', className: 'sm:col-span-2' },
]

const DEMO_STATS = [
  { icon: Inbox, value: 5, label: 'شكاوى جديدة مسندة', hint: 'بانتظار البدء' },
  { icon: RefreshCw, value: 7, label: 'قيد المعالجة' },
  { icon: Check, value: 23, label: 'تم حلها هذا الشهر' },
  { icon: CircleAlert, value: 2, label: 'متأخرة عن المهلة', hint: 'تحتاج إجراءً', tone: 'warning' },
]

const DEMO_FILTERS = [
  { name: 'type', label: 'النوع', options: [ALL, { value: 'roads', label: 'الطرق' }, { value: 'lighting', label: 'الإنارة' }] },
  { name: 'status', label: 'الحالة', options: [ALL, { value: 'in_progress', label: 'قيد المعالجة' }] },
  { name: 'period', options: [{ value: '3m', label: 'آخر 3 أشهر' }, { value: '30d', label: 'آخر 30 يومًا' }] },
]
const EMPTY_FILTERS = { type: 'all', status: 'all', period: '3m' }

const DEMO_TABS = [
  { ...ALL, count: 12 },
  { value: 'in_progress', label: 'قيد المعالجة', count: 3 },
  { value: 'resolved', label: 'تم الحل', count: 7 },
]

const DEMO_STATUSES = [
  { value: 'in_progress', label: 'قيد المعالجة' },
  { value: 'resolved', label: 'تم الحل' },
  { value: 'received', label: 'تم الاستلام', disabled: true },
  { value: 'closed', label: 'مغلقة', disabled: true },
]

// All choice controls in one card
function DemoChoices() {
  const [role, setRole] = useState('citizen')

  return (
    <div className="flex flex-col gap-4">
      <Segmented name="role" options={ROLE_OPTIONS} value={role} onChange={setRole} />
      <div className="grid gap-3 md:grid-cols-2">
        {DEMO_STATUSES.map(({ value, label, disabled }) => (
          <RadioCard key={value} name="status" value={value} defaultChecked={value === 'resolved'} disabled={disabled}>
            <StatusBadge status={value} label={label} />
          </RadioCard>
        ))}
      </div>
      <Checkbox name="notifyCitizen" label="إرسال إشعار للمواطن" defaultChecked />
      <Toggle name="emailNotifications" label="البريد الرسمي" defaultChecked />
    </div>
  )
}

const DEMO_CARDS = [
  {
    title: 'الشكاوى حسب الحالة',
    content: (
      <DonutChart
        data={[
          { label: 'تم الاستلام', value: 51 },
          { label: 'قيد المراجعة', value: 77 },
          { label: 'محوّلة', value: 115 },
          { label: 'قيد المعالجة', value: 180 },
          { label: 'تم الحل', value: 603 },
          { label: 'مغلقة', value: 218 },
          { label: 'مرفوضة', value: 40 },
        ]}
      />
    ),
  },
  {
    title: 'الشكاوى حسب القسم',
    content: (
      <BarChart
        data={[
          { label: 'الطرق', value: 42 },
          { label: 'النظافة', value: 36 },
          { label: 'الإنارة', value: 27 },
          { label: 'المياه', value: 22 },
          { label: 'الحدائق', value: 15 },
          { label: 'البناء', value: 11 },
        ]}
      />
    ),
  },
  {
    title: 'الواردة مقابل المحلولة',
    content: (
      <LineChart
        data={[
          { label: 'يوليو', incoming: 210, resolved: 150 },
          { label: 'أغسطس', incoming: 230, resolved: 170 },
          { label: 'سبتمبر', incoming: 220, resolved: 200 },
          { label: 'أكتوبر', incoming: 300, resolved: 190 },
          { label: 'نوفمبر', incoming: 280, resolved: 230 },
          { label: 'ديسمبر', incoming: 320, resolved: 210 },
        ]}
        series={[
          { key: 'incoming', label: 'الواردة' },
          { key: 'resolved', label: 'المحلولة' },
        ]}
      />
    ),
  },
  {
    title: 'متوسط زمن الحل حسب القسم (يوم)',
    content: (
      <HBarList
        data={[
          { label: 'الطرق والحفريات', value: 3.4 },
          { label: 'الإنارة', value: 2.1 },
          { label: 'النظافة', value: 1.6 },
          { label: 'المياه والصرف', value: 4.8 },
          { label: 'الحدائق', value: 3.9 },
        ]}
      />
    ),
  },
  {
    title: 'سجل التحديثات',
    content: (
      <Timeline
        items={[
          { title: 'بدأت المعالجة', time: '15/10 — 09:20 ص', actor: 'قسم الطرق', note: 'تم تحديد موعد الردم والسفلتة يوم الأحد.' },
          { title: 'تم التحويل إلى المختص', time: '14/10 — 01:05 م', actor: 'الإدارة' },
          { title: 'قيد المراجعة', time: '14/10 — 11:30 ص' },
          { title: 'تم الاستلام', time: '14/10 — 10:12 ص' },
        ]}
      />
    ),
  },
  { title: 'عناصر الاختيار', content: <DemoChoices /> },
]

// Placeholder page — replaced by real pages later
function Demo({ title }) {
  const [status, setStatus] = useState('all')
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [filters, setFilters] = useState(EMPTY_FILTERS)

  const changeFilter = (name, value) => setFilters({ ...filters, [name]: value })
  const clearFilters = () => {
    setSearch('')
    setFilters(EMPTY_FILTERS)
  }

  return (
    <>
      <PageHeader
        title={title}
        subtitle="صفحة تجريبية داخل القالب"
        actions={
          <Button to="/citizen/new">
            <Plus size={18} />
            تقديم شكوى جديدة
          </Button>
        }
      />

      <div className="flex flex-wrap items-center gap-3">
        {DEMO_BUTTONS.map(({ label, ...props }) => (
          <Button key={label} {...props}>
            {label}
          </Button>
        ))}
      </div>

      <Card title="حقول الإدخال">
        <div className="grid gap-3 sm:grid-cols-2">
          {DEMO_FIELDS.map((field) => (
            <TextField key={field.label} {...field} />
          ))}
        </div>
      </Card>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {DEMO_STATS.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <SearchFilters
        search={search}
        onSearch={setSearch}
        placeholder="ابحث برقم الشكوى أو العنوان…"
        filters={DEMO_FILTERS}
        values={filters}
        onChange={changeFilter}
        onClear={clearFilters}
      />
      <Tabs tabs={DEMO_TABS} value={status} onChange={setStatus} />
      <Pagination page={page} total={12} onChange={setPage} />

      <div className="grid gap-3 md:gap-4 lg:grid-cols-2">
        {DEMO_CARDS.map(({ title, content }) => (
          <Card key={title} title={title}>
            {content}
          </Card>
        ))}
      </div>
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route element={<PublicLayout />}>
          {PUBLIC_PAGES.map(({ path, title }) => (
            <Route key={path} path={path} element={<PageHeader title={title} subtitle="صفحة تجريبية داخل القالب العام" />} />
          ))}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          {AUTH_PAGES.map(({ path, ...page }) => (
            <Route
              key={path}
              path={path}
              element={
                <AuthLayout {...page}>
                  <TextField label="البريد الإلكتروني" type="email" dir="ltr" required />
                  <TextField label="كلمة المرور" type="password" required />
                  <Button>متابعة</Button>
                </AuthLayout>
              }
            />
          ))}
        </Route>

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

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  )
}