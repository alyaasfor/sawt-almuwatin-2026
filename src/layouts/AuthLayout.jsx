// T2 — Auth pages: full-screen form beside the green brand side

import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { PATTERN, RING } from '../components/styles'
import Wave from '../components/Wave'
import Logo from '../components/Logo'
import heroImage from '../assets/images/herosection.png'

// side = { title, text, question, link: { to, label } }
export default function AuthLayout({ title, subtitle, side, children }) {
  const { pathname } = useLocation()

  // Each auth page opens at the top
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="grid min-h-dvh bg-page lg:grid-cols-2">
      <title>{`${title} — صوت المواطن`}</title>
      <SidePanel {...side} />

      <main className="relative flex flex-col items-center px-5 pt-2 pb-10 lg:justify-center lg:px-10 lg:py-20">
        <Link to="/" className="mb-6 flex items-center gap-1.5 self-start text-table text-ink-2 hover:text-forest-700 lg:absolute lg:end-11 lg:top-8 lg:mb-0">
          <ArrowRight size={16} />
          العودة للرئيسية
        </Link>

        <div className="flex w-full max-w-105 flex-col gap-4">
          <header>
            <h1 className="text-h2 font-bold text-forest-700 md:text-h1">{title}</h1>
            {subtitle && <p className="text-body text-ink-2">{subtitle}</p>}
          </header>
          {children}
          <p className="border-t border-line pt-4 text-center text-body text-ink-2">
            {side.question}{' '}
            <Link to={side.link.to} className="font-bold text-forest-700 hover:underline">
              {side.link.label}
            </Link>
          </p>
        </div>
      </main>
    </div>
  )
}

// Green side: logo, welcome message and the home page picture
function SidePanel({ title, text }) {
  return (
    <aside className="relative flex flex-col gap-8 overflow-hidden bg-forest-700 px-5 pt-7 pb-16 lg:sticky lg:top-0 lg:h-dvh lg:justify-between lg:p-14">
      <span className={PATTERN} />
      <span className={`${RING} -start-36 -top-36 size-100 border-56`} />

      <Link to="/" className="relative self-start">
        <Logo light />
      </Link>

      <div className="relative">
        <h2 className="text-h1 font-bold text-white lg:text-display">{title}</h2>
        <span className="mt-4 mb-3 block h-0.5 w-14 rounded-full bg-wheat-400" />
        <p className="max-w-md text-body-lg text-hero-text">{text}</p>
      </div>

      <img src={heroImage} alt="" width={1440} height={810} className="relative hidden w-full max-w-130 self-center lg:block" />

      {/* Curved edge toward the form: on the side for wide screens, at the bottom for phones */}
      <svg viewBox="0 0 70 900" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-y-0 -end-px hidden h-full w-16 fill-page lg:block">
        <path d="M0 0H40C10 150 70 300 30 450S10 750 50 900H0Z" />
      </svg>
      <Wave direction="up" className="absolute inset-x-0 -bottom-px fill-page lg:hidden" />
    </aside>
  )
}
