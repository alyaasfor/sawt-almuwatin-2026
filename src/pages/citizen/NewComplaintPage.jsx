// 06 — New complaint (step 1: details) · Alia

import { useSearchParams } from 'react-router-dom'
import PageHeader from '../../layouts/PageHeader'
import Card from '../../components/Card'
import Stepper from '../../components/Stepper'
import TextField from '../../components/TextField'
import ImageUpload from '../../components/ImageUpload'
import Alert from '../../components/Alert'
import Button from '../../components/Button'
import { COMPLAINT_TYPES } from '../../constants/complaintTypes'

const STEPS = ['بيانات الشكوى', 'تحديد الموقع', 'المراجعة والإرسال']
const TYPE_OPTIONS = [{ value: '', label: 'اختر نوع المشكلة' }, ...COMPLAINT_TYPES]

// Demo data — loaded from the backend later
const CITIZEN = { name: 'محمد أحمد السالم', phone: '0554321•••', email: 'm.salem@mail.com' }

export default function NewComplaintPage() {
  const [params] = useSearchParams()

  // The browser checks required fields first; moving to step 2 (location) comes with page 07
  const handleSubmit = (event) => {
    event.preventDefault()
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <PageHeader title="تقديم شكوى جديدة" subtitle="الحقول المعلّمة بـ * إلزامية" />

      <Card>
        <Stepper steps={STEPS} current={0} />
      </Card>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="flex flex-col gap-4 lg:col-span-2">
          <Card title="تفاصيل الشكوى">
            {/* The home page can open this form with ?type=roads */}
            <TextField as="select" name="type" label="نوع المشكلة" options={TYPE_OPTIONS} defaultValue={params.get('type') ?? ''} required />
            <TextField name="title" label="عنوان الشكوى" placeholder="مثال: حفرة كبيرة أمام مدرسة الفيصل" required />
            <TextField as="textarea" name="description" label="الوصف" placeholder="صف المشكلة باختصار…" required />
          </Card>

          <Card title="صور المشكلة">
            <ImageUpload />
          </Card>
        </div>

        <aside className="flex flex-col gap-4">
          <Card title="بيانات المواطن">
            <TextField label="الاسم" defaultValue={CITIZEN.name} readOnly />
            <TextField label="رقم الجوال" defaultValue={CITIZEN.phone} dir="ltr" readOnly />
            <TextField label="البريد الإلكتروني" defaultValue={CITIZEN.email} dir="ltr" readOnly />
            <p className="text-caption text-ink-2">تُعبأ تلقائيًا من حسابك، ويمكن تعديلها من الملف الشخصي.</p>
          </Card>

          <Alert title="نصيحة">صورة واضحة ووصف دقيق يساعدان على حل المشكلة بشكل أسرع.</Alert>
        </aside>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Button to="/citizen" variant="link">
          إلغاء
        </Button>
        <Button variant="secondary" className="ms-auto">
          حفظ كمسودة
        </Button>
        <Button type="submit">التالي: تحديد الموقع</Button>
      </div>
    </form>
  )
}