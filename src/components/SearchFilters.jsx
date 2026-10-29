// K16 — Search and filters · Alia

import SearchBox, { FIELD } from './SearchBox'
import Select from './Select'
import Button from './Button'
import { BOX } from './styles'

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
    <div className={`flex flex-wrap items-center gap-2 p-4 ${BOX}`}>
      <SearchBox value={search} onChange={onSearch} placeholder={placeholder} className="min-w-full flex-1 md:min-w-60" />
      {filters.map((filter) => (
        <FilterSelect key={filter.name} {...filter} value={values[filter.name]} onChange={(value) => onChange(filter.name, value)} />
      ))}
      {onClear && (
        <Button variant="link" onClick={onClear} className="px-2">
          مسح
        </Button>
      )}
    </div>
  )
}