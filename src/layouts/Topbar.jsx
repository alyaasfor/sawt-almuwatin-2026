// T3 — Topbar

import { Link } from 'react-router-dom'
import { Bell, Menu, PanelRightClose, PanelRightOpen } from 'lucide-react'
import { RoleBadge } from '../components/Badges'
import Avatar from '../components/Avatar'
import SearchBox from '../components/SearchBox'
import { MENUS, ROLE_LINKS } from '../constants/navigation'

// Bell link to the notifications page, with unread counter
function NotificationBell({ to, count }) {
  return (
    <Link to={to} className="relative text-forest-700" aria-label="الإشعارات">
      <Bell size={20} />
      {count > 0 && (
        <span className="absolute -end-2 -top-1.5 flex size-4 items-center justify-center rounded-full bg-umber-500 text-caption font-medium text-white">
          {count}
        </span>
      )}
    </Link>
  )
}

// onMenuClick opens the phone drawer; onSidebarToggle hides or shows the sidebar on larger screens
export default function Topbar({ user, counts = {}, onMenuClick, sidebarHidden = false, onSidebarToggle }) {
  // This role's notifications page, taken from its menu
  const notificationsLink = MENUS[user.role].find(({ countKey }) => countKey === 'notifications').to
  const SidebarIcon = sidebarHidden ? PanelRightOpen : PanelRightClose

  return (
    <header className="flex h-16 shrink-0 items-center justify-between gap-3 border-b border-line bg-white px-4 md:px-6">
      <button type="button" onClick={onMenuClick} className="text-forest-700 md:hidden" aria-label="القائمة">
        <Menu size={24} />
      </button>
      <button
        type="button"
        onClick={onSidebarToggle}
        className="hidden text-forest-700 md:block"
        aria-label={sidebarHidden ? 'إظهار القائمة الجانبية' : 'إخفاء القائمة الجانبية'}
        aria-expanded={!sidebarHidden}
      >
        <SidebarIcon size={22} />
      </button>

      <SearchBox placeholder="بحث برقم الشكوى أو العنوان…" className="flex-1 md:max-w-[42%]" />

      <div className="flex items-center gap-4">
        <span className="hidden md:inline-flex">
          <RoleBadge role={user.role} />
        </span>
        <NotificationBell to={notificationsLink} count={counts.notifications} />
        <Link to={ROLE_LINKS[user.role].profile} className="rounded-full outline-none focus-visible:shadow-focus" aria-label="الملف الشخصي">
          <Avatar name={user.name} src={user.photo} />
        </Link>
      </div>
    </header>
  )
}