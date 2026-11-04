// 14 — Complaint details and handling: data, notes and actions

import { useState } from 'react'
import { Navigate, useNavigate, useOutletContext, useParams } from 'react-router-dom'
import PageHeader from '../../layouts/PageHeader'
import Card from '../../components/Card'
import Button from '../../components/Button'
import Alert from '../../components/Alert'
import TextField from '../../components/TextField'
import InfoList from '../../components/InfoList'
import ImageGrid from '../../components/ImageGrid'
import Timeline from '../../components/Timeline'
import MapPlaceholder from '../../components/MapPlaceholder'
import { Deadline } from '../../components/ComplaintsTable'
import { PriorityBadge, StatusBadge } from '../../components/Badges'
import { TYPE_LABELS } from '../../constants/complaintTypes'
import { fullAddress } from '../../constants/complaintSteps'
import { OFFICER_LINKS } from '../../constants/navigation'
import { isDone } from '../../constants/statuses'
import { DEMO_COMPLAINTS, DEMO_DETAILS } from '../../data/demoComplaints'
import { DATE_ONLY, formatDate } from '../../utils/formatDate'

const NOTE_KINDS = { internal: 'ملاحظة داخلية', admin: 'من الإدارة' }

// Only part of the number is shown, e.g. 0554•••987
const maskPhone = (phone) => `${phone.slice(0, 4)}•••${phone.slice(-3)}`

export default function ComplaintHandlingPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useOutletContext()
  // Only complaints of the officer's department
  const found = DEMO_COMPLAINTS.find((complaint) => complaint.id === id && complaint.departmentId === user.departmentId)
  const [notes, setNotes] = useState(DEMO_DETAILS.notes)
  const [returning, setReturning] = useState(false)

  // Unknown number: back to the list
  if (!found) return <Navigate to={OFFICER_LINKS.complaints} replace />

  const complaint = { ...DEMO_DETAILS, ...found }
  // A colleague's or a finished complaint is read only
  const mine = complaint.officerId === user.id
  const canEdit = mine && !isDone(complaint)

  const info = [
    { label: 'النوع', value: TYPE_LABELS[complaint.type] },
    { label: 'تاريخ الإسناد', value: formatDate(complaint.assignedAt, DATE_ONLY) },
    { label: 'المهلة', value: <>{formatDate(complaint.dueDate, DATE_ONLY)} · <Deadline {...complaint} /></> },
    { label: 'المواطن', value: <>{complaint.citizen.name} · <span dir="ltr">{maskPhone(complaint.citizen.phone)}</span></> },
  ]
  const timeline = notes.map((note) => ({ title: note.author.name, actor: NOTE_KINDS[note.kind], time: formatDate(note.time), note: note.text }))

  // Shown at once; sent to the backend later
  const addNote = (event) => {
    event.preventDefault()
    const text = new FormData(event.currentTarget).get('note').trim()
    if (!text) return
    setNotes([{ id: Date.now(), author: { id: user.id, name: user.name }, kind: 'internal', time: new Date().toISOString(), text }, ...notes])
    event.currentTarget.reset()
  }

  // The complaint leaves the officer's list; sent to the backend later
  const returnToAdmin = (event) => {
    event.preventDefault()
    navigate(OFFICER_LINKS.complaints, { replace: true })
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

      {!mine && <Alert title="للقراءة فقط">هذه الشكوى مسندة إلى زميل في القسم.</Alert>}

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="flex min-w-0 flex-col gap-4 lg:col-span-2">
          <Card title="بيانات الشكوى">
            <InfoList items={info} />
            <p className="border-t border-line-2 pt-3 text-body text-ink-2">{complaint.description}</p>
          </Card>

          <Card title="صور المشكلة">
            <ImageGrid images={complaint.images} />
          </Card>

          <Card title="ملاحظات المعالجة">
            <Timeline items={timeline} />
            {canEdit && (
              <form onSubmit={addNote} className="flex flex-col gap-2 border-t border-line-2 pt-3">
                <TextField as="textarea" name="note" label="ملاحظة جديدة" placeholder="أضف ملاحظة معالجة…" />
                <Button type="submit" variant="secondary" className="self-end">
                  إضافة
                </Button>
              </form>
            )}
          </Card>
        </div>

        <aside className="flex flex-col gap-4">
          <Card title="الموقع">
            <MapPlaceholder className="h-40" />
            <p className="text-label text-ink-2">{fullAddress(complaint)}</p>
          </Card>

          {canEdit && (
            <Card title="الإجراءات">
              <Button to={`${OFFICER_LINKS.complaints}/${complaint.id}/update`}>تحديث حالة الشكوى</Button>
              {returning ? (
                <form onSubmit={returnToAdmin} className="flex flex-col gap-2">
                  <TextField as="textarea" name="reason" label="سبب الإعادة" placeholder="لماذا ليست من اختصاصك؟" required />
                  <div className="flex gap-2">
                    <Button type="submit" variant="danger">
                      تأكيد الإعادة
                    </Button>
                    <Button variant="secondary" onClick={() => setReturning(false)}>
                      إلغاء
                    </Button>
                  </div>
                </form>
              ) : (
                <Button variant="secondary" onClick={() => setReturning(true)}>
                  إعادة للإدارة (ليست من اختصاصي)
                </Button>
              )}
            </Card>
          )}
        </aside>
      </div>
    </>
  )
}