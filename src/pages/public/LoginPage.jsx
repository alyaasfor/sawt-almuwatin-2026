// 02 — Login

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AuthLayout from '../../layouts/AuthLayout'
import TextField from '../../components/TextField'
import Button from '../../components/Button'
import { Checkbox, Segmented } from '../../components/Choices'
import { ROLE_OPTIONS } from '../../constants/roles'
import { AUTH_LINKS, ROLE_LINKS } from '../../constants/navigation'

const SIDE = {
  title: 'أهلًا بعودتك',
  text: 'ادخل لتقدّم شكواك وتتابعها، أو لتعالج الشكاوى المسندة إليك.',
  question: 'ليس لديك حساب؟',
  link: AUTH_LINKS.register,
}

export default function LoginPage() {
  const [role, setRole] = useState('citizen')
  const navigate = useNavigate()

  // Demo: open the role dashboard; real login goes through authService later
  const handleSubmit = (event) => {
    event.preventDefault()
    navigate(ROLE_LINKS[role].dashboard)
  }

  return (
    <AuthLayout title="تسجيل الدخول" subtitle="اختر نوع الحساب وأدخل بياناتك" side={SIDE}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Segmented name="role" options={ROLE_OPTIONS} value={role} onChange={setRole} />
        <TextField
          name="identifier"
          label={role === 'citizen' ? 'البريد الإلكتروني أو الرقم الوطني' : 'الرقم الوظيفي أو البريد الرسمي'}
          dir="ltr"
          autoComplete="username"
          required
        />
        <TextField name="password" type="password" label="كلمة المرور" autoComplete="current-password" required />
        <div className="flex items-center justify-between">
          <Checkbox name="remember" label="تذكّرني" />
          <Button to={AUTH_LINKS.forgotPassword.to} variant="link">
            {AUTH_LINKS.forgotPassword.label}
          </Button>
        </div>
        <Button type="submit" size="lg">
          تسجيل الدخول
        </Button>
      </form>
    </AuthLayout>
  )
}