// K2 — Text field: input, textarea or select · Alia

import { useId } from 'react'
import { CircleAlert, CircleCheck } from 'lucide-react'
import Select from './Select'

const CONTROL = 'w-full rounded-btn border bg-white px-3 text-body text-ink outline-none placeholder:text-placeholder'
const READ_ONLY = 'read-only:bg-page read-only:text-ink-2'

// Size per control type; select is always «read-only» in CSS, so it skips that style
const TYPES = {
  input: `h-10 ${READ_ONLY}`,
  select: 'h-10',
  textarea: `min-h-24 py-2.5 ${READ_ONLY}`,
}

// Border and focus ring per state
const STATES = {
  normal: 'border-field focus:border-forest-500 focus:shadow-focus',
  error: 'border-umber-500 bg-error-bg focus:shadow-focus-error',
  success: 'border-forest-500 focus:shadow-focus',
}

// Message under the field
const MESSAGES = {
  error: { color: 'text-umber-500', icon: CircleAlert },
  success: { color: 'text-forest-500', icon: CircleCheck },
}

export default function TextField({ label, required, error, success, as: Control = 'input', options = [], className = '', ...props }) {
  const id = useId()
  const state = error ? 'error' : success ? 'success' : 'normal'
  const message = error || success
  const controlProps = {
    id,
    required,
    'aria-invalid': Boolean(error),
    'aria-describedby': message ? `${id}-message` : undefined,
    className: `${CONTROL} ${TYPES[Control]} ${STATES[state]}`,
    ...props,
  }

  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      {label && (
        <label htmlFor={id} className="text-label font-medium text-ink-2">
          {label}
          {required && <span className="text-umber-500"> *</span>}
        </label>
      )}

      {Control === 'select' ? <Select {...controlProps} options={options} /> : <Control {...controlProps} />}

      {message && <Message id={`${id}-message`} state={state} text={message} />}
    </div>
  )
}

// Error or success line with icon
export function Message({ id, state, text }) {
  const { color, icon: Icon } = MESSAGES[state]

  return (
    <p id={id} className={`flex items-center gap-1 text-label ${color}`}>
      <Icon size={14} className="shrink-0" />
      {text}
    </p>
  )
}