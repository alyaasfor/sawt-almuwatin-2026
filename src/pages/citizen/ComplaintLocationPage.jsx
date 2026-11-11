// 07 — New complaint (step 2: location): the device's GPS, or a written description

import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { LocateFixed } from 'lucide-react'
import ComplaintForm from '../../layouts/ComplaintForm'
import Card from '../../components/Card'
import Button from '../../components/Button'
import TextField, { Message } from '../../components/TextField'
import { RadioCard } from '../../components/Choices'
import { AREA, COMPLAINT_STEPS } from '../../constants/complaintSteps'

const METHODS = [
  { value: 'gps', title: 'أنا في مكان المشكلة', text: 'نأخذ موقعك الحالي من جهازك' },
  { value: 'description', title: 'لست في مكان المشكلة', text: 'اكتب وصفًا يدل على المكان' },
]

const GPS_ERROR = 'تعذّر تحديد موقعك. اسمح للمتصفح بالوصول إلى الموقع، أو اختر «لست في مكان المشكلة».'

export default function ComplaintLocationPage() {
  const { state } = useLocation()
  const navigate = useNavigate()
  const [method, setMethod] = useState(state?.method ?? 'gps')
  const [coords, setCoords] = useState(state?.coords ?? null)
  const [locating, setLocating] = useState(false)
  const [gpsError, setGpsError] = useState('')

  // Opened without step 1 data: go back to step 1
  if (!state) return <Navigate to={COMPLAINT_STEPS[0].to} replace />

  const locate = () => {
    if (!navigator.geolocation) return setGpsError(GPS_ERROR)
    setLocating(true)
    setGpsError('')
    navigator.geolocation.getCurrentPosition(
      ({ coords: { latitude, longitude } }) => {
        setCoords({ lat: latitude, lng: longitude })
        setLocating(false)
      },
      () => {
        setGpsError(GPS_ERROR)
        setLocating(false)
      },
      { enableHighAccuracy: true, timeout: 10000 },
    )
  }

  // Carry everything so far to the review step; only the chosen way is kept
  const handleSubmit = ({ placeDescription }) => {
    if (method === 'gps' && !coords) return setGpsError('حدّد موقعك أولًا، أو اختر «لست في مكان المشكلة».')
    const location = method === 'gps' ? { method, coords, placeDescription: '' } : { method, coords: null, placeDescription }
    navigate(COMPLAINT_STEPS[2].to, { state: { ...state, ...location } })
  }

  return (
    <ComplaintForm step={1} title="تحديد موقع الشكوى" subtitle="الخطوة 2 من 3" onSubmit={handleSubmit}>
      <Card title="أين المشكلة؟">
        <TextField label="المنطقة" defaultValue={AREA} readOnly />
        <div className="grid gap-3 sm:grid-cols-2">
          {METHODS.map(({ value, title, text }) => (
            <RadioCard key={value} name="method" value={value} checked={method === value} onChange={() => setMethod(value)}>
              <span className="flex flex-col">
                <b className="font-medium">{title}</b>
                <span className="text-label text-ink-2">{text}</span>
              </span>
            </RadioCard>
          ))}
        </div>
        {method === 'gps' ? (
          <div className="flex flex-col items-start gap-2">
            <Button variant="secondary" onClick={locate} disabled={locating}>
              <LocateFixed size={18} />
              {locating ? 'جارٍ تحديد موقعك…' : coords ? 'إعادة تحديد الموقع' : 'استخدام موقعي الحالي'}
            </Button>
            {coords && <Message id="gps-done" state="success" text="تم تحديد موقعك" />}
            {gpsError && <Message id="gps-error" state="error" text={gpsError} />}
          </div>
        ) : (
          <TextField
            name="placeDescription"
            as="textarea"
            label="وصف المكان"
            placeholder="مثال: حي الجامع، الشارع الخلفي لمدرسة البنات"
            defaultValue={state.placeDescription}
            minLength={10}
            required
          />
        )}
      </Card>
    </ComplaintForm>
  )
}