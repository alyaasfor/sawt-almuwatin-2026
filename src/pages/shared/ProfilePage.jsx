// Profile for all roles: account summary, personal data and password

import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { Bell } from 'lucide-react'
import PageHeader from '../../layouts/PageHeader'
import Card from '../../components/Card'
import Avatar from '../../components/Avatar'
import Button from '../../components/Button'
import InfoList from '../../components/InfoList'
import TextField, { Message } from '../../components/TextField'
import { IMAGE_TYPE_ERROR, IMAGE_TYPES } from '../../components/ImageUpload'
import { ROLE_LINKS } from '../../constants/navigation'
import { NEW_PASSWORD_FIELDS, PASSWORD_MISMATCH } from '../../constants/passwordFields'
import { DEPARTMENT_NAMES } from '../../data/demoDepartments'
import { DATE_ONLY, formatDate } from '../../utils/formatDate'

const PERSONAL_FIELDS = [
  { name: 'firstName', label: 'الاسم الأول' },
  { name: 'lastName', label: 'اسم العائلة' },
  { name: 'phone', label: 'رقم الجوال', type: 'tel', dir: 'ltr' },
  { name: 'email', label: 'البريد الإلكتروني', type: 'email', dir: 'ltr' },
]
const PASSWORD_FIELDS = [
  { name: 'currentPassword', label: 'كلمة المرور الحالية', type: 'password', autoComplete: 'current-password' },
  ...NEW_PASSWORD_FIELDS,
]

// Account number per role
const ACCOUNT_ID = {
  citizen: { label: 'الرقم الوطني', field: 'nationalId' },
  officer: { label: 'الرقم الوظيفي', field: 'id' },
  admin: { label: 'الرقم الوظيفي', field: 'id' },
}

export default function ProfilePage() {
  const { user, setPhoto } = useOutletContext()
  const [passwordError, setPasswordError] = useState('')
  const [photoError, setPhotoError] = useState('')

  const accountId = ACCOUNT_ID[user.role]
  const isStaff = user.role !== 'citizen'
  const isOfficer = user.role === 'officer'
  // Work data is shown only: the admin changes it from the staff pages
  const account = [
    { label: accountId.label, value: <span dir="ltr">{user[accountId.field]}</span> },
    isStaff && { label: 'المسمّى الوظيفي', value: user.jobTitle },
    isOfficer && { label: 'القسم', value: DEPARTMENT_NAMES[user.departmentId] },
    isOfficer && { label: 'تاريخ التعيين', value: formatDate(user.hireDate, DATE_ONLY) },
    { label: 'تاريخ التسجيل', value: formatDate(user.joinedAt, DATE_ONLY) },
  ].filter(Boolean)

  // Shown at once; uploaded to the backend later
  const changePhoto = (event) => {
    const file = event.target.files[0]
    if (!file) return
    if (!IMAGE_TYPES.includes(file.type)) return setPhotoError(IMAGE_TYPE_ERROR)
    setPhotoError('')
    setPhoto(URL.createObjectURL(file))
  }

  // Demo: the backend saves the data later
  const saveProfile = (event) => event.preventDefault()

  const changePassword = (event) => {
    event.preventDefault()
    const { password, confirmPassword } = Object.fromEntries(new FormData(event.target))
    setPasswordError(password === confirmPassword ? '' : PASSWORD_MISMATCH)
  }

  return (
    <>
      <PageHeader title="الملف الشخصي" subtitle="بيانات حسابك وكلمة المرور" />
      <div className="grid items-start gap-4 lg:grid-cols-3">
        <aside className="flex flex-col gap-4">
          <Card>
            <div className="flex items-center gap-3">
              <Avatar name={user.name} src={user.photo} size="lg" />
              <div className="flex flex-col items-start">
                <b className="text-h4 text-forest-700">{user.name}</b>
                <span className="text-label text-ink-2">{user.subtitle}</span>
                <label className="cursor-pointer rounded-check text-label font-medium text-forest-500 underline hover:text-forest-700 has-focus-visible:shadow-focus">
                  تغيير الصورة
                  <input type="file" accept={IMAGE_TYPES.join(',')} onChange={changePhoto} className="sr-only" />
                </label>
              </div>
            </div>
            {photoError && <Message id="photo-error" state="error" text={photoError} />}
            <InfoList items={account} />
            {isStaff && <p className="text-label text-ink-2">بياناتك الوظيفية يعدّلها مدير النظام فقط.</p>}
          </Card>
          <Button to={ROLE_LINKS[user.role].notifications} variant="secondary">
            <Bell size={16} />
            تفضيلات الإشعارات
          </Button>
        </aside>
        <div className="flex flex-col gap-4 lg:col-span-2">
          <Card title="البيانات الشخصية">
            <form onSubmit={saveProfile} className="flex flex-col gap-4">
              <div className="grid gap-3 sm:grid-cols-2">
                {PERSONAL_FIELDS.map((field) => (
                  <TextField key={field.name} defaultValue={user[field.name]} required {...field} />
                ))}
              </div>
              <Button type="submit" className="self-start">
                حفظ التغييرات
              </Button>
            </form>
          </Card>
          <Card title="تغيير كلمة المرور">
            <form onSubmit={changePassword} className="flex flex-col gap-4">
              <div className="grid gap-3 sm:grid-cols-2">
                {PASSWORD_FIELDS.map((field) => (
                  <TextField key={field.name} required error={field.name === 'confirmPassword' ? passwordError : undefined} {...field} />
                ))}
              </div>
              <Button type="submit" variant="secondary" className="self-start">
                تحديث كلمة المرور
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </>
  )
}