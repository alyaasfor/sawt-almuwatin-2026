// 07 — New complaint (step 2: location)

import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import ComplaintForm from '../../layouts/ComplaintForm'
import Card from '../../components/Card'
import TextField from '../../components/TextField'
import MapPlaceholder from '../../components/MapPlaceholder'
import { AREA, COMPLAINT_STEPS } from '../../constants/complaintSteps'

export default function ComplaintLocationPage() {
  const { state } = useLocation()
  const navigate = useNavigate()

  // Opened without step 1 data: go back to step 1
  if (!state) return <Navigate to={COMPLAINT_STEPS[0].to} replace />

  // Carry everything so far to the review step
  const handleSubmit = (location) => {
    navigate(COMPLAINT_STEPS[2].to, { state: { ...state, ...location } })
  }

  return (
    <ComplaintForm step={1} title="تحديد موقع الشكوى" subtitle="الخطوة 2 من 3" onSubmit={handleSubmit}>
      <div className="grid gap-4 lg:grid-cols-3">
        <Card title="العنوان">
          <TextField label="المنطقة" defaultValue={AREA} readOnly />
          <TextField name="street" label="الشارع" placeholder="مثال: الشارع الرئيسي" defaultValue={state.street} required />
          <div className="grid grid-cols-2 gap-3">
            <TextField name="building" label="رقم المبنى" dir="ltr" inputMode="numeric" defaultValue={state.building} />
            <TextField name="postalCode" label="الرمز البريدي" dir="ltr" inputMode="numeric" defaultValue={state.postalCode} />
          </div>
          <TextField name="landmark" label="معلم قريب (اختياري)" placeholder="مثال: بجوار بوابة المدرسة" defaultValue={state.landmark} />
        </Card>

        <MapPlaceholder className="min-h-80 lg:col-span-2" />
      </div>
    </ComplaintForm>
  )
}
