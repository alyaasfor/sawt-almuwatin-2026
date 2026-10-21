// T1 — Public footer · Alia

import { FOOTER_LINKS } from '../constants/navigation'
import { CONTAINER } from './container'

export default function PublicFooter() {
  return (
    <footer className="bg-forest-900 text-label font-light text-footer-text">
      <div className={`${CONTAINER} flex flex-col items-center gap-2 py-4 text-center md:h-14 md:flex-row md:justify-between md:py-0`}>
        <p>
          <b className="font-bold text-white">نظام الشكاوى البلدية</b> · البلدية
        </p>
        <p>{FOOTER_LINKS.join(' · ')}</p>
        <p>© {new Date().getFullYear()}</p>
      </div>
    </footer>
  )
}