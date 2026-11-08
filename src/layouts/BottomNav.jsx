// T3 — Bottom navigation (phone)

import { NavLink, matchPath, useLocation } from 'react-router-dom'
import { Menu } from 'lucide-react'
import { MENUS } from '../constants/navigation'

const VISIBLE_ITEMS = 4
const ITEM = 'group flex flex-1 flex-col items-center justify-center gap-0.5 text-caption text-ink-2'
const ACTIVE = 'aria-[current]:font-bold aria-[current]:text-forest-500'
const ICON_PROPS = { size: 20, className: 'text-wheat-600 group-aria-[current]:text-forest-500' }

export default function BottomNav({ role, onMoreClick }) {
  const { pathname } = useLocation()
  const items = MENUS[role].slice(0, VISIBLE_ITEMS)
  // «More» lights up when the open page is one of the hidden links
  const inMore = !items.some(({ to, end }) => matchPath({ path: to, end: Boolean(end) }, pathname))

  return (
    <nav className="flex h-16 shrink-0 border-t border-line bg-white md:hidden">
      {items.map(({ to, label, short, icon: Icon, end }) => (
        <NavLink key={to} to={to} end={end} className={`${ITEM} ${ACTIVE}`}>
          <Icon {...ICON_PROPS} />
          {short ?? label.split(' ')[0]}
        </NavLink>
      ))}

      <button type="button" onClick={onMoreClick} aria-current={inMore || undefined} className={`${ITEM} ${ACTIVE}`}>
        <Menu {...ICON_PROPS} />
        المزيد
      </button>
    </nav>
  )
}