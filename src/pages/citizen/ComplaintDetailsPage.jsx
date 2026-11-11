// 10 — Complaint details: status, data, images, location, updates with their messages, and the appeal on a closed complaint
// Each update comes as a notification; its «عرض» opens this page to read the full message (no chat, one-way only)

import { useState } from 'react'
import { Navigate, useOutletContext, useParams } from 'react-router-dom'
import PageHeader from '../../layouts/PageHeader'
import Card from '../../components/Card'
import Stepper from '../../components/Stepper'
import Alert from '../../components/Alert'
import Button from '../../components/Button'
import TextField from '../../components/TextField'
import InfoList from '../../components/InfoList'
import ImageGrid from '../../components/ImageGrid'
import Timeline from '../../components/Timeline'
import MapPlaceholder from '../../components/MapPlaceholder'
import ComplaintLocation from '../../components/ComplaintLocation'
import AppealsCard from '../../components/AppealsCard'
import { StatusBadge } from '../../components/Badges'
import { MAX_APPEALS, appealBlock, appealDaysLeft } from '../../constants/appeals'
import { TYPE_LABELS } from '../../constants/complaintTypes'
import { CITIZEN_LINKS } from '../../constants/navigation'
import { SOLVED_STATUSES, STATUS_LABELS } from '../../constants/statuses'
import { DEMO_COMPLAINTS, DEMO_DETAILS } from '../../data/demoComplaints'
import { DEPARTMENT_NAMES } from '../../data/demoDepartments'
import { DATE_ONLY, daysText, formatDate } from '../../utils/formatDate'

// Normal path of a complaint; «rejected» is shown apart
const STATUS_PATH = ['received', 'review', 'assigned', 'in_progress', 'resolved', 'closed']
const PATH_LABELS = STATUS_PATH.map((status) => STATUS_LABELS[status])
const STATUS_ORDER = Object.keys(STATUS_LABELS)

export default function ComplaintDetailsPage() {
  const { id } = useParams()
  const { user } = useOutletContext()
  // Shown at once; sent to the backend later
  const [changes, setChanges] = useState({})
  const [notice, setNotice] = useState('')
  // Only the citizen's own complaints
  const found = DEMO_COMPLAINTS.find((complaint) => complaint.id === id && complaint.citizenId === user.id)

  // Unknown number: back to the list
  if (!found) return <Navigate to={CITIZEN_LINKS.complaints} replace />

  const complaint = { ...DEMO_DETAILS, ...found, ...changes }
  const current = STATUS_PATH.indexOf(complaint.status)
  // The fix photos come with the solution, and stay after an appeal reopens it
  const showFix = (SOLVED_STATUSES.includes(complaint.status) || complaint.closedAt) && complaint.fixImages.length > 0

  // Updates up to the complaint's status, newest first, each with the officer's message if any; a rejected one never left review
  const reached = STATUS_ORDER.indexOf(complaint.status === 'rejected' ? 'review' : complaint.status)
  const updates = complaint.history
    .filter((item) => STATUS_ORDER.indexOf(item.status) <= reached)
    .map((item) => ({ title: STATUS_LABELS[item.status], time: formatDate(item.time), note: item.note }))

  const info = [
    { label: 'رقم الشكوى', value: <span dir="ltr">{complaint.id}</span> },
    { label: 'النوع', value: TYPE_LABELS[complaint.type] },
    { label: 'تاريخ التقديم', value: formatDate(complaint.createdAt, DATE_ONLY) },
    // Both stay empty until the admin assigns the complaint
    { label: 'القسم المختص', value: DEPARTMENT_NAMES[complaint.departmentId] ?? '—' },
    { label: 'الموعد المتوقع', value: complaint.dueDate ? formatDate(complaint.dueDate, DATE_ONLY) : '—' },
    complaint.closedAt && { label: 'تاريخ الإغلاق', value: formatDate(complaint.closedAt, DATE_ONLY) },
  ].filter(Boolean)

  // The complaint goes back to review; its data, close date and earlier appeals stay
  const appeal = (reason) => {
    setChanges({ status: 'review', appeals: [...complaint.appeals, { time: new Date().toISOString(), reason }] })
    setNotice('أُرسل اعتراضك، وعادت الشكوى إلى المراجعة.')
  }

  return (
    <>
      <PageHeader
        title={complaint.title}
        subtitle={<span dir="ltr">{complaint.id}</span>}
        actions={<StatusBadge status={complaint.status} />}
      />
      {notice && <Alert type="success">{notice}</Alert>}
      {complaint.status === 'rejected' ? (
        <Alert type="error" title="رُفضت الشكوى">
          {complaint.rejectReason}
        </Alert>
      ) : (
        <Card>
          <Stepper steps={PATH_LABELS} current={current} />
        </Card>
      )}
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="flex flex-col gap-4 lg:col-span-2">
          <Card title="بيانات الشكوى">
            <InfoList items={info} />
            <p className="border-t border-line-2 pt-3 text-body text-ink-2">{complaint.description}</p>
          </Card>
          <Card title="صور المشكلة">
            <ImageGrid images={complaint.images} />
          </Card>
          {showFix && (
            <Card title="صور الإصلاح">
              <ImageGrid images={complaint.fixImages} />
            </Card>
          )}
          <Card title="تحديثات الشكوى">
            <Timeline items={updates} />
          </Card>
          <AppealsCard appeals={complaint.appeals} />
        </div>
        <aside className="flex flex-col gap-4">
          {complaint.status === 'closed' && <AppealCard complaint={complaint} onAppeal={appeal} />}
          <Card title="الموقع">
            <MapPlaceholder className="h-40" />
            <p className="text-label text-ink-2">
              <ComplaintLocation {...complaint} />
            </p>
          </Card>
        </aside>
      </div>
    </>
  )
}

// Always on a closed complaint; usable within the appeal window while appeals are left, otherwise it says why not
function AppealCard({ complaint, onAppeal }) {
  const [writing, setWriting] = useState(false)
  const block = appealBlock(complaint)
  // While usable, one or two appeals are left
  const left = MAX_APPEALS - complaint.appeals.length === 1 ? 'بقي لك اعتراض واحد' : 'لك اعتراضان'
  const hint = block || `يمكنك الاعتراض خلال ${daysText(appealDaysLeft(complaint), 'يوم', 'يومين')} — ${left}.`

  const submit = (event) => {
    event.preventDefault()
    const reason = new FormData(event.currentTarget).get('reason').trim()
    if (reason) onAppeal(reason)
  }

  return (
    <Card title="الاعتراض على الإغلاق">
      {writing ? (
        <form onSubmit={submit} className="flex flex-col gap-3">
          <TextField as="textarea" name="reason" label="سبب الاعتراض" placeholder="ما الذي لم يُحل بعد؟" minLength={10} required />
          <div className="flex flex-wrap gap-2">
            <Button type="submit">إرسال الاعتراض</Button>
            <Button variant="secondary" onClick={() => setWriting(false)}>
              إلغاء
            </Button>
          </div>
        </form>
      ) : (
        <>
          <Button variant="secondary" disabled={Boolean(block)} onClick={() => setWriting(true)} aria-describedby="appeal-hint" className="self-start">
            تقديم اعتراض
          </Button>
          <p id="appeal-hint" className={`text-label ${block ? 'text-umber-500' : 'text-ink-2'}`}>
            {hint}
          </p>
        </>
      )}
    </Card>
  )
}
