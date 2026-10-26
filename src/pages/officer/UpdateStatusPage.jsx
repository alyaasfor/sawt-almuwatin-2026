// 15 — Update complaint status: new status, note and proof of the fix · Alia

import { useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import PageHeader from '../../layouts/PageHeader'
import Card from '../../components/Card'
import Button from '../../components/Button'
import Alert from '../../components/Alert'
import TextField from '../../components/TextField'
import ImageUpload from '../../components/ImageUpload'
import Timeline from '../../components/Timeline'
import { Checkbox, RadioCard, Segmented } from '../../components/Choices'
import { StatusBadge } from '../../components/Badges'
import { OFFICER_LINKS } from '../../constants/navigation'
import { DONE_STATUSES, STATUS_LABELS } from '../../constants/statuses'
import { DEMO_ASSIGNED, DEMO_ASSIGNED_DETAILS } from '../../data/demoAssigned'
import { DEMO_OFFICER } from '../../data/demoUser'
import { formatDate } from '../../utils/formatDate'

// Statuses the officer may move to; «closed» is for the admin
const NEXT = { assigned: ['in_progress'], in_progress: ['resolved'] }
const CHOICES = ['in_progress', 'resolved', 'closed']
const STATUS_ORDER = Object.keys(STATUS_LABELS)

const NOTE_KINDS = [
  { value: 'public', label: 'ملاحظة للمواطن' },
  { value: 'internal', label: 'ملاحظة داخلية' },
]

export default function UpdateStatusPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const user = DEMO_OFFICER
  const found = DEMO_ASSIGNED.find((complaint) => complaint.id === id)
  const [status, setStatus] = useState(NEXT[found?.status]?.[0])
  const [noteKind, setNoteKind] = useState('public')
  const [afterImages, setAfterImages] = useState([])
  const [error, setError] = useState('')

  const detailsLink = `${OFFICER_LINKS.complaints}/${id}`

  // Only the officer's open complaints can be updated
  if (!found || found.officerId !== user.id || DONE_STATUSES.includes(found.status)) {
    return <Navigate to={found ? detailsLink : OFFICER_LINKS.complaints} replace />
  }

  const complaint = { ...DEMO_ASSIGNED_DETAILS, ...found }
  const resolving = status === 'resolved'

  // History up to the current status only
  const current = STATUS_ORDER.indexOf(complaint.status)
  const history = complaint.history
    .filter((item) => STATUS_ORDER.indexOf(item.status) <= current)
    .map((item) => ({ title: STATUS_LABELS[item.status], actor: item.actor, time: formatDate(item.time), note: item.note }))

  // Sent to the backend later
  const handleSubmit = (event) => {
    event.preventDefault()
    if (resolving && afterImages.length === 0) return setError('صورة ما بعد الإصلاح إلزامية عند «تم الحل»')
    navigate(detailsLink, { replace: true })
  }

  return (
    <form onSubmit={handleSubmit} className="contents">
      <PageHeader title="تحديث حالة الشكوى" subtitle={`${complaint.id} — ${complaint.title}`} />

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="flex min-w-0 flex-col gap-4 lg:col-span-2">
          <Card title="الحالة الجديدة">
            <p className="flex items-center gap-2 text-table text-ink-2">
              الحالة الحالية: <StatusBadge status={complaint.status} />
            </p>
            <div className="grid gap-2 sm:grid-cols-3">
              {CHOICES.map((choice) => (
                <RadioCard
                  key={choice}
                  name="status"
                  value={choice}
                  checked={status === choice}
                  onChange={() => setStatus(choice)}
                  disabled={!NEXT[complaint.status].includes(choice)}
                >
                  {STATUS_LABELS[choice]}
                </RadioCard>
              ))}
            </div>
            <p className="text-caption text-ink-2">الحالات غير المتاحة لدورك تظهر باهتة، و«مغلقة» تتم من الإدارة بعد تأكيد الحل.</p>
          </Card>

          <Card title="الملاحظة">
            <Segmented name="noteKind" options={NOTE_KINDS} value={noteKind} onChange={setNoteKind} />
            <TextField
              as="textarea"
              name="note"
              label={noteKind === 'public' ? 'تظهر للمواطن في الإشعار' : 'تظهر للموظفين فقط'}
              placeholder="اكتب ما تم…"
            />
          </Card>

          {resolving && (
            <Card title="توثيق الحل">
              <p className="text-table text-ink-2">صورة بعد الإصلاح، إلزامية عند «تم الحل».</p>
              <ImageUpload
                max={3}
                onChange={(files) => {
                  setAfterImages(files)
                  setError('')
                }}
              />
            </Card>
          )}

          <Card title="الإشعار">
            <Checkbox name="notify" label="إرسال إشعار للمواطن بالتحديث" defaultChecked />
            {resolving && <Checkbox name="askRating" label="طلب تقييم الخدمة من المواطن" defaultChecked />}
          </Card>
        </div>

        <aside className="flex flex-col gap-4">
          <Card title="سجل الحالات">
            <Timeline items={history} />
          </Card>
        </aside>
      </div>

      {error && <Alert type="error">{error}</Alert>}
      <Alert>سيتغيّر وضع الشكوى إلى «{STATUS_LABELS[status]}».</Alert>

      <div className="flex flex-wrap gap-2">
        <Button type="submit">حفظ التحديث</Button>
        <Button to={detailsLink} variant="secondary">
          إلغاء
        </Button>
      </div>
    </form>
  )
}