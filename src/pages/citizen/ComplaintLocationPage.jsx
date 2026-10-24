// 07 — New complaint (step 2: location) · Alia

import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import ComplaintForm from '../../layouts/ComplaintForm'
import Card from '../../components/Card'
import TextField from '../../components/TextField'
import { COMPLAINT_STEPS } from '../../constants/complaintSteps'

// The only area the municipality serves
const AREA = 'تادف'

export default function ComplaintLocationPage() {
  const { state } = useLocation()
  const navigate = useNavigate()

  // Opened without step 1 data: go back to step 1
  if (!state) return <Navigate to={COMPLAINT_STEPS[0].to} replace />

  // Demo: the backend saves the complaint and returns its id and date
  const handleSubmit = (location) => {
    const complaint = { ...state, ...location, id: `CMP-2026-${String(Date.now()).slice(-6)}`, createdAt: new Date().toISOString() }
    navigate(COMPLAINT_STEPS[2].to, { state: complaint, replace: true })
  }

  return (
    <ComplaintForm step={1} title="تحديد موقع الشكوى" subtitle="الخطوة 2 من 3" submitLabel="إرسال الشكوى" onSubmit={handleSubmit}>
      <div className="grid gap-4 lg:grid-cols-3">
        <Card title="العنوان">
          <TextField label="المنطقة" defaultValue={AREA} readOnly />
          <TextField name="street" label="الشارع" placeholder="مثال: الشارع الرئيسي" required />
          <div className="grid grid-cols-2 gap-3">
            <TextField name="building" label="رقم المبنى" dir="ltr" inputMode="numeric" />
            <TextField name="postalCode" label="الرمز البريدي" dir="ltr" inputMode="numeric" />
          </div>
          <TextField name="landmark" label="معلم قريب (اختياري)" placeholder="مثال: بجوار بوابة المدرسة" />
        </Card>

        {/* Map comes later */}
        <div className="flex min-h-80 flex-col items-center justify-center gap-2 rounded-card border border-line bg-map-ground text-map-label lg:col-span-2">
          <MapPin size={32} />
          <span className="text-table">الخريطة — قريبًا</span>
        </div>
      </div>
    </ComplaintForm>
  )
}