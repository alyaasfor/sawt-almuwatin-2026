// 10 — Complaint details: status, data, images and location
// Updates reach the citizen on the notifications page, so no updates log here

import { Navigate, useOutletContext, useParams } from 'react-router-dom'
import PageHeader from '../../layouts/PageHeader'
import Card from '../../components/Card'
import Stepper from '../../components/Stepper'
import Alert from '../../components/Alert'
import InfoList from '../../components/InfoList'
import ImageGrid from '../../components/ImageGrid'
import MapPlaceholder from '../../components/MapPlaceholder'
import { StatusBadge } from '../../components/Badges'
import { TYPE_LABELS } from '../../constants/complaintTypes'
import { fullAddress } from '../../constants/complaintSteps'
import { CITIZEN_LINKS } from '../../constants/navigation'
import { SOLVED_STATUSES, STATUS_LABELS } from '../../constants/statuses'
import { DEMO_COMPLAINTS, DEMO_DETAILS } from '../../data/demoComplaints'
import { DEPARTMENT_NAMES } from '../../data/demoDepartments'
import { DATE_ONLY, formatDate } from '../../utils/formatDate'

// Normal path of a complaint; «rejected» is shown apart
const STATUS_PATH = ['received', 'review', 'assigned', 'in_progress', 'resolved', 'closed']
const PATH_LABELS = STATUS_PATH.map((status) => STATUS_LABELS[status])

export default function ComplaintDetailsPage() {
  const { id } = useParams()
  const { user } = useOutletContext()
  // Only the citizen's own complaints
  const found = DEMO_COMPLAINTS.find((complaint) => complaint.id === id && complaint.citizenId === user.id)

  // Unknown number: back to the list
  if (!found) return <Navigate to={CITIZEN_LINKS.complaints} replace />

  const complaint = { ...DEMO_DETAILS, ...found }
  const current = STATUS_PATH.indexOf(complaint.status)
  // The fix photos come with the solution
  const showFix = SOLVED_STATUSES.includes(complaint.status) && complaint.fixImages.length > 0

  const info = [
    { label: 'رقم الشكوى', value: <span dir="ltr">{complaint.id}</span> },
    { label: 'النوع', value: TYPE_LABELS[complaint.type] },
    { label: 'تاريخ التقديم', value: formatDate(complaint.createdAt, DATE_ONLY) },
    // Both stay empty until the admin assigns the complaint
    { label: 'القسم المختص', value: DEPARTMENT_NAMES[complaint.departmentId] ?? '—' },
    { label: 'الموعد المتوقع', value: complaint.dueDate ? formatDate(complaint.dueDate, DATE_ONLY) : '—' },
  ]

  return (
    <>
      <PageHeader
        title={complaint.title}
        subtitle={<span dir="ltr">{complaint.id}</span>}
        actions={<StatusBadge status={complaint.status} />}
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
          <Card title="صور المشكلة">
            <ImageGrid images={complaint.images} />
          </Card>
          {showFix && (
            <Card title="صور الإصلاح">
              <ImageGrid images={complaint.fixImages} />
            </Card>
          )}
        </div>
        <aside className="flex flex-col gap-4">
          <Card title="الموقع">
            <MapPlaceholder className="h-40" />
            <p className="text-label text-ink-2">{fullAddress(complaint)}</p>
          </Card>
        </aside>
      </div>
    </>
  )
}