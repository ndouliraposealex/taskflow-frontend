import { useTaskContext } from '../context/TaskContext'
import { Navbar, DashboardSidebar } from '../components/layout/Navbar'
import { ProgressRing } from '../components/ui'
import { CATEGORY_CONFIG, PRIORITY_CONFIG } from '../utils'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, CartesianGrid
} from 'recharts'

const COLORS = ['#d9ff57', '#60a5fa', '#a78bfa', '#fb923c', '#34d399']

export function StatsPage() {
  const { getStats } = useTaskContext()
  const stats = getStats()

  const categoryData = Object.entries(stats.byCategory)
    .filter(([, v]) => v > 0)
    .map(([key, value]) => ({
      name: CATEGORY_CONFIG[key as keyof typeof CATEGORY_CONFIG].label,
      value,
      icon: CATEGORY_CONFIG[key as keyof typeof CATEGORY_CONFIG].icon,
    }))

  const priorityData = Object.entries(stats.byPriority).map(([key, value]) => ({
    name: PRIORITY_CONFIG[key as keyof typeof PRIORITY_CONFIG].label,
    value,
  }))

  const lineData = ['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8'].map((week, i) => ({
    week,
    tâches: [3, 7, 5, 12, 8, 15, 10, stats.completed][i] || 0,
  }))

  const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: { value: number }[]; label?: string }) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass rounded-xl px-3 py-2 text-xs font-body border border-white/10">
          <p className="text-ink-300">{label}</p>
          <p className="text-lime-200 font-semibold">{payload[0].value}</p>
        </div>
      )
    }
    return null
  }

  return (
    <div className="min-h-screen bg-ink-950">
      <Navbar />
      <div className="flex pt-14">
        <DashboardSidebar />
        <main className="flex-1 ml-0 lg:ml-60 p-4 sm:p-6 lg:p-8">
          <div className="mb-8">
            <h1 className="font-display text-2xl font-bold text-white">Statistiques</h1>
            <p className="text-ink-500 text-sm font-body mt-1">Analysez votre productivité</p>
          </div>

          {/* KPI summary */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
            {[
              { label: 'Taux de complétion', value: `${stats.completionRate}%`, color: 'text-lime-200', ring: stats.completionRate },
              { label: 'Tâches terminées', value: stats.completed, color: 'text-green-400', ring: stats.total ? (stats.completed / stats.total) * 100 : 0 },
              { label: 'En cours', value: stats.inProgress, color: 'text-blue-400', ring: stats.total ? (stats.inProgress / stats.total) * 100 : 0 },
              { label: 'En retard', value: stats.overdue, color: 'text-coral-400', ring: stats.total ? (stats.overdue / stats.total) * 100 : 0 },
            ].map(item => (
              <div key={item.label} className="glass rounded-2xl p-5 flex items-center gap-4">
                <div className="relative flex-shrink-0">
                  <ProgressRing value={item.ring} size={56} stroke={5} color={item.color.replace('text-', '#').includes('#') ? '#d9ff57' : '#d9ff57'} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className={`font-display font-bold text-xs ${item.color}`}>{typeof item.value === 'number' && item.value < 100 ? item.value : ''}</span>
                  </div>
                </div>
                <div>
                  <div className={`font-display font-bold text-xl ${item.color}`}>{item.value}</div>
                  <div className="text-ink-500 text-xs font-body">{item.label}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
            {/* Weekly bar chart */}
            <div className="glass rounded-2xl p-5">
              <h3 className="font-display text-sm font-semibold text-white mb-5">Activité hebdomadaire</h3>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={stats.weeklyActivity} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="day" tick={{ fill: '#64748b', fontSize: 11, fontFamily: 'Satoshi' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="count" fill="#d9ff57" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Category pie */}
            <div className="glass rounded-2xl p-5">
              <h3 className="font-display text-sm font-semibold text-white mb-5">Répartition par catégorie</h3>
              <div className="flex items-center gap-6">
                <ResponsiveContainer width={160} height={160}>
                  <PieChart>
                    <Pie data={categoryData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                      {categoryData.map((_, i) => (
                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex-1 space-y-2">
                  {categoryData.map((item, i) => (
                    <div key={item.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: COLORS[i % COLORS.length] }} />
                        <span className="text-xs font-body text-ink-300">{item.icon} {item.name}</span>
                      </div>
                      <span className="text-xs font-mono text-white">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Progression line */}
            <div className="glass rounded-2xl p-5">
              <h3 className="font-display text-sm font-semibold text-white mb-5">Évolution mensuelle</h3>
              <ResponsiveContainer width="100%" height={180}>
                <LineChart data={lineData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="week" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Line type="monotone" dataKey="tâches" stroke="#d9ff57" strokeWidth={2} dot={{ fill: '#d9ff57', r: 3 }} activeDot={{ r: 5 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Priority breakdown */}
            <div className="glass rounded-2xl p-5">
              <h3 className="font-display text-sm font-semibold text-white mb-5">Par priorité</h3>
              <div className="space-y-3">
                {priorityData.map((item, i) => {
                  const pct = stats.total > 0 ? Math.round((item.value / stats.total) * 100) : 0
                  const colors = ['#f87171', '#fb923c', '#d9ff57', '#60a5fa']
                  return (
                    <div key={item.name}>
                      <div className="flex items-center justify-between text-xs font-body mb-1.5">
                        <span className="text-ink-300">{item.name}</span>
                        <span className="font-mono" style={{ color: colors[i] }}>{item.value} ({pct}%)</span>
                      </div>
                      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-700"
                          style={{ width: `${pct}%`, background: colors[i] }}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 grid grid-cols-3 gap-3 text-center">
                <div>
                  <div className="font-display font-bold text-lg text-white">{stats.total}</div>
                  <div className="text-ink-500 text-xs">Total</div>
                </div>
                <div>
                  <div className="font-display font-bold text-lg text-lime-200">{stats.completionRate}%</div>
                  <div className="text-ink-500 text-xs">Complété</div>
                </div>
                <div>
                  <div className="font-display font-bold text-lg text-coral-400">{stats.overdue}</div>
                  <div className="text-ink-500 text-xs">En retard</div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
