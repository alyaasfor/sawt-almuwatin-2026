// T3 — Topbar · Alia

import { Link } from 'react-router-dom'
import { Bell, Menu } from 'lucide-react'
import { RoleBadge } from '../components/Badges'
import Avatar from '../components/Avatar'
import SearchBox from '../components/SearchBox'
import { MENUS } from '../constants/navigation'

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

export default function Topbar({ user, counts = {}, onMenuClick }) {
  // This role's notifications page, taken from its menu
  const notificationsLink = MENUS[user.role].find(({ countKey }) => countKey === 'notifications').to

  return (
    <header className="flex h-16 shrink-0 items-center justify-between gap-3 border-b border-line bg-white px-4 md:px-6">
      <button type="button" onClick={onMenuClick} className="text-forest-700 md:hidden" aria-label="القائمة">
        <Menu size={24} />
      </button>

      <SearchBox placeholder="بحث برقم الشكوى أو العنوان…" className="flex-1 md:max-w-[42%]" />

      <div className="flex items-center gap-4">
        <span className="hidden md:inline-flex">
          <RoleBadge role={user.role} />
        </span>
        <NotificationBell to={notificationsLink} count={counts.notifications} />
        <Avatar name={user.name} src={user.photo} />
      </div>
    </header>
  )
}