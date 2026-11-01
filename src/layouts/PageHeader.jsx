// T3 — Page title area · Alia

export default function PageHeader({ title, subtitle, actions }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <title>{`${title}`}</title>
      <div>
        <h1 className="text-xl/7.5 font-bold text-forest-700 md:text-h1">{title}</h1>
        {subtitle && <p className="text-body font-light text-ink-2">{subtitle}</p>}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  )
}