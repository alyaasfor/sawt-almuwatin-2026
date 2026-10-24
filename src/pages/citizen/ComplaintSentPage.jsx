// 08 — Complaint sent (success + summary) · Alia

import { useState } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { Check, Copy } from 'lucide-react'
import PageHeader from '../../layouts/PageHeader'
import Card from '../../components/Card'
import Button from '../../components/Button'
import Alert from '../../components/Alert'
import { StatusBadge } from '../../components/Badges'
import { TYPE_LABELS } from '../../constants/complaintTypes'
import { COMPLAINT_STEPS } from '../../constants/complaintSteps'

// Latin digits, e.g. 24/10/2026, 7:30 م
const formatDate = (iso) => new Date(iso).toLocaleString('ar-u-nu-latn', { dateStyle: 'short', timeStyle: 'short' })

export default function ComplaintSentPage() {
  const { state: complaint } = useLocation()
  const [copied, setCopied] = useState(false)

  // Opened without a sent complaint: go to the dashboard
  if (!complaint) return <Navigate to="/citizen" replace />

  const copyId = async () => {
    await navigator.clipboard.writeText(complaint.id)
    setCopied(true)
  }

  const summary = [
    { label: 'العنوان', value: complaint.title },
    { label: 'النوع', value: TYPE_LABELS[complaint.type] },
    { label: 'الموقع', value: [complaint.street, complaint.landmark].filter(Boolean).join(' — ') },
    { label: 'التاريخ', value: formatDate(complaint.createdAt) },
    { label: 'الحالة', value: <StatusBadge status="received" /> },
  ]

  return (
    <>
      <PageHeader title="تأكيد إرسال الشكوى" />

      <Card>
        <div className="flex flex-col items-center gap-2 py-4 text-center">
          <span className="flex size-16 items-center justify-center rounded-full bg-forest-500 text-white ring-8 ring-forest-50">
            <Check size={32} />
          </span>
          <h2 className="mt-2 text-h2 font-bold text-forest-700">تم إرسال شكواك بنجاح</h2>
          <p className="text-body text-ink-2">سنُبلغك بكل تحديث على حالة الشكوى عبر الإشعارات.</p>
        </div>

        <div className="flex flex-col items-center gap-1 rounded-card border border-dashed border-wheat-400 bg-wheat-50 p-4">
          <span className="text-label text-ink-2">رقم الشكوى</span>
          <b dir="ltr" className="text-display font-bold tracking-wide text-forest-700">
            {complaint.id}
          </b>
          <Button variant="link" onClick={copyId}>
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? 'تم النسخ' : 'نسخ الرقم'}
          </Button>
        </div>
      </Card>

      <Card title="ملخّص الشكوى">
        <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-table">
          {summary.map(({ label, value }) => (
            <div key={label} className="contents">
              <dt className="text-ink-2">{label}</dt>
              <dd className="font-medium text-ink">{value}</dd>
            </div>
          ))}
        </dl>
      </Card>

      <Alert title="ماذا بعد؟">تُراجع الشكوى وتُحوَّل للقسم المختص خلال يوم عمل، والمدة المتوقعة للمعالجة 3–5 أيام عمل.</Alert>

      <div className="flex flex-wrap justify-center gap-3">
        <Button to="/citizen/complaints">متابعة الشكوى</Button>
        <Button to="/citizen" variant="secondary">
          العودة للوحة التحكم
        </Button>
        <Button to={COMPLAINT_STEPS[0].to} variant="secondary">
          تقديم شكوى أخرى
        </Button>
      </div>
    </>
  )
}