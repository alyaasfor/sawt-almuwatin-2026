// T2 — Auth card: brand panel + form side · Alia

import Logo from '../components/Logo'
import Button from '../components/Button'
import { PAGE } from './container'

// Same inner spacing for both sides
const PADDING = 'p-5 md:p-7 lg:p-10'

// side = { title, text, link: { to, label } }
export default function AuthLayout({ title, subtitle, side, children }) {
  return (
    <div className={PAGE}>
    <title>{`${title}`}</title>
      <div className="flex flex-1 flex-col overflow-hidden rounded-modal border border-line bg-white shadow-auth lg:flex-row">
        <SidePanel {...side} />
        <section className={`flex flex-1 items-center justify-center ${PADDING}`}>
          <div className="flex w-full max-w-105 flex-col gap-4">
            <header>
              <h1 className="text-h2 font-bold text-forest-700">{title}</h1>
              {subtitle && <p className="text-table text-ink-2">{subtitle}</p>}
            </header>
            {children}
          </div>
        </section>
      </div>
    </div>
  )
}

// Green side: logo, message and a link to the other auth page
function SidePanel({ title, text, link }) {
  return (
    <aside className={`relative order-last flex flex-col gap-6 overflow-hidden bg-forest-700 text-white lg:order-first lg:w-2/5 ${PADDING}`}>
      <span className="pointer-events-none absolute -end-28 -bottom-28 size-64 rounded-full border-40 border-auth-ring" />
      <Logo colors="border-wheat-400 text-wheat-400" />
      <div className="relative my-auto flex flex-col items-start gap-3">
        <h2 className="text-h2 font-bold">{title}</h2>
        <p className="text-body text-hero-text">{text}</p>
        <Button to={link.to} variant="highlight" className="mt-2">
          {link.label}
        </Button>
      </div>
    </aside>
  )
}