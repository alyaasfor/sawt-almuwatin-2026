// T1 — Public header · Alia

import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { AUTH_LINKS, PUBLIC_LINKS } from '../constants/navigation'
import Logo from '../components/Logo'
import Button from '../components/Button'
import { CONTAINER } from './container'

const LINK = 'border-b-2 border-transparent py-1 text-body text-ink-2 hover:text-forest-700 aria-[current=page]:border-wheat-400 aria-[current=page]:font-bold aria-[current=page]:text-forest-700'

// Page links; shared by the desktop row and the phone menu
// Section links (#) never show as active
function Links({ className, onNavigate }) {
  return (
    <nav className={className}>
      {PUBLIC_LINKS.map(({ to, label }) => (
        <NavLink key={to} to={to} end aria-current={to.includes('#') ? false : 'page'} onClick={onNavigate} className={LINK}>
          {label}
        </NavLink>
      ))}
    </nav>
  )
}

// Login and register buttons
function AuthButtons({ className, onNavigate }) {
  return (
    <div className={`flex gap-2 ${className}`}>
      <Button to={AUTH_LINKS.login.to} variant="secondary" onClick={onNavigate}>
        {AUTH_LINKS.login.label}
      </Button>
      <Button to={AUTH_LINKS.register.to} onClick={onNavigate}>
        {AUTH_LINKS.register.label}
      </Button>
    </div>
  )
}

export default function PublicHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className={`flex h-16 items-center justify-between gap-6 ${CONTAINER}`}>
        <div className="flex items-center gap-2">
          <Logo />
          <div>
            <b className="block text-h4 font-bold whitespace-nowrap text-forest-700">نظام الشكاوى البلدية</b>
            <small className="text-label text-wheat-600">البلدية</small>
          </div>
        </div>

        <Links className="hidden gap-6 lg:flex" />
        <AuthButtons className="hidden lg:flex" />

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-forest-700 lg:hidden"
          aria-label="القائمة"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {menuOpen && (
        <div className={`flex flex-col gap-4 border-t border-line py-4 lg:hidden ${CONTAINER}`}>
          <Links className="flex flex-col items-start gap-3" onNavigate={closeMenu} />
          <AuthButtons className="[&>*]:flex-1" onNavigate={closeMenu} />
        </div>
      )}
    </header>
  )
}