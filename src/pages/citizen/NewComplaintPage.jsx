// 06 — New complaint (step 1: details)

import { useState } from 'react'
import { useLocation, useNavigate, useOutletContext, useSearchParams } from 'react-router-dom'
import ComplaintForm from '../../layouts/ComplaintForm'
import Card from '../../components/Card'
import TextField from '../../components/TextField'
import ImageUpload from '../../components/ImageUpload'
import Alert from '../../components/Alert'
import { COMPLAINT_TYPES } from '../../constants/complaintTypes'
import { COMPLAINT_STEPS } from '../../constants/complaintSteps'

const TYPE_OPTIONS = [{ value: '', label: 'اختر نوع المشكلة' }, ...COMPLAINT_TYPES]

export default function NewComplaintPage() {
  const { user } = useOutletContext()
  const [params] = useSearchParams()
  // Filled when the citizen comes back from a later step
  const { state } = useLocation()
  const [images, setImages] = useState(state?.images ?? [])
  const navigate = useNavigate()

  // Carry this step's data on, keeping what the later steps already have
  const handleSubmit = (details) => {
    navigate(COMPLAINT_STEPS[1].to, { state: { ...state, ...details, images } })
  }

  return (
    <ComplaintForm step={0} title="تقديم شكوى جديدة" subtitle="الحقول المعلّمة بـ * إلزامية" onSubmit={handleSubmit}>
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="flex flex-col gap-4 lg:col-span-2">
          <Card title="تفاصيل الشكوى">
            {/* The home page can open this form with ?type=roads */}
            <TextField as="select" name="type" label="نوع المشكلة" options={TYPE_OPTIONS} defaultValue={state?.type ?? params.get('type') ?? ''} required />
            <TextField name="title" label="عنوان الشكوى" placeholder="مثال: حفرة كبيرة أمام مدرسة الفيصل" defaultValue={state?.title} required />
            <TextField as="textarea" name="description" label="الوصف" placeholder="صف المشكلة باختصار…" defaultValue={state?.description} required />
          </Card>

          <Card title="صور المشكلة">
            <ImageUpload initial={images} onChange={setImages} />
          </Card>
        </div>

        <aside className="flex flex-col gap-4">
          <Card title="بيانات المواطن">
            <TextField label="الاسم" defaultValue={user.name} readOnly />
            <TextField label="رقم الجوال" defaultValue={user.phone} dir="ltr" readOnly />
            <TextField label="البريد الإلكتروني" defaultValue={user.email} dir="ltr" readOnly />
            <p className="text-caption text-ink-2">تُعبأ تلقائيًا من حسابك، ويمكن تعديلها من الملف الشخصي.</p>
          </Card>

          <Alert title="نصيحة">صورة واضحة ووصف دقيق يساعدان على حل المشكلة بشكل أسرع.</Alert>
        </aside>
      </div>
    </ComplaintForm>
  )
}