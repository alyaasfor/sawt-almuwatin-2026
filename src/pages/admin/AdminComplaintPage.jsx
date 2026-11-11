// Admin complaint details: data, history, notes and the admin actions (assign, reject, close)

import { useState } from 'react'
import { Navigate, useOutletContext, useParams } from 'react-router-dom'
import PageHeader from '../../layouts/PageHeader'
import Card from '../../components/Card'
import Button from '../../components/Button'
import Alert from '../../components/Alert'
import TextField from '../../components/TextField'
import InfoList from '../../components/InfoList'
import ImageGrid from '../../components/ImageGrid'
import Timeline from '../../components/Timeline'
import MapPlaceholder from '../../components/MapPlaceholder'
import ComplaintLocation from '../../components/ComplaintLocation'
import AppealsCard from '../../components/AppealsCard'
import { Deadline } from '../../components/ComplaintsTable'
import { PriorityBadge, StatusBadge } from '../../components/Badges'
import { TYPE_LABELS } from '../../constants/complaintTypes'
import { ADMIN_LINKS } from '../../constants/navigation'
import { PRIORITY_OPTIONS } from '../../constants/priorities'
import { SOLVED_STATUSES, STATUS_LABELS, WAITING_STATUSES, WORKING_STATUSES } from '../../constants/statuses'
import { DEMO_COMPLAINTS, DEMO_DETAILS } from '../../data/demoComplaints'
import { DEMO_DEPARTMENTS, DEPARTMENT_NAMES } from '../../data/demoDepartments'
import { DEMO_OFFICERS, DEMO_USERS } from '../../data/demoUser'
import { DATE_ONLY, DAY, formatDate } from '../../utils/formatDate'

const NOTE_KINDS = { internal: 'ملاحظة داخلية', admin: 'من الإدارة' }
const STATUS_ORDER = Object.keys(STATUS_LABELS)
// Statuses where the assignment can still change
const ASSIGNABLE_STATUSES = [...WAITING_STATUSES, ...WORKING_STATUSES]
// Days the due date gets when nothing was set
const DEFAULT_DUE_DAYS = 7

// Names of every account, so a suspended officer still shows on old complaints
const OFFICER_NAMES = Object.fromEntries(DEMO_USERS.map(({ id, name }) => [id, name]))
const DEPARTMENT_OPTIONS = [{ value: '', label: 'اختر القسم' }, ...DEMO_DEPARTMENTS.map(({ id, name }) => ({ value: id, label: name }))]

// ISO date → local yyyy-mm-dd for a date field
const dateValue = (iso) => new Date(iso).toLocaleDateString('en-CA')

export default function AdminComplaintPage() {
  const { id } = useParams()
  const { user } = useOutletContext()
  const found = DEMO_COMPLAINTS.find((complaint) => complaint.id === id)
  // Shown at once; sent to the backend later
  const [changes, setChanges] = useState({})
  const [actions, setActions] = useState([])
  const [notes, setNotes] = useState(DEMO_DETAILS.notes)
  const [notice, setNotice] = useState('')
  const [rejecting, setRejecting] = useState(false)

  // Unknown number: back to the list
  if (!found) return <Navigate to={ADMIN_LINKS.complaints} replace />

  const complaint = { ...DEMO_DETAILS, ...found, ...changes }
  const me = { id: user.id, name: user.name }
  const waiting = WAITING_STATUSES.includes(complaint.status)

  const info = [
    { label: 'النوع', value: TYPE_LABELS[complaint.type] },
    { label: 'تاريخ التقديم', value: formatDate(complaint.createdAt, DATE_ONLY) },
    { label: 'القسم المختص', value: DEPARTMENT_NAMES[complaint.departmentId] ?? 'لم تُسند بعد' },
    { label: 'المسؤول', value: OFFICER_NAMES[complaint.officerId] ?? '—' },
    { label: 'المهلة', value: complaint.dueDate ? <>{formatDate(complaint.dueDate, DATE_ONLY)} · <Deadline {...complaint} /></> : '—' },
    { label: 'المواطن', value: <>{complaint.citizen.name} · <span dir="ltr">{complaint.citizen.phone}</span></> },
  ]

  // Demo history up to the complaint's status; a rejected one never left the admin
  const reached = STATUS_ORDER.indexOf(found.status === 'rejected' ? 'review' : found.status)
  const history = [...actions, ...complaint.history.filter((item) => STATUS_ORDER.indexOf(item.status) <= reached)].map((item) => ({
    title: STATUS_LABELS[item.status],
    actor: item.actor.name,
    time: formatDate(item.time),
    note: item.note,
  }))
  const timeline = notes.map((note) => ({ title: note.author.name, actor: NOTE_KINDS[note.kind], time: formatDate(note.time), note: note.text }))
  // The fix photos come with the solution
  const showFix = SOLVED_STATUSES.includes(complaint.status) && complaint.fixImages.length > 0

  // Saves the change and logs the new status
  const act = (change, message, note) => {
    setChanges({ ...changes, ...change })
    if (change.status && change.status !== complaint.status) {
      setActions([{ status: change.status, actor: me, time: new Date().toISOString(), note }, ...actions])
    }
    setNotice(message)
  }

  const assign = (assignment) => {
    const officer = OFFICER_NAMES[assignment.officerId]
    const department = DEPARTMENT_NAMES[assignment.departmentId]
    // New assignment, a move to another officer, or only the priority or due date changed
    const message = waiting
      ? `أُسندت الشكوى إلى ${officer} — ${department}.`
      : assignment.officerId !== complaint.officerId
        ? `نُقلت الشكوى إلى ${officer} — ${department}.`
        : 'عُدّل إسناد الشكوى.'
    act({ ...assignment, status: waiting ? 'assigned' : complaint.status }, message)
  }

  const reject = (event) => {
    event.preventDefault()
    const reason = new FormData(event.currentTarget).get('reason').trim()
    act({ status: 'rejected', rejectReason: reason }, 'رُفضت الشكوى، وسيصل السبب إلى المواطن.', reason)
    setRejecting(false)
  }

  // The close date starts the citizen's appeal window
  const close = () => act({ status: 'closed', closedAt: new Date().toISOString() }, 'أُغلقت الشكوى.')

  const addNote = (event) => {
    event.preventDefault()
    const text = new FormData(event.currentTarget).get('note').trim()
    if (!text) return
    setNotes([{ id: Date.now(), author: me, kind: 'admin', time: new Date().toISOString(), text }, ...notes])
    event.currentTarget.reset()
  }

  return (
    <>
      <PageHeader
        title={complaint.title}
        subtitle={
          <span className="flex items-center gap-2">
            <span dir="ltr">{complaint.id}</span>
            <PriorityBadge priority={complaint.priority} />
          </span>
        }
        actions={<StatusBadge status={complaint.status} />}
      />
      {notice && <Alert type="success">{notice}</Alert>}
      {complaint.status === 'rejected' && (
        <Alert type="error" title="شكوى مرفوضة">
          {complaint.rejectReason}
        </Alert>
      )}
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="flex min-w-0 flex-col gap-4 lg:col-span-2">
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
          <Card title="سجل الحالات">
            <Timeline items={history} />
          </Card>
          <AppealsCard appeals={complaint.appeals} />
          <Card title="الملاحظات">
            <Timeline items={timeline} />
            <form onSubmit={addNote} className="flex flex-col gap-2 border-t border-line-2 pt-3">
              <TextField as="textarea" name="note" label="ملاحظة للقسم" placeholder="أضف توجيهًا أو ملاحظة…" />
              <Button type="submit" variant="secondary" className="self-end">
                إضافة
              </Button>
            </form>
          </Card>
        </div>
        <aside className="flex flex-col gap-4">
          {ASSIGNABLE_STATUSES.includes(complaint.status) && (
            <Card title={waiting ? 'إسناد الشكوى' : 'تعديل الإسناد'}>
              <AssignForm complaint={complaint} onAssign={assign} />
            </Card>
          )}
          {waiting && (
            <Card title="رفض الشكوى">
              {rejecting ? (
                <form onSubmit={reject} className="flex flex-col gap-2">
                  <TextField as="textarea" name="reason" label="سبب الرفض" placeholder="يظهر للمواطن…" required />
                  <div className="flex gap-2">
                    <Button type="submit" variant="danger">
                      تأكيد الرفض
                    </Button>
                    <Button variant="secondary" onClick={() => setRejecting(false)}>
                      إلغاء
                    </Button>
                  </div>
                </form>
              ) : (
                <Button variant="secondary" onClick={() => setRejecting(true)}>
                  رفض الشكوى (خارج الاختصاص أو مكررة)
                </Button>
              )}
            </Card>
          )}
          {complaint.status === 'resolved' && (
            <Card title="إغلاق الشكوى">
              <p className="text-table text-ink-2">راجع صورة ما بعد الإصلاح قبل الإغلاق.</p>
              <Button onClick={close}>تأكيد الحل وإغلاق الشكوى</Button>
            </Card>
          )}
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

// Department, officer, priority and due date; the officer list follows the department
function AssignForm({ complaint, onAssign }) {
  const [departmentId, setDepartmentId] = useState(complaint.departmentId ?? '')
  const officers = DEMO_OFFICERS.filter((officer) => officer.departmentId === departmentId)
  const officerOptions = [{ value: '', label: 'اختر المسؤول' }, ...officers.map(({ id, name }) => ({ value: id, label: name }))]
  const dueDate = complaint.dueDate ?? new Date(Date.now() + DEFAULT_DUE_DAYS * DAY).toISOString()

  const handleSubmit = (event) => {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget))
    onAssign({ ...data, dueDate: new Date(data.dueDate).toISOString() })
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <TextField
        as="select"
        name="departmentId"
        label="القسم"
        options={DEPARTMENT_OPTIONS}
        value={departmentId}
        onChange={(event) => setDepartmentId(event.target.value)}
        required
      />
      {/* A new department clears the officer */}
      <TextField
        key={departmentId}
        as="select"
        name="officerId"
        label="المسؤول"
        options={officerOptions}
        defaultValue={departmentId === complaint.departmentId ? complaint.officerId : ''}
        required
      />
      <TextField as="select" name="priority" label="الأولوية" options={PRIORITY_OPTIONS} defaultValue={complaint.priority} />
      <TextField type="date" name="dueDate" label="المهلة" defaultValue={dateValue(dueDate)} min={dateValue(new Date().toISOString())} required />
      <Button type="submit">{complaint.departmentId ? 'حفظ التعديل' : 'إسناد الشكوى'}</Button>
    </form>
  )
}