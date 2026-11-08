// K3 — Choices: checkbox, radio card, toggle, segmented

import { Check } from 'lucide-react'

const LABEL = 'flex cursor-pointer items-center gap-2 text-body text-ink has-disabled:cursor-not-allowed has-disabled:text-disabled-text'
const MARK = 'peer size-4 cursor-pointer appearance-none border border-check bg-white outline-none checked:border-forest-500 checked:bg-forest-500 focus-visible:shadow-focus disabled:cursor-not-allowed disabled:border-field disabled:bg-disabled'

// Box with white check; square for checkbox, round for radio
function Mark({ shape, ...props }) {
  return (
    <span className="relative flex shrink-0">
      <input className={`${MARK} ${shape}`} {...props} />
      <Check size={12} className="pointer-events-none invisible absolute inset-0 m-auto text-white peer-checked:visible" />
    </span>
  )
}

export function Checkbox({ label, className = '', ...props }) {
  return (
    <label className={`${LABEL} ${className}`}>
      <Mark type="checkbox" shape="rounded-check" {...props} />
      {label}
    </label>
  )
}

// One option of a group; same «name» for all options
export function RadioCard({ children, className = '', ...props }) {
  return (
    <label className={`${LABEL} gap-3 rounded-btn border-[1.5px] border-line bg-white p-3 has-checked:border-forest-500 has-checked:bg-forest-50 has-disabled:opacity-50 ${className}`}>
      <Mark type="radio" shape="rounded-full" {...props} />
      {children}
    </label>
  )
}

// On/off switch, e.g. notification settings; the knob starts at the line start (right in Arabic)
export function Toggle({ label, className = '', ...props }) {
  return (
    <label className={`${LABEL} justify-between gap-3 ${className}`}>
      {label}
      <span className="relative flex shrink-0">
        <input
          type="checkbox"
          role="switch"
          className="peer h-5 w-9 cursor-pointer appearance-none rounded-full bg-field outline-none checked:bg-forest-500 focus-visible:shadow-focus disabled:cursor-not-allowed disabled:bg-disabled"
          {...props}
        />
        <span className="pointer-events-none absolute start-0.75 top-0.75 size-3.5 rounded-full bg-white transition-transform peer-checked:translate-x-4 rtl:peer-checked:-translate-x-4" />
      </span>
    </label>
  )
}

// Account type bar; options = [{ value, label }]
export function Segmented({ name, options, value, onChange, className = '' }) {
  return (
    <div role="radiogroup" className={`flex h-9 gap-1 rounded-icon border border-line bg-page p-0.75 ${className}`}>
      {options.map((option) => (
        <label
          key={option.value}
          className="relative flex flex-1 cursor-pointer items-center justify-center rounded-btn text-table font-medium text-ink-2 has-checked:bg-forest-500 has-checked:text-white has-focus-visible:shadow-focus"
        >
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={value === option.value}
            onChange={() => onChange(option.value)}
            className="sr-only"
          />
          {option.label}
        </label>
      ))}
    </div>
  )
}