// K18 — Line chart · Alia

import { CartesianGrid, Line, LineChart as Chart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { COLORS, TICK, TOOLTIP } from './chartStyles'

// Lines start from chart-2 (brand guide: incoming = chart-2, resolved = chart-3)
const LINE_COLORS = COLORS.slice(1)

// data = [{ label, ...values }], series = [{ key, label }]
export default function LineChart({ data, series, height = 180 }) {
  return (
    <div className="flex flex-col gap-2">
      <ResponsiveContainer width="100%" height={height}>
        <Chart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 8 }}>
          <CartesianGrid vertical={false} stroke="var(--color-line-2)" />
          <XAxis dataKey="label" reversed tick={TICK} tickLine={false} axisLine={false} interval={0} padding={{ left: 16, right: 16 }} />
          <YAxis hide />
          <Tooltip {...TOOLTIP} cursor={{ stroke: 'var(--color-line)' }} />
          {series.map((line, index) => (
            <Line
              key={line.key}
              dataKey={line.key}
              name={line.label}
              stroke={LINE_COLORS[index]}
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, stroke: 'var(--color-white)', strokeWidth: 2 }}
            />
          ))}
        </Chart>
      </ResponsiveContainer>

      <ul className="flex flex-wrap justify-center gap-4">
        {series.map((line, index) => (
          <li key={line.key} className="flex items-center gap-1.5 text-label text-ink-2">
            <span className="size-2 rounded-full" style={{ background: LINE_COLORS[index] }} />
            {line.label}
          </li>
        ))}
      </ul>
    </div>
  )
}
