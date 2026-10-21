// K16 — Search and filters · Alia

import SearchBox, { FIELD } from './SearchBox'
import Select from './Select'

// Dropdown, e.g. «النوع: الكل»
function FilterSelect({ name, label, options, value, onChange }) {
  return (
    <Select
      name={name}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      aria-label={label}
      options={options.map((option) => ({ ...option, label: label ? `${label}: ${option.label}` : option.label }))}
      className={`${FIELD} border-field ps-3 text-ink`}
    />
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