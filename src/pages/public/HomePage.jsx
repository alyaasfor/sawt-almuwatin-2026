// 01 — Home · Alia

import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Building2, CircleCheck, List, Timer } from 'lucide-react'
import Button from '../../components/Button'
import Card from '../../components/Card'
import StatCard from '../../components/StatCard'
import TextField from '../../components/TextField'
import { COMPLAINT_TYPES } from '../../constants/complaintTypes'
import { CITIZEN_LINKS } from '../../constants/navigation'
import { CONTAINER, PAGE } from '../../layouts/container'

const HEADING = 'text-h3 font-bold text-forest-700'
// Room for the sticky header when jumping to a section
const SECTION = 'flex scroll-mt-20 flex-col gap-3'

const STEPS = [
  { title: 'أنشئ حسابك', text: 'برقم الهوية والجوال' },
  { title: 'قدّم الشكوى', text: 'النوع والوصف والصورة' },
  { title: 'حدّد الموقع', text: 'على الخريطة أو يدويًا' },
  { title: 'تابع الحالة', text: 'إشعار عند كل تحديث' },
]

// Demo numbers — loaded from the backend later
const STATS = [
  { icon: List, value: '12,480', label: 'شكوى مستلمة هذا العام' },
  { icon: CircleCheck, value: '87%', label: 'نسبة الشكاوى المحلولة' },
  { icon: Timer, value: '4.2 يوم', label: 'متوسط زمن الحل' },
  { icon: Building2, value: '6', label: 'قسمًا مختصًا' },
]

export default function HomePage() {
  const { hash } = useLocation()

  // Header links like /#steps scroll to their section
  useEffect(() => {
    if (hash) document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
  }, [hash])

  return (
    <>
      <Hero />

      <div className={PAGE}>
        <TrackBox />

        <section id="steps" className={SECTION}>
          <h2 className={HEADING}>خطوات الاستخدام</h2>
          <ol className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {STEPS.map(({ title, text }, index) => (
              <li key={title}>
                <Card>
                  <div className="flex flex-col items-center gap-1 text-center">
                    <span className="mb-1 flex size-8 items-center justify-center rounded-full bg-forest-500 font-bold text-white">{index + 1}</span>
                    <b className="text-h4 text-forest-700">{title}</b>
                    <span className="text-label text-ink-2">{text}</span>
                  </div>
                </Card>
              </li>
            ))}
          </ol>
        </section>

        <section className={SECTION}>
          <h2 className={HEADING}>أنواع الشكاوى</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
            {COMPLAINT_TYPES.map(({ value, label, icon: Icon }) => (
              <Link
                key={value}
                to={`${CITIZEN_LINKS.newComplaint}?type=${value}`}
                className="flex flex-col items-center gap-2 rounded-card border border-line bg-white p-4 text-table font-medium text-ink hover:border-forest-500"
              >
                <span className="flex size-10.5 items-center justify-center rounded-icon bg-forest-50 text-forest-700">
                  <Icon size={20} />
                </span>
                {label}
              </Link>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {STATS.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>
      </div>
    </>
  )
}

// Full-width green banner with the two main actions
function Hero() {
  return (
    <section className="relative overflow-hidden bg-forest-700">
      <span className="pointer-events-none absolute -end-24 -top-24 size-96 rounded-full border-48 border-hero-ring" />
      <div className={`relative flex items-center gap-8 py-10 md:py-14 ${CONTAINER}`}>
        <div className="flex flex-1 flex-col items-start gap-3">
          <h1 className="text-h1 font-bold text-white md:text-display">
            بلّغ عن مشكلة في حيّك
            <br />
            وتابع حلّها خطوة بخطوة
          </h1>
          <p className="text-body-lg text-hero-text">منصة رسمية لاستقبال شكاوى الخدمات البلدية وتحويلها للجهة المختصة ومتابعتها حتى الإغلاق.</p>
          <div className="mt-2 flex flex-wrap gap-3">
            <Button to={CITIZEN_LINKS.newComplaint} variant="highlight" size="lg">
              تقديم شكوى جديدة
            </Button>
            <Button to="/#track" variant="light" size="lg">
              متابعة شكوى
            </Button>
          </div>
        </div>
        <div className="hidden aspect-video w-2/5 items-center justify-center rounded-card border border-img-border bg-img-1 text-label text-ink-2 lg:flex">
          صورة توضيحية للخدمة
        </div>
      </div>
    </section>
  )
}

// Track a complaint by its number, no login needed
function TrackBox() {
  // Demo: the tracking result page comes later
  const handleSubmit = (event) => event.preventDefault()

  return (
    <form id="track" onSubmit={handleSubmit} className="flex scroll-mt-20 flex-wrap items-center gap-3 rounded-card border border-line bg-white p-4">
      <h2 className="text-h4 font-bold text-forest-700">متابعة شكوى:</h2>
      <TextField name="complaintId" aria-label="رقم الشكوى" placeholder="CMP-2026-004817" dir="ltr" required className="min-w-60 flex-1" />
      <Button type="submit">متابعة</Button>
    </form>
  )
}