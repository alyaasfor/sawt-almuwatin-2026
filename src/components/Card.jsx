// T3 — Card (shared content box)

import { BOX } from './styles'

export default function Card({ title, action, children }) {
  return (
    <section className={`flex flex-col gap-3 p-4 ${BOX}`}>
      {(title || action) && (
        <div className="flex items-center justify-between gap-2">
          {title && <h2 className="text-h4 font-bold text-forest-700">{title}</h2>}
          {action && <div className="ms-auto">{action}</div>}
        </div>
      )}
      {children}
    </section>
  )
}