// K4 — Alert box (info, success, error)

import { CircleAlert, CircleCheck, Info } from 'lucide-react'

const TYPES = {
  info: { icon: Info, colors: 'border-wheat-200 bg-wheat-50 text-wheat-800' },
  success: { icon: CircleCheck, colors: 'border-forest-100 bg-forest-50 text-forest-700' },
  error: { icon: CircleAlert, colors: 'border-umber-100 bg-umber-50 text-umber-500' },
}

export default function Alert({ type = 'info', title, children }) {
  // An unknown type shows as info instead of breaking the page
  const { icon: Icon, colors } = TYPES[type] ?? TYPES.info

  return (
    <div role={type === 'error' ? 'alert' : 'status'} className={`flex gap-2 rounded-card border p-3 text-table ${colors}`}>
      <Icon size={18} className="mt-0.5 shrink-0" />
      <div className="flex flex-col gap-0.5">
        {title && <b className="font-bold">{title}</b>}
        {children}
      </div>
    </div>
  )
}