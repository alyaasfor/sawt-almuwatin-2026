// Statistics and reports: complaints by month, type, status and department

import { useState } from 'react'
import { CircleAlert, CircleCheck, Inbox, Printer, Timer } from 'lucide-react'
import PageHeader from '../../layouts/PageHeader'
import Button from '../../components/Button'
import Card from '../../components/Card'
import Table from '../../components/Table'
import StatCard from '../../components/StatCard'
import { Segmented } from '../../components/Choices'
import BarChart from '../../components/charts/BarChart'
import DonutChart from '../../components/charts/DonutChart'
import HBarList from '../../components/charts/HBarList'
import { TYPE_LABELS } from '../../constants/complaintTypes'
import { SOLVED_STATUSES, STATUS_LABELS, WAITING_STATUSES, isDone, isLate } from '../../constants/statuses'
import { DEMO_COMPLAINTS } from '../../data/demoComplaints'
import { DEMO_DEPARTMENTS } from '../../data/demoDepartments'
import { DAY, formatDate } from '../../utils/formatDate'

// Days back from today
const PERIODS = [
  { value: '30', label: 'آخر شهر' },
  { value: '90', label: 'آخر 3 أشهر' },
  { value: '365', label: 'آخر سنة' },
]
const MONTHS = 6
// The donut shows up to 7 slices; the rest join «أخرى»
const MAX_SLICES = 7

const isSolved = ({ status }) => SOLVED_STATUSES.includes(status)
const rate = (part, total) => (total ? `${Math.round((part / total) * 100)}%` : '—')

// Biggest first, then the smallest grouped as «أخرى»
function slices(data) {
  const sorted = data.toSorted((a, b) => b.value - a.value)
  if (sorted.length <= MAX_SLICES) return sorted
  const rest = sorted.slice(MAX_SLICES - 1).reduce((sum, item) => sum + item.value, 0)
  return [...sorted.slice(0, MAX_SLICES - 1), { label: 'أخرى', value: rest }]
}

const DEPARTMENT_COLUMNS = [
  { key: 'name', label: 'القسم' },
  { key: 'total', label: 'الشكاوى' },
  { key: 'open', label: 'مفتوحة' },
  { key: 'late', label: 'متأخرة' },
  { key: 'solved', label: 'محلولة' },
  { key: 'rate', label: 'نسبة الحل' },
]

export default function ReportsPage() {
  const [period, setPeriod] = useState('90')
  const complaints = DEMO_COMPLAINTS.filter(({ createdAt }) => Date.now() - new Date(createdAt) <= period * DAY)

  const count = (match) => complaints.filter(match).length
  const solved = count(isSolved)

  const stats = [
    { icon: Inbox, value: complaints.length, label: 'إجمالي الشكاوى' },
    { icon: CircleCheck, value: rate(solved, complaints.length), label: 'نسبة الحل', hint: `${solved} شكوى محلولة` },
    { icon: Timer, value: count(({ status }) => WAITING_STATUSES.includes(status)), label: 'بانتظار الإسناد' },
    { icon: CircleAlert, value: count(isLate), label: 'متأخرة عن المهلة', tone: 'warning' },
  ]

  // Last months up to this one, whatever the period
  const now = new Date()
  const byMonth = Array.from({ length: MONTHS }, (_, index) => {
    const month = new Date(now.getFullYear(), now.getMonth() - (MONTHS - 1 - index), 1)
    const inMonth = ({ createdAt }) => {
      const date = new Date(createdAt)
      return date.getFullYear() === month.getFullYear() && date.getMonth() === month.getMonth()
    }
    return { label: formatDate(month, { month: 'short' }), value: DEMO_COMPLAINTS.filter(inMonth).length }
  })

  // Only the types and statuses that have complaints
  const byType = slices(
    Object.keys(TYPE_LABELS)
      .map((type) => ({ label: TYPE_LABELS[type], value: count((complaint) => complaint.type === type) }))
      .filter(({ value }) => value > 0),
  )
  const byStatus = Object.keys(STATUS_LABELS)
    .map((status) => ({ label: STATUS_LABELS[status], value: count((complaint) => complaint.status === status) }))
    .filter(({ value }) => value > 0)

  const departments = DEMO_DEPARTMENTS.map(({ id, name }) => {
    const own = complaints.filter(({ departmentId }) => departmentId === id)
    const ownSolved = own.filter(isSolved).length
    return {
      id,
      name,
      total: own.length,
      open: own.filter((complaint) => !isDone(complaint)).length,
      late: own.filter(isLate).length,
      solved: ownSolved,
      rate: rate(ownSolved, own.length),
    }
  })

  return (
    <>
      <PageHeader
        title="الإحصائيات والتقارير"
        subtitle="أداء البلدية في معالجة الشكاوى"
        actions={
          <>
            <Segmented name="period" options={PERIODS} value={period} onChange={setPeriod} className="min-w-72" />
            <Button variant="secondary" onClick={() => window.print()}>
              <Printer size={16} />
              طباعة
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card title={`الشكاوى الواردة — آخر ${MONTHS} أشهر`}>
          <BarChart data={byMonth} />
        </Card>
        <Card title="الشكاوى حسب النوع">
          {byType.length > 0 ? <DonutChart data={byType} /> : <Empty />}
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="min-w-0 lg:col-span-2">
          <Card title="أداء الأقسام">
            <Table columns={DEPARTMENT_COLUMNS} rows={departments} />
          </Card>
        </div>
        <Card title="الشكاوى حسب الحالة">
          {byStatus.length > 0 ? <HBarList data={byStatus} /> : <Empty />}
        </Card>
      </div>
    </>
  )
}

// No complaints in the chosen period
function Empty() {
  return <p className="py-6 text-center text-table text-ink-2">لا توجد شكاوى في هذه الفترة</p>
}
