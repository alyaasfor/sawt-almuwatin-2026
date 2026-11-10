// 02 — Login: one form for every account; the account itself decides which dashboard opens

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AuthLayout from '../../layouts/AuthLayout'
import TextField from '../../components/TextField'
import Button from '../../components/Button'
import { Checkbox } from '../../components/Choices'
import { AUTH_LINKS, ROLE_LINKS } from '../../constants/navigation'
import { DEMO_USERS } from '../../data/demoUser'

const SIDE = {
  title: 'أهلًا بعودتك',
  text: 'ادخل لتقدّم شكواك وتتابعها، أو لتعالج الشكاوى المسندة إليك.',
  question: 'مواطن جديد؟',
  link: AUTH_LINKS.register,
}

export default function LoginPage() {
  const [error, setError] = useState('')
  const navigate = useNavigate()

  // Demo: find the account by email or account number; real login goes through authService later
  const handleSubmit = (event) => {
    event.preventDefault()
    const identifier = new FormData(event.currentTarget).get('identifier').trim().toLowerCase()
    const account = DEMO_USERS.find(({ id, email }) => [id, email].some((value) => value.toLowerCase() === identifier))

    if (!account) return setError('البيانات غير صحيحة، تأكّد منها وحاول مرة أخرى')
    if (account.status === 'suspended') return setError('هذا الحساب موقوف، تواصل مع البلدية')
    navigate(ROLE_LINKS[account.role].dashboard)
  }

  return (
    <AuthLayout title="تسجيل الدخول" subtitle="أدخل بيانات حسابك للمتابعة" side={SIDE}>
      <form onSubmit={handleSubmit} onChange={() => setError('')} className="flex flex-col gap-4">
        <TextField name="identifier" label="البريد الإلكتروني أو الرقم الوظيفي" dir="ltr" autoComplete="username" error={error} required />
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