// T1 — Public footer

import { Link } from 'react-router-dom'
import { Phone } from 'lucide-react'
import { FOOTER_LINKS } from '../constants/navigation'
import Logo from '../components/Logo'
import Wave from '../components/Wave'
import { PATTERN } from '../components/styles'
import { CONTAINER } from './container'

export default function PublicFooter() {
  return (
    <footer>
      <Wave direction="up" className="fill-forest-700" />
      <div className="relative overflow-hidden bg-forest-700 text-footer-text">
        <span className={PATTERN} />
        <div className={`relative ${CONTAINER}`}>
          <div className="flex flex-col gap-6 pt-4 pb-8 md:flex-row md:items-start md:justify-between">
            <div className="max-w-sm">
              <Logo light />
              <p className="mt-3 text-body text-hero-text">منصة بلدية تادف لاستقبال الشكاوى ومتابعتها حتى الإغلاق.</p>
            </div>

            <nav className="flex flex-col items-start gap-2 text-body">
              <b className="text-wheat-400">روابط سريعة</b>
              {FOOTER_LINKS.map(({ to, label }) => (
                <Link key={to} to={to} className="hover:text-white">
                  {label}
                </Link>
              ))}
            </nav>

            <a href="tel:940" className="flex items-center gap-3 self-start rounded-full bg-white/10 py-2 ps-2 pe-5 hover:bg-white/15">
              <span className="flex size-10 items-center justify-center rounded-full bg-wheat-400 text-forest-900">
                <Phone size={18} />
              </span>
              <span className="text-label">
                الرقم الموحّد
                <b className="block text-h3 text-white">940</b>
              </span>
            </a>
          </div>

          <p className="border-t border-white/10 py-4 text-center text-label font-light">© {new Date().getFullYear()} بلدية تادف · جميع الحقوق محفوظة</p>
        </div>
      </div>
    </footer>
  )
}
