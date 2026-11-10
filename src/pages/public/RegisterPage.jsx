// 03 — Register: citizens only; staff and admin accounts are created by the admin

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AuthLayout from '../../layouts/AuthLayout'
import TextField from '../../components/TextField'
import Button from '../../components/Button'
import { Checkbox } from '../../components/Choices'
import { AUTH_LINKS } from '../../constants/navigation'
import { PERSON_FIELDS } from '../../constants/accountFields'

const SIDE = {
  title: 'انضم إلى صوت المواطن',
  text: 'أنشئ حسابك في دقيقة، وبلّغ عن أي مشكلة في حيّك وتابعها حتى تُحل.',
  question: 'لديك حساب بالفعل؟',
  link: AUTH_LINKS.login,
}

const PASSWORD_FIELDS = [
  { name: 'password', label: 'كلمة المرور', type: 'password', autoComplete: 'new-password', minLength: 8, placeholder: '8 أحرف على الأقل' },
  { name: 'confirmPassword', label: 'تأكيد كلمة المرور', type: 'password', autoComplete: 'new-password' },
]

const FIELDS = [...PERSON_FIELDS, ...PASSWORD_FIELDS]

export default function RegisterPage() {
  const [errors, setErrors] = useState({})
  const navigate = useNavigate()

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
    <AuthLayout title="إنشاء حساب" subtitle="أنشئ حسابك لتقديم الشكاوى ومتابعتها" side={SIDE}>
      <form onSubmit={handleSubmit} onChange={handleChange} className="flex flex-col gap-4">
        <div className="grid gap-3 sm:grid-cols-2">
          {FIELDS.map((field) => (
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