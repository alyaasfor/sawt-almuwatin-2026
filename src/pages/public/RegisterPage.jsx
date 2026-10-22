// 03 — Register · Alia

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AuthLayout from '../../layouts/AuthLayout'
import TextField from '../../components/TextField'
import Button from '../../components/Button'
import { Checkbox, Segmented } from '../../components/Choices'
import { ROLE_OPTIONS } from '../../constants/roles'
import { AUTH_LINKS } from '../../constants/navigation'

const SIDE = {
  title: 'أهلًا بعودتك',
  text: 'لديك حساب بالفعل؟ سجّل دخولك لمتابعة شكاواك.',
  link: AUTH_LINKS.login,
}

// Demo lists — loaded from the backend later
const DISTRICTS = [
  { value: '', label: 'اختر الحي' },
  { value: 'rawda', label: 'حي الروضة' },
  { value: 'nakheel', label: 'حي النخيل' },
]
const DEPARTMENTS = [
  { value: '', label: 'اختر القسم' },
  { value: 'roads', label: 'قسم الطرق والحفريات' },
  { value: 'lighting', label: 'قسم الإنارة' },
]

// Fields shared by staff roles
const EMPLOYEE_ID = { name: 'employeeId', label: 'الرقم الوظيفي', dir: 'ltr' }
const OFFICIAL_EMAIL = { name: 'email', label: 'البريد الرسمي', type: 'email', dir: 'ltr' }

const NAME_FIELDS = [
  { name: 'firstName', label: 'الاسم الأول' },
  { name: 'lastName', label: 'اسم العائلة' },
]
const PHONE_FIELD = { name: 'phone', label: 'رقم الجوال', type: 'tel', dir: 'ltr', placeholder: '05xxxxxxxx' }
const PASSWORD_FIELDS = [
  { name: 'password', label: 'كلمة المرور', type: 'password', autoComplete: 'new-password' },
  { name: 'confirmPassword', label: 'تأكيد كلمة المرور', type: 'password', autoComplete: 'new-password' },
]

// Fields that change with the account type
const ROLE_FIELDS = {
  citizen: [
    { name: 'nationalId', label: 'رقم الهوية الوطنية', dir: 'ltr', inputMode: 'numeric' },
    { name: 'email', label: 'البريد الإلكتروني', type: 'email', dir: 'ltr' },
    { name: 'district', label: 'الحي', as: 'select', options: DISTRICTS },
  ],
  officer: [EMPLOYEE_ID, { name: 'department', label: 'القسم', as: 'select', options: DEPARTMENTS }, OFFICIAL_EMAIL],
  admin: [EMPLOYEE_ID, OFFICIAL_EMAIL, { name: 'authCode', label: 'رمز التفويض', type: 'password' }],
}

export default function RegisterPage() {
  const [role, setRole] = useState('citizen')
  const [errors, setErrors] = useState({})
  const navigate = useNavigate()

  const fields = [...NAME_FIELDS, PHONE_FIELD, ...ROLE_FIELDS[role], ...PASSWORD_FIELDS]

  // Clear the password error as soon as the user edits a password field
  const handleChange = (event) => {
    if (PASSWORD_FIELDS.some((field) => field.name === event.target.name)) setErrors({})
  }

  // Demo: check passwords match, then go to login; real request goes through authService later
  const handleSubmit = (event) => {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.target))

    if (data.password !== data.confirmPassword) {
      setErrors({ confirmPassword: 'كلمتا المرور غير متطابقتين' })
      return
    }
    navigate(AUTH_LINKS.login.to)
  }

  return (
    <AuthLayout title="إنشاء حساب" subtitle="اختر نوع الحساب حسب صلاحيتك" side={SIDE}>
      <form onSubmit={handleSubmit} onChange={handleChange} className="flex flex-col gap-4">
        <Segmented name="role" options={ROLE_OPTIONS} value={role} onChange={setRole} />
        {role !== 'citizen' && <p className="text-label text-ink-2">حسابات الموظفين تُفعَّل بعد اعتماد مدير النظام.</p>}

        <div className="grid gap-3 sm:grid-cols-2">
          {fields.map((field) => (
            <TextField key={field.name} required error={errors[field.name]} {...field} />
          ))}
        </div>

        <Checkbox name="terms" label="أوافق على الشروط والأحكام وسياسة الخصوصية" required />
        <Button type="submit" size="lg">
          إنشاء الحساب
        </Button>
      </form>
    </AuthLayout>
  )
}