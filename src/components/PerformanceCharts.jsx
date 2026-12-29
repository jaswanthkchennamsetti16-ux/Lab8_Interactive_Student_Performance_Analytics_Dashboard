import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, Legend
} from 'recharts'
import ChartPanel from './ChartPanel'

const PIE_COLORS = ['#287a62', '#e16b70']

export function DepartmentBarChart({ data, onSelect }) {
  return <ChartPanel title="Average marks by department" subtitle="Select a bar to inspect department students">
    {data.length ? <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }} onClick={(state) => {
        const department = state?.activePayload?.[0]?.payload?.department
        if (department) onSelect?.({ type: 'department', value: department })
      }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="department" axisLine={false} tickLine={false} />
        <YAxis domain={[0, 100]} axisLine={false} tickLine={false} />
        <Tooltip />
        <Bar dataKey="average" name="Average marks" fill="#5574d8" radius={[6, 6, 0, 0]} cursor="pointer" />
      </BarChart>
    </ResponsiveContainer> : <p className="empty-chart">No department data for these filters.</p>}
  </ChartPanel>
}

export function PassFailPieChart({ data, onSelect }) {
  return <ChartPanel title="Pass / fail distribution" subtitle="Select a segment to view matching records">
    {data.some((item) => item.value > 0) ? <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="48%" outerRadius={82}
          label={({ name, value }) => `${name}: ${value}`} onClick={(entry) => onSelect?.({ type: 'status', value: entry.name })} cursor="pointer">
          {data.map((entry) => <Cell key={entry.name} fill={PIE_COLORS[entry.name === 'Pass' ? 0 : 1]} />)}
        </Pie>
        <Tooltip /><Legend />
      </PieChart>
    </ResponsiveContainer> : <p className="empty-chart">No pass/fail data for these filters.</p>}
  </ChartPanel>
}

export function SemesterLineChart({ data, onSelect }) {
  return <ChartPanel title="Semester performance trend" subtitle="Select a point to inspect the semester cohort">
    {data.length ? <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} margin={{ top: 8, right: 12, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="semester" axisLine={false} tickLine={false} />
        <YAxis domain={[0, 100]} axisLine={false} tickLine={false} />
        <Tooltip /><Line type="monotone" dataKey="average" name="Average marks" stroke="#287a62" strokeWidth={3} activeDot={{ r: 7, onClick: (_, payload) => onSelect?.({ type: 'semester', value: payload?.payload?.semester }) }} dot={{ r: 4 }} />
      </LineChart>
    </ResponsiveContainer> : <p className="empty-chart">No semester trend data available.</p>}
  </ChartPanel>
}
