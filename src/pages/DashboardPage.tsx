import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useTaskContext } from '../context/TaskContext'
import { DashboardSidebar, Navbar } from '../components/layout/Navbar'
import { TaskCard } from '../components/dashboard/TaskCard'
import { TaskFormModal } from '../components/dashboard/TaskFormModal'
import { WeatherWidget } from '../components/dashboard/WeatherWidget'
import { ProgressRing } from '../components/ui'
import { getGreeting, CATEGORY_CONFIG } from '../utils'
import { Task } from '../types'

function KPICard({ value, label, color, sub }: { value: number | string; label: string; color: string; sub?: string }) {
  return (
    <div className="glass rounded-2xl p-5 flex flex-col gap-1 hover:border-white/10 transition-all">
      <div className={`font-display text-3xl font-bold ${color}`}>{value}</div>
      <div className="text-white text-sm font-body font-medium">{label}</div>
      {sub && <div className="text-ink-500 text-xs font-body">{sub}</div>}
    </div>
  )
}

export function DashboardPage() {
  const { user } = useAuth()
  const { tasks, getStats } = useTaskContext()
  const stats = getStats()
  const [modalOpen, setModalOpen] = useState(false)
  const [editTask, setEditTask] = useState<Task | undefined>()

  const recentTasks = tasks.filter(t => t.status !== 'done').slice(0, 5)
  const urgentTasks = tasks.filter(t => t.priority === 'urgent' && t.status !== 'done')

  const openEdit = (task: Task) => { setEditTask(task); setModalOpen(true) }
  const openCreate = () => { setEditTask(undefined); setModalOpen(true) }

  const today = new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })

  return (
    <div className="min-h-screen bg-ink-950">
      <Navbar />
      <div className="flex pt-14">
        <DashboardSidebar />

        <main className="flex-1 ml-0 lg:ml-60 p-4 sm:p-6 lg:p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="text-ink-500 text-xs font-mono uppercase tracking-widest mb-1">{today}</p>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
                {user ? getGreeting(user.name) : 'Bonjour'}
              </h1>
              <p className="text-ink-400 text-sm font-body mt-1">
                {stats.completed}/{stats.total} tâches accomplies · {stats.completionRate}% de progression
              </p>
            </div>
            <button
              onClick={openCreate}
              className="hidden sm:flex items-center gap-2 bg-lime-200 text-ink-900 font-body font-semibold px-5 py-2.5 rounded-xl hover:bg-lime-100 active:scale-95 transition-all text-sm"
            >
              + Nouvelle tâche
            </button>
          </div>

          {/* KPI row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
            <KPICard value={stats.total} label="Tâches totales" color="text-white" sub="toutes catégories" />
            <KPICard value={stats.completed} label="Terminées" color="text-lime-200" sub={`${stats.completionRate}% du total`} />
            <KPICard value={stats.inProgress} label="En cours" color="text-blue-400" sub="actives" />
            <KPICard value={urgentTasks.length} label="Urgentes" color="text-coral-400" sub="à traiter" />
          </div>

          {/* Main grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Task list */}
            <div className="lg:col-span-2 glass rounded-2xl overflow-hidden">
              <div className="flex items-center justify-between p-5 border-b border-white/5">
                <h2 className="font-display text-base font-semibold text-white">Tâches prioritaires</h2>
                <Link to="/dashboard/tasks" className="text-lime-200 text-xs font-body hover:underline">Voir tout →</Link>
              </div>
              <div className="p-4 space-y-2">
                {recentTasks.length === 0 ? (
                  <div className="text-center py-8 text-ink-500 font-body text-sm">
                    Aucune tâche en cours. Bien joué ! 🎉
                  </div>
                ) : (
                  recentTasks.map(task => (
                    <TaskCard key={task.id} task={task} onEdit={openEdit} />
                  ))
                )}
              </div>
              <div className="p-4 pt-0">
                <button
                  onClick={openCreate}
                  className="w-full border border-dashed border-white/10 rounded-xl py-3 text-ink-500 text-sm font-body hover:border-lime-200/30 hover:text-lime-200/70 transition-all"
                >
                  + Ajouter une tâche
                </button>
              </div>
            </div>

            {/* Right column */}
            <div className="space-y-4">
              {/* Weather (API externe OpenWeather via le backend) */}
              <WeatherWidget city="Dakar" />

              {/* Progress */}
              <div className="glass rounded-2xl p-5">
                <h3 className="font-display text-sm font-semibold text-white mb-4">Progression globale</h3>
                <div className="flex items-center gap-5">
                  <div className="relative flex-shrink-0">
                    <ProgressRing value={stats.completionRate} size={80} />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="font-display font-bold text-sm text-white">{stats.completionRate}%</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs font-body">
                      <span className="w-2 h-2 rounded-full bg-lime-200" />
                      <span className="text-ink-400">{stats.completed} terminées</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-body">
                      <span className="w-2 h-2 rounded-full bg-blue-400" />
                      <span className="text-ink-400">{stats.inProgress} en cours</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-body">
                      <span className="w-2 h-2 rounded-full bg-white/20" />
                      <span className="text-ink-400">{stats.total - stats.completed - stats.inProgress} à faire</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* By category */}
              <div className="glass rounded-2xl p-5">
                <h3 className="font-display text-sm font-semibold text-white mb-4">Par catégorie</h3>
                <div className="space-y-2.5">
                  {(Object.entries(stats.byCategory) as [keyof typeof stats.byCategory, number][])
                    .filter(([, v]) => v > 0)
                    .sort(([, a], [, b]) => b - a)
                    .map(([cat, count]) => {
                      const cfg = CATEGORY_CONFIG[cat]
                      const pct = Math.round((count / stats.total) * 100)
                      return (
                        <div key={cat}>
                          <div className="flex items-center justify-between text-xs font-body mb-1">
                            <span className={cfg.color}>{cfg.icon} {cfg.label}</span>
                            <span className="text-ink-400">{count}</span>
                          </div>
                          <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all duration-700 ${cfg.bg.replace('/10', '/80')}`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      )
                    })}
                </div>
              </div>

              {/* Urgent alert */}
              {urgentTasks.length > 0 && (
                <div className="glass rounded-2xl p-5 border border-coral-400/20 bg-coral-400/5">
                  <h3 className="font-display text-sm font-semibold text-coral-400 mb-3">
                    ⚠ {urgentTasks.length} tâche{urgentTasks.length > 1 ? 's' : ''} urgente{urgentTasks.length > 1 ? 's' : ''}
                  </h3>
                  <div className="space-y-1.5">
                    {urgentTasks.slice(0, 3).map(t => (
                      <p key={t.id} className="text-xs font-body text-ink-300 truncate">• {t.title}</p>
                    ))}
                  </div>
                  {urgentTasks.length > 3 && (
                    <Link to="/dashboard/tasks" className="text-coral-400 text-xs mt-2 inline-block hover:underline">
                      +{urgentTasks.length - 3} autres →
                    </Link>
                  )}
                </div>
              )}
            </div>
          </div>
        </main>
      </div>

      <TaskFormModal isOpen={modalOpen} onClose={() => setModalOpen(false)} editTask={editTask} />
    </div>
  )
}
