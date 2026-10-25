// 10 — Complaint details: status, data, images and location · Alia
// Updates reach the citizen on WhatsApp, so no updates log here

import { Navigate, useParams } from 'react-router-dom'
import { Download } from 'lucide-react'
import PageHeader from '../../layouts/PageHeader'
import Card from '../../components/Card'
import Stepper from '../../components/Stepper'
import Button from '../../components/Button'
import Alert from '../../components/Alert'
import InfoList from '../../components/InfoList'
import MapPlaceholder from '../../components/MapPlaceholder'
import { StatusBadge } from '../../components/Badges'
import { TYPE_LABELS } from '../../constants/complaintTypes'
import { CITIZEN_LINKS } from '../../constants/navigation'
import { STATUS_LABELS } from '../../constants/statuses'
import { DEMO_COMPLAINTS, DEMO_DETAILS } from '../../data/demoComplaints'
import { formatDate } from '../../utils/formatDate'

const DATE_ONLY = { dateStyle: 'short' }

// Normal path of a complaint; «rejected» is shown apart
const STATUS_PATH = ['received', 'review', 'assigned', 'in_progress', 'resolved', 'closed']
const PATH_LABELS = STATUS_PATH.map((status) => STATUS_LABELS[status])

export default function ComplaintDetailsPage() {
  const { id } = useParams()
  const found = DEMO_COMPLAINTS.find((complaint) => complaint.id === id)

  // Unknown number: back to the list
  if (!found) return <Navigate to={CITIZEN_LINKS.complaints} replace />

  const complaint = { ...DEMO_DETAILS, ...found }
  const current = STATUS_PATH.indexOf(complaint.status)

  const info = [
    { label: 'رقم الشكوى', value: <span dir="ltr">{complaint.id}</span> },
    { label: 'النوع', value: TYPE_LABELS[complaint.type] },
    { label: 'تاريخ التقديم', value: formatDate(complaint.createdAt, DATE_ONLY) },
    { label: 'القسم المختص', value: complaint.department },
    { label: 'الموعد المتوقع', value: formatDate(complaint.dueDate, DATE_ONLY) },
  ]

  return (
    <>
      <PageHeader
        title={complaint.title}
        subtitle={<span dir="ltr">{complaint.id}</span>}
        actions={
          <>
            <StatusBadge status={complaint.status} />
            <Button variant="secondary" onClick={() => window.print()}>
              <Download size={16} />
              الإيصال
            </Button>
          </>
        }
      />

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

          <Card title="الصور">
            <div className="grid grid-cols-3 gap-3">
              {complaint.images.map((label) => (
                <div key={label} className="flex aspect-4/3 items-center justify-center rounded-card border border-img-border bg-img-1 p-2 text-center text-label text-ink-2">
                  {label}
                </div>
              ))}
            </div>
          </Card>
        </div>

        <aside className="flex flex-col gap-4">
          <Card title="الموقع">
            <MapPlaceholder className="h-40" />
            <p className="text-label text-ink-2">{complaint.address}</p>
          </Card>
        </aside>
      </div>
    </>
  )
}