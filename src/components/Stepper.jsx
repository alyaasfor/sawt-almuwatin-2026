// K8 — Step indicator

import { Check } from 'lucide-react'

// Circle and label colors per step state
const CIRCLE = {
  done: 'border-forest-500 bg-forest-500 text-white',
  active: 'border-forest-500 text-forest-700 shadow-focus',
  todo: 'border-step text-ink-2',
}
const LABEL = {
  done: 'hidden text-ink-2 sm:inline',
  active: 'font-bold text-forest-700',
  todo: 'hidden text-ink-2 sm:inline',
}

// steps = ['بيانات الشكوى', …]; current = index of the active step
export default function Stepper({ steps, current }) {
  return (
    <ol className="flex items-center gap-3">
      {steps.map((label, index) => {
        const state = index < current ? 'done' : index === current ? 'active' : 'todo'

        return (
          <li key={label} aria-current={state === 'active' ? 'step' : undefined} className="group flex flex-1 items-center gap-2 last:flex-none">
            <span className={`flex size-7 shrink-0 items-center justify-center rounded-full border-2 text-label font-bold ${CIRCLE[state]}`}>
              {state === 'done' ? <Check size={14} /> : index + 1}
            </span>
            <span className={`text-table whitespace-nowrap ${LABEL[state]}`}>{label}</span>
            <span className={`h-0.5 flex-1 group-last:hidden ${state === 'done' ? 'bg-forest-500' : 'bg-line'}`} />
          </li>
        )
      })}
    </ol>
  )
}