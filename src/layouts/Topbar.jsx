// T3 — Topbar · Alia

import { Bell, Menu, Search } from 'lucide-react'
import { RoleBadge } from '../components/Badges'
import Avatar from '../components/Avatar'

// Bell icon with unread counter
function NotificationBell({ count }) {
  return (
    <button type="button" className="relative text-forest-700" aria-label="الإشعارات">
      <Bell size={20} />
      {count > 0 && (
        <span className="absolute -end-2 -top-1.5 flex size-4 items-center justify-center rounded-full bg-umber-500 text-caption font-medium text-white">
          {count}
        </span>
      )}
    </button>
  )
}

export default function Topbar({ user, counts = {}, onMenuClick }) {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between gap-3 border-b border-line bg-white px-4 md:px-6">
      <button type="button" onClick={onMenuClick} className="text-forest-700 md:hidden" aria-label="القائمة">
        <Menu size={24} />
      </button>

      <label className="flex h-9 flex-1 items-center gap-2 rounded-btn border border-line px-3 md:max-w-[42%]">
        <Search size={16} className="shrink-0 text-placeholder" />
        <input
          type="search"
          aria-label="بحث"
          placeholder="بحث برقم الشكوى أو العنوان…"
          className="w-full bg-transparent text-table text-ink outline-none placeholder:font-light placeholder:text-placeholder"
        />
      </label>

      <div className="flex items-center gap-4">
        <span className="hidden md:inline-flex">
          <RoleBadge role={user.role} />
        </span>
        <NotificationBell count={counts.notifications} />
        <Avatar name={user.name} />
      </div>
    </header>
  )
}
