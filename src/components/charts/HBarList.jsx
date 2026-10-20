// K18 — Horizontal bars list · Alia

// One row per item; bar length relative to the largest value
export default function HBarList({ data }) {
  const max = Math.max(...data.map((item) => item.value))

  return (
    <ul className="flex flex-col gap-3">
      {data.map((item) => (
        <li key={item.label} className="flex items-center gap-3 text-label">
          <span className="w-24 shrink-0 truncate text-ink-2">{item.label}</span>
          <span className="h-2 flex-1 rounded-check bg-line-2">
            <span className="block h-full rounded-check bg-chart-2" style={{ width: `${(item.value / max) * 100}%` }} />
          </span>
          <b className="w-8 shrink-0 text-end font-bold text-ink">{item.value}</b>
        </li>
      ))}
    </ul>
  )
}
