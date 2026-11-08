// T3 — Sidebar

import { Link, NavLink } from 'react-router-dom'
import { LogOut } from 'lucide-react'
import { MENUS, PORTAL_NAMES, ROLE_LINKS } from '../constants/navigation'
import Avatar from '../components/Avatar'
import Logo from '../components/Logo'
import logoMark from '../assets/images/logo-mark-light.png'

// Hidden on tablet (icons only) unless the sidebar is opened as a drawer
const COMPACT_HIDE = 'md:max-lg:hidden'
const ROW =
  'flex h-10 items-center gap-2.5 rounded-btn px-3 text-body whitespace-nowrap md:max-lg:justify-center [&>svg]:shrink-0'
const ICON_PROPS = { size: 18 }

// Logo and portal name; the icon replaces them on tablet — both open the dashboard
function Brand({ role, compactHide }) {
  const home = ROLE_LINKS[role].dashboard

  return (
    <div className='mb-2 flex flex-col items-start gap-2 border-b border-side-line pb-3 md:max-lg:items-center'>
      <Logo light to={home} className={compactHide} />
      <Link to={home} className='hidden rounded-btn outline-none focus-visible:shadow-focus md:max-lg:block'>
        <img src={logoMark} alt='صوت المواطن' className='size-10 object-contain' />
      </Link>
      <div className={`whitespace-nowrap ${compactHide}`}>
        <small className='text-label text-wheat-400'>
          {PORTAL_NAMES[role]}
        </small>
      </div>
    </div>
  )
}

// Single menu link
function MenuItem({ item, count, compactHide, onNavigate }) {
  const Icon = item.icon

  return (
    <NavLink
      to={item.to}
      end={item.end}
      onClick={onNavigate}
      className={({ isActive }) =>
        `relative ${ROW} ${isActive
          ? 'bg-side-active font-medium text-white before:absolute before:inset-y-1.5 before:-start-3 before:w-0.75 before:rounded-full before:bg-wheat-400'
          : 'text-side-text hover:bg-side-active/50'
        }`
      }
    >
      <Icon {...ICON_PROPS} className='text-wheat-400' />
      <span className={compactHide}>{item.label}</span>
      {count > 0 && (
        <span
          className={`ms-auto flex h-4.5 items-center rounded-full bg-wheat-400 px-1.5 text-caption font-bold text-forest-900 ${compactHide}`}
        >
          {count}
        </span>
      )}
    </NavLink>
  )
}

// User card at the bottom
function UserCard({ user, compactHide }) {
  return (
    <div className='mt-2 flex items-center gap-2 border-t border-side-line pt-3 md:max-lg:justify-center'>
            <Avatar name={user.name} src={user.photo} colors='bg-forest-500 text-white' />
      <div className={`min-w-0 ${compactHide}`}>
        <b className='block truncate text-table font-medium text-white'>
          {user.name}
        </b>
        <small className='block truncate text-label text-side-muted'>
          {user.subtitle}
        </small>
      </div>
    </div>
  )
}

export default function Sidebar({
  user,
  counts = {},
  drawer = false,
  onNavigate,
  onLogout,
}) {
  const compactHide = drawer ? '' : COMPACT_HIDE

  return (
    <aside className='flex h-full w-60 flex-col bg-forest-700 px-3 py-4 md:max-lg:w-18'>
      <Brand role={user.role} compactHide={compactHide} />

      <nav className='flex flex-col gap-0.5'>
        {MENUS[user.role].map((item) => (
          <MenuItem
            key={item.to}
            item={item}
            count={counts[item.countKey]}
            compactHide={compactHide}
            onNavigate={onNavigate}
          />
        ))}
      </nav>

      <button
        type='button'
        onClick={onLogout}
        className={`mt-auto ${ROW} text-side-muted hover:text-white`}
      >
        <LogOut {...ICON_PROPS} />
        <span className={compactHide}>تسجيل الخروج</span>
      </button>

      <UserCard user={user} compactHide={compactHide} />
    </aside>
  )
}
