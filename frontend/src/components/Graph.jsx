import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { generateChartData } from '../utils/analytics'

export default function Graph({ wpmHistory }) {
  const chartData = generateChartData(wpmHistory)

  if (chartData.length <= 1) {
    return (
      <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
        Not enough data for chart
      </div>
    )
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={chartData}>
        <XAxis dataKey="second" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
        <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
        <Tooltip 
          contentStyle={{ backgroundColor: 'var(--bg-color)', border: '1px solid var(--surface-border)', borderRadius: '8px' }}
          itemStyle={{ color: 'var(--primary)' }}
        />
        <Line 
          type="monotone" 
          dataKey="wpm" 
          stroke="var(--primary)" 
          strokeWidth={3}
          dot={false}
          activeDot={{ r: 6, fill: 'var(--bg-color)', stroke: 'var(--primary)', strokeWidth: 2 }}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}
