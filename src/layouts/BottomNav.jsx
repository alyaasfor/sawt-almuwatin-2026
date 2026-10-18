// T3 — Bottom navigation (phone) · Alia

import { NavLink } from 'react-router-dom'
import { Menu } from 'lucide-react'
import { MENUS } from '../constants/navigation'

const ITEM = 'flex flex-1 flex-col items-center gap-0.5 text-caption'
const VISIBLE_ITEMS = 4

export default function BottomNav({ role, onMoreClick }) {
  return (
    <nav className="flex h-16 shrink-0 items-stretch border-t border-line bg-white md:hidden">
      {MENUS[role].slice(0, VISIBLE_ITEMS).map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) => `${ITEM} justify-center ${isActive ? 'font-bold text-forest-500' : 'text-ink-2'}`}
        >
          {({ isActive }) => (
            <>
              <Icon size={20} strokeWidth={1.5} className={isActive ? 'text-forest-500' : 'text-wheat-600'} />
              {label.split(' ')[0]}
            </>
          )}
        </NavLink>
      ))}

      <button type="button" onClick={onMoreClick} className={`${ITEM} justify-center text-ink-2`}>
        <Menu size={20} strokeWidth={1.5} className="text-wheat-600" />
        المزيد
      </button>
    </nav>
  )
}
