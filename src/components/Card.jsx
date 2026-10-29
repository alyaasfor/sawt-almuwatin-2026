// T3 — Card (shared content box) · Alia

import { BOX } from './styles'

export default function Card({ title, action, children }) {
  return (
    <section className={`flex flex-col gap-3 p-4 ${BOX}`}>
      {(title || action) && (
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-h4 font-bold text-forest-700">{title}</h2>
          {action}
        </div>
      )}
      {children}
    </section>
  )
}