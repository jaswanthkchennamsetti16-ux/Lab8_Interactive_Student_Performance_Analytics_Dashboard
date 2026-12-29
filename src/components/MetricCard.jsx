import { Users, TrendingUp, GraduationCap, AlertCircle } from 'lucide-react'

const icons = { users: Users, trend: TrendingUp, cap: GraduationCap, alert: AlertCircle }

export default function MetricCard({ label, value, note, icon = 'users' }) {
  const Icon = icons[icon] || Users
  return <article className="metric-card">
    <div className="metric-top"><span>{label}</span><span className="metric-icon"><Icon size={18} /></span></div>
    <strong>{value}</strong><small>{note}</small>
  </article>
}
