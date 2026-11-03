// T3 — Bottom navigation (phone)

import { NavLink } from 'react-router-dom'
import { Menu } from 'lucide-react'
import { MENUS } from '../constants/navigation'

const VISIBLE_ITEMS = 4
const ITEM = 'group flex flex-1 flex-col items-center justify-center gap-0.5 text-caption text-ink-2'
const ACTIVE = 'aria-[current=page]:font-bold aria-[current=page]:text-forest-500'
const ICON_PROPS = { size: 20, className: 'text-wheat-600 group-aria-[current=page]:text-forest-500' }

export default function BottomNav({ role, onMoreClick }) {
  return (
    <nav className="flex h-16 shrink-0 border-t border-line bg-white md:hidden">
      {MENUS[role].slice(0, VISIBLE_ITEMS).map(({ to, label, short, icon: Icon, end }) => (
        <NavLink key={to} to={to} end={end} className={`${ITEM} ${ACTIVE}`}>
          <Icon {...ICON_PROPS} />
          {short ?? label.split(' ')[0]}
        </NavLink>
      ))}

      <button type="button" onClick={onMoreClick} className={ITEM}>
        <Menu {...ICON_PROPS} />
        المزيد
      </button>
    </nav>
  )
}
