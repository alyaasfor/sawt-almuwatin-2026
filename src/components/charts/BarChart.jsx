// K18 — Bar chart · Alia

import { Bar, BarChart as Chart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { COLORS, TICK, TOOLTIP } from './chartStyles'

// Single-series bars; data = [{ label, value }]
export default function BarChart({ data, height = 180 }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <Chart data={data} margin={{ top: 8, right: 0, bottom: 0, left: 0 }}>
        <CartesianGrid vertical={false} stroke="var(--color-line-2)" />
        <XAxis dataKey="label" reversed tick={TICK} tickLine={false} axisLine={false} interval={0} />
        <YAxis hide />
        <Tooltip {...TOOLTIP} cursor={{ fill: 'var(--color-forest-50)' }} formatter={(value) => [value, '']} separator="" />
        <Bar dataKey="value" fill={COLORS[1]} radius={[4, 4, 0, 0]} maxBarSize={32} />
      </Chart>
    </ResponsiveContainer>
  )
}