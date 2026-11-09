// 01 — Home

import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { BellRing, ChevronDown, Clock, Mail, MapPin, MessageSquareText, Phone, Search, Siren, UserRoundPlus } from 'lucide-react'
import Button from '../../components/Button'
import { StatusBadge } from '../../components/Badges'
import Wave from '../../components/Wave'
import { PATTERN, RING } from '../../components/styles'
import { COMPLAINT_TYPES } from '../../constants/complaintTypes'
import { CITIZEN_LINKS } from '../../constants/navigation'
import { CONTAINER } from '../../layouts/container'
import { DEMO_COMPLAINTS } from '../../data/demoComplaints'
import { DATE_ONLY, formatDate } from '../../utils/formatDate'
import heroImage from '../../assets/images/herosection.png'

// ——— Shared styles ———

// Room for the sticky header when jumping to a section
const SECTION = 'scroll-mt-20 py-16 md:py-20'
// Round shape with its content centered — sizes and colors are added where used
const CIRCLE = 'flex shrink-0 items-center justify-center rounded-full'
const ICON = `${CIRCLE} bg-forest-50 text-forest-700`
// Short gold line under titles
const RULE = 'h-0.5 rounded-full bg-wheat-400'
// White box edge that turns green on hover or keyboard focus
const LINK = 'ring-1 ring-line outline-none hover:ring-forest-500 focus-visible:shadow-focus'

// ——— Content, in page order ———

// Each step has its own color, as in the design
const STEPS = [
  { icon: UserRoundPlus, title: 'أنشئ حسابك', text: 'برقم الهوية والجوال', colors: 'bg-forest-700 text-white' },
  { icon: MessageSquareText, title: 'قدّم الشكوى', text: 'النوع والوصف والصورة', colors: 'bg-forest-500 text-white' },
  { icon: MapPin, title: 'حدّد الموقع', text: 'على الخريطة أو يدويًا', colors: 'bg-wheat-400 text-white' },
  { icon: BellRing, title: 'تابع الحالة', text: 'إشعار عند كل تحديث', colors: 'bg-forest-50 text-forest-700' },
]

// Demo numbers — loaded from the backend later; «main» is drawn in gold
const STATS = [
  { value: '12,480', label: 'شكوى مستلمة هذا العام' },
  { value: '87%', label: 'نسبة الشكاوى المحلولة', main: true },
  { value: '4.2 يوم', label: 'متوسط زمن الحل' },
  { value: '6', label: 'أقسام مختصة' },
]

// Short answers to what citizens ask most
const FAQ = [
  { question: 'هل أحتاج حسابًا لتقديم شكوى؟', answer: 'نعم، تنشئ حسابك برقم الهوية والجوال حتى نرسل لك كل تحديث على شكواك.' },
  { question: 'كيف أتابع شكواي؟', answer: 'اكتب رقم الشكوى في مربع المتابعة أعلى الصفحة، أو افتح «شكاواي» من حسابك.' },
  { question: 'كم تستغرق معالجة الشكوى؟', answer: 'تختلف حسب نوع المشكلة والقسم المختص، وتصلك رسالة عند كل تغيير في حالتها.' },
  { question: 'هل يمكنني إرفاق صور؟', answer: 'نعم، صور بصيغة JPG أو PNG، وحجم الصورة الواحدة حتى 5 ميغابايت.' },
  { question: 'ماذا لو رُفضت شكواي؟', answer: 'يظهر سبب الرفض في تفاصيل الشكوى، ويمكنك تقديم شكوى جديدة بمعلومات أوضح.' },
  { question: 'من يرى بياناتي؟', answer: 'الموظف المختص بشكواك ومدير النظام فقط.' },
]

// Demo contact details — replaced with the municipality's real ones
const CONTACT = [
  { icon: Phone, label: 'الرقم الموحّد', value: '940', href: 'tel:940' },
  { icon: Mail, label: 'البريد', value: 'info@tadef.example', href: 'mailto:info@tadef.example', ltr: true },
  { icon: MapPin, label: 'العنوان', value: 'الشارع الرئيسي، تادف' },
  { icon: Clock, label: 'الأحد – الخميس', value: '8 صباحًا – 2 ظهرًا' },
]

// National emergency numbers, shown under the contact cards
const EMERGENCY = [
  { label: 'الدفاع المدني', number: '113' },
  { label: 'الإسعاف', number: '110' },
  { label: 'الشرطة', number: '112' },
]

// ——— Page ———

export default function HomePage() {
  const { hash, key } = useLocation()

  // Header links like /#steps scroll to their section, even when clicked again
  useEffect(() => {
    if (hash) document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
  }, [hash, key])

  return (
    <>
      <Hero />
      <Wave className="fill-forest-700" />
      <TrackBox />
      <Steps />
      <Types />
      <Stats />
      <Faq />
      <Contact />
    </>
  )
}

// Title, short line and gold rule; «dark» on green bands
function SectionHeading({ title, text, dark }) {
  return (
    <div className="mb-10 flex flex-col items-center text-center">
      <h2 className={`text-h1 font-bold md:text-section ${dark ? 'text-white' : 'text-forest-700'}`}>{title}</h2>
      {text && <p className={`mt-1 text-body-lg ${dark ? 'text-hero-text' : 'text-ink-2'}`}>{text}</p>}
      <span className={`mt-3.5 w-11 ${RULE}`} />
    </div>
  )
}

// ——— Sections, in page order ———

// Full-width green banner with the two main actions
function Hero() {
  return (
    <section className="relative overflow-hidden bg-forest-700">
      <span className={PATTERN} />
      <span className={`${RING} -end-24 -top-24 size-96 border-48`} />
      <div className={`relative flex items-center gap-8 pt-10 pb-6 md:pt-16 ${CONTAINER}`}>
        <div className="flex flex-1 flex-col items-start">
          <h1 className="text-h1 font-bold text-white md:text-display lg:text-hero">
            بلّغ عن مشكلة في حيّك
            <br />
            وتابع حلّها خطوة بخطوة
          </h1>
          <span className={`mt-5 mb-4 w-14 ${RULE}`} />
          <p className="max-w-xl text-body-lg text-hero-text">منصة بلدية تادف لاستقبال الشكاوى وتحويلها للقسم المختص ومتابعتها حتى الإغلاق.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button to={CITIZEN_LINKS.newComplaint} variant="highlight" size="xl">
              تقديم شكوى جديدة
            </Button>
            <Button to="/#track" variant="light" size="xl">
              متابعة شكوى
            </Button>
          </div>
        </div>
        <img src={heroImage} alt="" width={1440} height={810} className="hidden w-2/5 lg:block" />
      </div>
    </section>
  )
}

// Track a complaint by its number, no login needed; floats over the wave
// Shows a short summary only — full details stay behind login
function TrackBox() {
  const [searched, setSearched] = useState(null)
  // Demo: searches the demo list — asks the backend later
  const complaint = searched && DEMO_COMPLAINTS.find((item) => item.id === searched)

  const handleSubmit = (event) => {
    event.preventDefault()
    const id = new FormData(event.currentTarget).get('complaintId')
    setSearched(id.trim().toUpperCase())
  }

  return (
    <div className={`relative -mt-10 md:-mt-14 ${CONTAINER}`}>
      <form
        id="track"
        onSubmit={handleSubmit}
        className="mx-auto flex max-w-2xl scroll-mt-28 items-center gap-2 rounded-full bg-white p-2 shadow-float ring-1 ring-line focus-within:ring-2 focus-within:ring-forest-500"
      >
        <Search size={22} className="ms-3 shrink-0 text-forest-500" />
        <input
          name="complaintId"
          aria-label="رقم الشكوى"
          placeholder="تابع شكواك برقمها، مثل CMP-004817"
          required
          className="min-w-0 flex-1 bg-transparent text-body-lg outline-none placeholder:text-placeholder"
        />
        <Button type="submit" size="xl">
          متابعة
        </Button>
      </form>
      <div aria-live="polite" className="mx-auto max-w-2xl">
        {searched && (
          <div className="mt-3 rounded-tile bg-white p-4 ring-1 ring-line">
            {complaint ? (
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <div className="min-w-0 flex-1">
                  <b className="block text-h4 text-forest-700">{complaint.title}</b>
                  <span className="text-label text-ink-2">
                    {complaint.id} · {formatDate(complaint.createdAt, DATE_ONLY)}
                  </span>
                </div>
                <StatusBadge status={complaint.status} />
                <Button to={`${CITIZEN_LINKS.complaints}/${complaint.id}`} variant="link">
                  عرض التفاصيل
                </Button>
              </div>
            ) : (
              <p className="text-body text-umber-500">لم نجد شكوى بهذا الرقم، تأكّد منه وحاول مرة أخرى.</p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

// Four numbered steps joined by a dotted gold curve on wide screens
function Steps() {
  return (
    <section id="steps" className={`${SECTION} ${CONTAINER}`}>
      <SectionHeading title="من البلاغ إلى الحل" text="أربع خطوات بسيطة، ونخبرك بكل جديد" />
      <div className="relative">
        <svg viewBox="0 0 1072 124" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-x-0 top-0 hidden h-31 w-full lg:block">
          <path
            d="M934 62C840 0 700 0 670 62S440 124 402 62S170 0 134 62"
            fill="none"
            strokeWidth="2"
            strokeDasharray="1 9"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            className="stroke-wheat-400"
          />
        </svg>
        <ol className="relative grid grid-cols-2 gap-y-10 lg:grid-cols-4">
          {STEPS.map(({ icon: Icon, title, text, colors }, index) => (
            <li key={title} className="flex flex-col items-center text-center">
              <span className={`relative size-31 bg-white ring-1 ring-line ${CIRCLE}`}>
                <span className={`size-25 ${CIRCLE} ${colors}`}>
                  <Icon size={38} />
                </span>
                <b className={`absolute start-1 top-1 size-8 bg-white text-table text-forest-700 ring-1 ring-line ${CIRCLE}`}>{index + 1}</b>
              </span>
              <b className="mt-4 text-h3 text-forest-700">{title}</b>
              <span className="text-body text-ink-2">{text}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

// Each type opens the complaint form with that type chosen
function Types() {
  return (
    <section>
      <Wave direction="up" className="fill-wheat-50" />
      <div className="bg-wheat-50">
        <div className={`pt-4 pb-12 ${CONTAINER}`}>
          <SectionHeading title="عن ماذا تريد أن تبلّغ؟" text="اختر نوع المشكلة لتبدأ الشكوى مباشرة" />
          <div className="grid grid-cols-2 gap-3 md:gap-3.5 lg:grid-cols-4">
            {COMPLAINT_TYPES.map(({ value, label, icon: Icon }) => (
              <Link
                key={value}
                to={`${CITIZEN_LINKS.newComplaint}?type=${value}`}
                className={`flex items-center justify-center gap-2 rounded-full bg-white p-1.5 pe-4 text-table font-bold text-ink md:gap-3 md:p-2 md:pe-6 md:text-h4 ${LINK}`}
              >
                <span className={`${ICON} size-9 md:size-11.5`}>
                  <Icon size={22} />
                </span>
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
      <Wave className="fill-wheat-50" />
    </section>
  )
}

// Green panel with four round numbers; the main one is gold
function Stats() {
  return (
    <section className={`pt-6 ${CONTAINER}`}>
      <div className="relative overflow-hidden rounded-panel rounded-bl-curve bg-forest-700 px-6 py-11 md:px-12">
        <span className={PATTERN} />
        <span className={`${RING} -start-28 -top-38 size-70 border-40`} />
        <div className="relative">
          <SectionHeading title="البلدية بالأرقام هذا العام" dark />
          <div className="grid grid-cols-2 gap-y-8 lg:grid-cols-4">
            {STATS.map(({ value, label, main }) => (
              <div key={label} className="flex flex-col items-center text-center">
                <b className={`size-32 text-ring ${CIRCLE} ${main ? 'border-3 border-wheat-400 text-wheat-400' : 'border border-white/25 text-white'}`}>{value}</b>
                <span className="mt-3 text-body text-hero-text">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// Each question opens its answer on click; on a wheat band like the complaint types
function Faq() {
  return (
    <section id="faq" className="mt-12 scroll-mt-20 md:mt-16">
      <Wave direction="up" className="fill-wheat-50" />
      <div className="bg-wheat-50">
        <div className={`pt-4 pb-12 ${CONTAINER}`}>
          <SectionHeading title="الأسئلة الشائعة" text="إجابات سريعة قبل أن تبدأ" />
          <div className="mx-auto flex max-w-3xl flex-col gap-3">
            {FAQ.map(({ question, answer }) => (
              <details key={question} className="group rounded-tile bg-white ring-1 ring-line open:ring-forest-500">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-tile p-4 text-h4 font-bold text-forest-700 outline-none focus-visible:shadow-focus [&::-webkit-details-marker]:hidden">
                  {question}
                  <ChevronDown size={20} className="shrink-0 text-wheat-600 transition-transform group-open:rotate-180 motion-reduce:transition-none" />
                </summary>
                <p className="px-4 pb-4 text-body text-ink-2">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
      <Wave className="fill-wheat-50" />
    </section>
  )
}

// Municipality contact details and emergency numbers
function Contact() {
  return (
    <section id="contact" className={`${SECTION} ${CONTAINER}`}>
      <SectionHeading title="تواصل معنا" text="فريق البلدية جاهز لأسئلتك واقتراحاتك" />
      <ul className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
        {CONTACT.map(({ icon: Icon, label, value, href, ltr }) => {
          const Item = href ? 'a' : 'div'
          return (
            <li key={label}>
              <Item href={href} className={`flex h-full flex-col items-center rounded-tile bg-white px-4 pt-6 pb-5 text-center ${href ? LINK : 'ring-1 ring-line'}`}>
                <span className={`${ICON} size-14`}>
                  <Icon size={24} />
                </span>
                <span className="mt-2.5 text-table text-ink-2">{label}</span>
                <b className="text-h4 break-all text-forest-700 md:text-h3" dir={ltr ? 'ltr' : undefined}>
                  {value}
                </b>
              </Item>
            </li>
          )
        })}
      </ul>
      <div className="mx-auto mt-5 flex max-w-205 flex-wrap items-center gap-3 rounded-tile bg-umber-50 p-2.5 ring-1 ring-umber-100 md:rounded-full md:ps-2.5 md:pe-5">
        <span className={`size-10.5 bg-umber-500 text-white ${CIRCLE}`}>
          <Siren size={20} />
        </span>
        <p className="flex-1 text-body text-ink-2">
          <b className="text-h4 text-umber-500">حالة طارئة؟</b> لا تنتظر الشكوى، اتصل فورًا:
        </p>
        <div className="flex flex-wrap gap-2">
          {EMERGENCY.map(({ label, number }) => (
            <a
              key={number}
              href={`tel:${number}`}
              className="flex items-center gap-1.5 rounded-full bg-white px-4 py-2 ring-1 ring-umber-100 outline-none hover:ring-umber-500 focus-visible:shadow-focus-error"
            >
              <span className="text-table text-ink-2">{label}</span>
              <b className="text-h4 text-umber-500">{number}</b>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
