// K2 / K16 — Select with brand arrow (shared) · Alia

import { ChevronDown } from 'lucide-react'

// options = [{ value, label }]; size and colors come from className
export default function Select({ options, className = '', ...props }) {
  return (
    <div className="relative">
      <select className={`appearance-none pe-9 ${className}`} {...props}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown size={16} className="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 text-wheat-600" />
    </div>
  )
}