// T1 — Public header

import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { AUTH_LINKS, PUBLIC_LINKS } from '../constants/navigation'
import Logo from '../components/Logo'
import Button from '../components/Button'
import { CONTAINER } from './container'

// Light text on the green bar; the current page gets a gold line
const LINK = 'border-b-2 border-transparent py-1 text-body text-hero-text hover:text-white aria-[current=page]:border-wheat-400 aria-[current=page]:font-bold aria-[current=page]:text-white'

// Page links; shared by the desktop row and the phone menu
// A link is current when both its page and its section (#) match the address;
// on the home page with no matching section (e.g. #faq), «الرئيسية» stays current
function Links({ className, onNavigate }) {
  const { pathname, hash } = useLocation()
  const matches = (to) => {
    const [path, section] = to.split('#')
    return pathname === (path || '/') && hash === (section ? `#${section}` : '')
  }
  const sectionMatched = PUBLIC_LINKS.some(({ to }) => to.includes('#') && matches(to))
  const isCurrent = (to) => (to === '/' ? pathname === '/' && !sectionMatched : matches(to))

  return (
    <nav className={className}>
      {PUBLIC_LINKS.map(({ to, label }) => (
        <Link key={to} to={to} aria-current={isCurrent(to) ? 'page' : undefined} onClick={onNavigate} className={LINK}>
          {label}
        </Link>
      ))}
    </nav>
  )
}

// Login and register buttons
function AuthButtons({ className, onNavigate }) {
  return (
    <div className={`flex gap-2 ${className}`}>
      <Button to={AUTH_LINKS.login.to} variant="light" onClick={onNavigate}>
        {AUTH_LINKS.login.label}
      </Button>
      <Button to={AUTH_LINKS.register.to} variant="highlight" onClick={onNavigate}>
        {AUTH_LINKS.register.label}
      </Button>
    </div>
  )
}

export default function PublicHeader() {
  // The menu stays open only on the page where it was opened
  const { pathname } = useLocation()
  const [openOn, setOpenOn] = useState(null)
  const menuOpen = openOn === pathname
  const closeMenu = () => setOpenOn(null)
  const toggleMenu = () => setOpenOn(menuOpen ? null : pathname)

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-forest-700">
      <div className={`flex h-16 items-center justify-between gap-6 ${CONTAINER}`}>
        <Logo light />

        <Links className="hidden gap-6 lg:flex" />
        <AuthButtons className="hidden lg:flex" />

        <button
          type="button"
          onClick={toggleMenu}
          className="text-white lg:hidden"
          aria-label="القائمة"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {menuOpen && (
        <div className={`flex flex-col gap-4 border-t border-white/10 py-4 lg:hidden ${CONTAINER}`}>
          <Links className="flex flex-col items-start gap-3" onNavigate={closeMenu} />
          <AuthButtons className="[&>*]:flex-1" onNavigate={closeMenu} />
        </div>
      )}
    </header>
  )
}