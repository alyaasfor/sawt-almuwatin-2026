// 04 — Forgot / reset password

import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import AuthLayout from '../../layouts/AuthLayout'
import TextField from '../../components/TextField'
import Button from '../../components/Button'
import { AUTH_LINKS } from '../../constants/navigation'

const SIDE = {
  title: 'لا تقلق',
  text: 'نرسل لك رابطًا على بريدك، وتختار كلمة مرور جديدة في خطوتين.',
  question: 'تذكّرت كلمة المرور؟',
  link: AUTH_LINKS.login,
}

// Title, hint and button for each step
const STEPS = {
  request: {
    title: 'استعادة كلمة المرور',
    subtitle: 'أدخل بريدك الإلكتروني لنرسل لك رابط إعادة التعيين',
    action: 'إرسال الرابط',
  },
  reset: {
    title: 'تعيين كلمة مرور جديدة',
    subtitle: 'اختر كلمة مرور قوية لا تقل عن 8 أحرف',
    action: 'حفظ كلمة المرور',
  },
  done: {
    title: 'تم تغيير كلمة المرور',
    subtitle: 'يمكنك الآن تسجيل الدخول بكلمة المرور الجديدة.',
  },
}

export default function ForgotPasswordPage() {
  const [params] = useSearchParams()
  // The email link opens this page with ?token=… → start at the reset step
  const [step, setStep] = useState(params.get('token') ? 'reset' : 'request')
  const [error, setError] = useState('')
  const { title, subtitle, action } = STEPS[step]

  // Demo: move to the next step; real requests go through authService later
  const handleSubmit = (event) => {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.target))

    if (step === 'request') return setStep('reset')
    if (data.password !== data.confirmPassword) return setError('كلمتا المرور غير متطابقتين')
    setStep('done')
  }

  return (
    <AuthLayout title={title} subtitle={subtitle} side={SIDE}>
      {step === 'done' ? (
        <Button to={AUTH_LINKS.login.to} size="lg">
          {AUTH_LINKS.login.label}
        </Button>
      ) : (
        <form onSubmit={handleSubmit} onChange={() => setError('')} className="flex flex-col gap-4">
          {step === 'request' ? (
            <TextField name="email" type="email" label="البريد الإلكتروني" dir="ltr" autoComplete="email" required />
          ) : (
            <>
              <TextField name="password" type="password" label="كلمة المرور الجديدة" minLength={8} autoComplete="new-password" required />
              <TextField name="confirmPassword" type="password" label="تأكيد كلمة المرور" error={error} autoComplete="new-password" required />
            </>
          )}
          <Button type="submit" size="lg">
            {action}
          </Button>
        </form>
      )}
    </AuthLayout>
  )
}