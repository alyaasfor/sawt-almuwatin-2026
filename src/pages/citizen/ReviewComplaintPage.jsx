// New complaint (step 3: review): everything the citizen entered, checked before sending

import { useEffect, useState } from 'react'
import { Navigate, useLocation, useNavigate, useOutletContext } from 'react-router-dom'
import ComplaintForm from '../../layouts/ComplaintForm'
import Card from '../../components/Card'
import Button from '../../components/Button'
import InfoList from '../../components/InfoList'
import { TYPE_LABELS } from '../../constants/complaintTypes'
import { AREA, COMPLAINT_SENT, COMPLAINT_STEPS } from '../../constants/complaintSteps'

const NO_IMAGES = []

export default function ReviewComplaintPage() {
  const { state } = useLocation()
  const { user } = useOutletContext()
  const navigate = useNavigate()
  const images = state?.images ?? NO_IMAGES
  const [previews, setPreviews] = useState([])

  // Previews of the chosen photos, freed when leaving the page
  useEffect(() => {
    const urls = images.map((file) => URL.createObjectURL(file))
    setPreviews(urls)
    return () => urls.forEach((url) => URL.revokeObjectURL(url))
  }, [images])

  // Opened without the location step: start again
  if (!state?.street) return <Navigate to={COMPLAINT_STEPS[0].to} replace />

  const details = [
    { label: 'النوع', value: TYPE_LABELS[state.type] },
    { label: 'العنوان', value: state.title },
    { label: 'الوصف', value: state.description },
  ]
  const location = [
    { label: 'المنطقة', value: AREA },
    { label: 'الشارع', value: state.street },
    { label: 'رقم المبنى', value: state.building || '—' },
    { label: 'الرمز البريدي', value: state.postalCode || '—' },
    { label: 'معلم قريب', value: state.landmark || '—' },
  ]
  const citizen = [
    { label: 'الاسم', value: user.name },
    { label: 'رقم الجوال', value: <span dir="ltr">{user.phone}</span> },
    { label: 'البريد الإلكتروني', value: <span dir="ltr">{user.email}</span> },
  ]

  // Demo: the backend saves the complaint and returns its id and date
  const send = () => {
    const complaint = { ...state, id: `CMP-${String(Date.now()).slice(-6)}`, status: 'received', createdAt: new Date().toISOString() }
    navigate(COMPLAINT_SENT, { state: complaint, replace: true })
  }

  return (
    <ComplaintForm step={2} title="مراجعة الشكوى" subtitle="الخطوة 3 من 3 — تأكد من بياناتك قبل الإرسال" submitLabel="إرسال الشكوى" onSubmit={send}>
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="flex min-w-0 flex-col gap-4 lg:col-span-2">
          <Card title="بيانات الشكوى" action={<EditLink step={0} state={state} />}>
            <InfoList items={details} />
          </Card>

          <Card title="الصور" action={<EditLink step={0} state={state} />}>
            {previews.length > 0 ? (
              <div className="flex flex-wrap gap-3">
                {previews.map((url, index) => (
                  <img key={url} src={url} alt={images[index]?.name} className="size-28 rounded-card border border-img-border object-cover" />
                ))}
              </div>
            ) : (
              <p className="text-table text-ink-2">لم تُرفق صور.</p>
            )}
          </Card>
        </div>

        <aside className="flex flex-col gap-4">
          <Card title="الموقع" action={<EditLink step={1} state={state} />}>
            <InfoList items={location} />
          </Card>

          <Card title="بيانات المواطن">
            <InfoList items={citizen} />
          </Card>
        </aside>
      </div>
    </ComplaintForm>
  )
}

// Back to an earlier step with everything entered so far
function EditLink({ step, state }) {
  return (
    <Button to={COMPLAINT_STEPS[step].to} state={state} variant="link">
      تعديل
    </Button>
  )
}
