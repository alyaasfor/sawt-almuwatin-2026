// K18 — Donut chart with legend · Alia

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { COLORS, TOOLTIP } from './chartStyles'

// Up to 7 slices; data = [{ label, value }]
export default function DonutChart({ data }) {
  const total = data.reduce((sum, item) => sum + item.value, 0)

  return (
    <div className="flex items-center gap-4">
      <ul className="flex flex-1 flex-col gap-1.5">
        {data.map((item, index) => (
          <li key={item.label} className="flex items-center gap-2 text-label text-ink-2">
            <span className="size-2.5 shrink-0 rounded-check" style={{ background: COLORS[index] }} />
            {item.label}
            <b className="ms-auto font-bold text-ink">{Math.round((item.value / total) * 100)}%</b>
          </li>
        ))}
      </ul>

      <div className="size-35 shrink-0">
        <ResponsiveContainer>
          <PieChart>
            <Tooltip {...TOOLTIP} />
            <Pie data={data} dataKey="value" nameKey="label" startAngle={90} endAngle={-270} innerRadius="58%" outerRadius="100%" stroke="var(--color-white)" strokeWidth={2}>
              {data.map((item, index) => (
                <Cell key={item.label} fill={COLORS[index]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}