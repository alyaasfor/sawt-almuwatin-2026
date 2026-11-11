// 15 — Update complaint status: new status, an optional message to the citizen, and proof of the fix
// The citizen always gets a notification of the update, with the message when there is one

import { useState } from 'react'
import { Navigate, useNavigate, useOutletContext, useParams } from 'react-router-dom'
import PageHeader from '../../layouts/PageHeader'
import Card from '../../components/Card'
import Button from '../../components/Button'
import Alert from '../../components/Alert'
import TextField from '../../components/TextField'
import ImageUpload from '../../components/ImageUpload'
import Timeline from '../../components/Timeline'
import { Checkbox, RadioCard } from '../../components/Choices'
import { StatusBadge } from '../../components/Badges'
import { OFFICER_LINKS } from '../../constants/navigation'
import { STATUS_LABELS, isDone } from '../../constants/statuses'
import { DEMO_COMPLAINTS, DEMO_DETAILS } from '../../data/demoComplaints'
import { formatDate } from '../../utils/formatDate'

// Statuses the officer may move to; «closed» is for the admin
const NEXT = { assigned: ['in_progress'], in_progress: ['resolved'] }
const CHOICES = ['in_progress', 'resolved', 'closed']
const STATUS_ORDER = Object.keys(STATUS_LABELS)

export default function UpdateStatusPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useOutletContext()
  const found = DEMO_COMPLAINTS.find((complaint) => complaint.id === id)
  const [status, setStatus] = useState(NEXT[found?.status]?.[0])
  const [afterImages, setAfterImages] = useState([])
  const [error, setError] = useState('')

  const detailsLink = `${OFFICER_LINKS.complaints}/${id}`

  // Only the officer's open complaints can be updated
  if (!found || found.officerId !== user.id || isDone(found)) {
    return <Navigate to={found ? detailsLink : OFFICER_LINKS.complaints} replace />
  }

  const complaint = { ...DEMO_DETAILS, ...found }
  const resolving = status === 'resolved'

  // History up to the current status only
  const current = STATUS_ORDER.indexOf(complaint.status)
  const history = complaint.history
    .filter((item) => STATUS_ORDER.indexOf(item.status) <= current)
    .map((item) => ({ title: STATUS_LABELS[item.status], actor: item.actor.name, time: formatDate(item.time), note: item.note }))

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
          <Card title="رسالة للمواطن">
            <TextField
              as="textarea"
              name="message"
              label="اختيارية — تصل للمواطن مع إشعار التحديث، ويقرؤها في تفاصيل الشكوى"
              placeholder="مثال: تم تحويل المشكلة إلى فريق الصيانة وسيتم العمل عليها قريبًا."
            />
            <p className="text-caption text-ink-2">للملاحظات الداخلية بين الموظفين استخدم «الملاحظات» في صفحة الشكوى.</p>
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
            <p className="text-table text-ink-2">يصل للمواطن إشعار بالحالة الجديدة تلقائيًا، ومعه رسالتك إن كتبتها.</p>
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