// T3 / K16 — Search box (shared) · Alia
import { Search } from 'lucide-react'

// Shared field look: search box and dropdowns
export const FIELD = 'h-9 rounded-btn border bg-white text-table'

export default function SearchBox({ value, onChange, placeholder, className = '' }) {
  return (
    <label className={`${FIELD} flex items-center gap-2 border-field px-3 focus-within:border-forest-500 focus-within:shadow-focus ${className}`}>
      <Search size={16} className="shrink-0 text-placeholder" />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange?.(event.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="w-full bg-transparent text-ink outline-none placeholder:font-light placeholder:text-placeholder"
      />
    </label>
  )
}