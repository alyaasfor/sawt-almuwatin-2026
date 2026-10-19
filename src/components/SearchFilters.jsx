// K16 — Search and filters · Alia

import { ChevronDown } from 'lucide-react'
import SearchBox, { FIELD } from './SearchBox'

// Dropdown, e.g. «النوع: الكل»
function FilterSelect({ name, label, options, value, onChange }) {
  return (
    <div className="relative">
      <select
        name={name}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label={label}
        className={`${FIELD} appearance-none border-field ps-3 pe-8 text-ink`}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {label ? `${label}: ${option.label}` : option.label}
          </option>
        ))}
      </select>
      <ChevronDown size={16} className="pointer-events-none absolute end-2.5 top-1/2 -translate-y-1/2 text-wheat-600" />
    </div>
  )
}

// Controlled: the page keeps the search text and filter values
export default function SearchFilters({ search, onSearch, placeholder, filters = [], values, onChange, onClear }) {
  return (
    <div className="flex flex-wrap items-center gap-2 rounded-card border border-line bg-white p-4">
      <SearchBox value={search} onChange={onSearch} placeholder={placeholder} className="min-w-full flex-1 md:min-w-60" />
      {filters.map((filter) => (
        <FilterSelect key={filter.name} {...filter} value={values[filter.name]} onChange={(value) => onChange(filter.name, value)} />
      ))}
      {onClear && (
        <button type="button" onClick={onClear} className="px-2 text-table font-medium text-forest-500 underline">
          مسح
        </button>
      )}
    </div>
  )
}