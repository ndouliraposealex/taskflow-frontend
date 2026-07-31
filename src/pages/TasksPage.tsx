import { useState, useMemo } from 'react'
import { useTaskContext } from '../context/TaskContext'
import { Navbar, DashboardSidebar } from '../components/layout/Navbar'
import { TaskCard } from '../components/dashboard/TaskCard'
import { TaskFormModal } from '../components/dashboard/TaskFormModal'
import { Task, Priority, Category, Status } from '../types'
import { cn } from '../utils'

type FilterKey = 'all' | Status | Priority | Category

const FILTER_GROUPS = [
  {
    label: 'Statut',
    filters: [
      { key: 'todo' as FilterKey, label: 'À faire' },
      { key: 'in_progress' as FilterKey, label: 'En cours' },
      { key: 'done' as FilterKey, label: 'Terminées' },
    ]
  },
  {
    label: 'Priorité',
    filters: [
      { key: 'urgent' as FilterKey, label: '🔴 Urgente' },
      { key: 'high' as FilterKey, label: '🟡 Haute' },
      { key: 'medium' as FilterKey, label: '🟢 Normale' },
      { key: 'low' as FilterKey, label: '🔵 Faible' },
    ]
  },
  {
    label: 'Catégorie',
    filters: [
      { key: 'work' as FilterKey, label: '💼 Travail' },
      { key: 'personal' as FilterKey, label: '🏠 Personnel' },
      { key: 'health' as FilterKey, label: '🌿 Santé' },
      { key: 'learning' as FilterKey, label: '📚 Apprentissage' },
    ]
  },
]

const PRIORITY_ORDER: Record<string, number> = { urgent: 0, high: 1, medium: 2, low: 3 }
const STATUS_ORDER: Record<string, number> = { in_progress: 0, todo: 1, done: 2 }

export function TasksPage() {
  const { tasks } = useTaskContext()
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all')
  const [search, setSearch] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editTask, setEditTask] = useState<Task | undefined>()
  const [sortBy, setSortBy] = useState<'date' | 'priority' | 'status'>('date')

  const filtered = useMemo(() => {
    let result = tasks

    if (activeFilter !== 'all') {
      result = result.filter(t =>
        t.status === activeFilter ||
        t.priority === activeFilter ||
        t.category === activeFilter
      )
    }

    if (search.trim()) {
      const q = search.toLowerCase()
      result = result.filter(t =>
        t.title.toLowerCase().includes(q) ||
        t.description?.toLowerCase().includes(q) ||
        t.tags?.some(tag => tag.toLowerCase().includes(q))
      )
    }

    return [...result].sort((a, b) => {
      if (sortBy === 'priority') return PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]
      if (sortBy === 'status') return STATUS_ORDER[a.status] - STATUS_ORDER[b.status]
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    })
  }, [tasks, activeFilter, search, sortBy])

  const openEdit = (task: Task) => { setEditTask(task); setModalOpen(true) }
  const openCreate = () => { setEditTask(undefined); setModalOpen(true) }

  return (
    <div className="min-h-screen bg-ink-950">
      <Navbar />
      <div className="flex pt-14">
        <DashboardSidebar />
        <main className="flex-1 ml-0 lg:ml-60 p-4 sm:p-6 lg:p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="font-display text-2xl font-bold text-white">Mes tâches</h1>
              <p className="text-ink-500 text-sm font-body mt-1">{filtered.length} tâche{filtered.length !== 1 ? 's' : ''} trouvée{filtered.length !== 1 ? 's' : ''}</p>
            </div>
            <button onClick={openCreate} className="flex items-center gap-2 bg-lime-200 text-ink-900 font-semibold px-5 py-2.5 rounded-xl hover:bg-lime-100 active:scale-95 transition-all text-sm">
              + Nouvelle tâche
            </button>
          </div>

          <div className="flex flex-col lg:flex-row gap-5">
            {/* Sidebar filters */}
            <aside className="lg:w-52 space-y-4 flex-shrink-0">
              <div className="glass rounded-2xl p-4">
                <button
                  onClick={() => setActiveFilter('all')}
                  className={cn(
                    'w-full text-left px-3 py-2 rounded-lg text-sm font-body transition-all mb-2',
                    activeFilter === 'all' ? 'bg-lime-200/10 text-lime-200 border border-lime-200/20' : 'text-ink-400 hover:text-white hover:bg-white/5'
                  )}
                >
                  ◎ Toutes les tâches
                </button>

                {FILTER_GROUPS.map(group => (
                  <div key={group.label} className="mb-4 last:mb-0">
                    <p className="text-ink-600 text-[10px] font-mono uppercase tracking-widest mb-2 px-3">{group.label}</p>
                    {group.filters.map(f => (
                      <button
                        key={f.key}
                        onClick={() => setActiveFilter(f.key)}
                        className={cn(
                          'w-full text-left px-3 py-1.5 rounded-lg text-xs font-body transition-all',
                          activeFilter === f.key ? 'bg-lime-200/10 text-lime-200 border border-lime-200/20' : 'text-ink-400 hover:text-white hover:bg-white/5'
                        )}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                ))}
              </div>
            </aside>

            {/* Main area */}
            <div className="flex-1 min-w-0">
              {/* Toolbar */}
              <div className="flex items-center gap-3 mb-4">
                <div className="relative flex-1">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-500">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                  </span>
                  <input
                    type="text"
                    placeholder="Rechercher une tâche..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-ink-500 focus:outline-none focus:border-lime-200/50 transition-all"
                  />
                </div>
                <select
                  value={sortBy}
                  onChange={e => setSortBy(e.target.value as typeof sortBy)}
                  className="bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-ink-300 focus:outline-none focus:border-lime-200/50 cursor-pointer"
                >
                  <option value="date" className="bg-ink-800">Par date</option>
                  <option value="priority" className="bg-ink-800">Par priorité</option>
                  <option value="status" className="bg-ink-800">Par statut</option>
                </select>
              </div>

              {/* Task grid */}
              {filtered.length === 0 ? (
                <div className="glass rounded-2xl p-12 text-center">
                  <p className="text-4xl mb-3">◎</p>
                  <p className="font-display text-lg font-semibold text-white mb-2">Aucune tâche trouvée</p>
                  <p className="text-ink-400 text-sm font-body">Modifiez vos filtres ou créez une nouvelle tâche.</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {filtered.map(task => (
                    <TaskCard key={task.id} task={task} onEdit={openEdit} />
                  ))}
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
