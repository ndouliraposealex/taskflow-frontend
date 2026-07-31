import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react'
import { Task, Priority, Category, TaskStats } from '../types'
import { tasksApi } from '../api/tasks'
import { useAuth } from './AuthContext'

interface TaskContextType {
  tasks: Task[]
  isLoading: boolean
  error: string | null
  addTask: (task: Omit<Task, 'id' | 'createdAt'>) => Promise<void>
  updateTask: (task: Task) => Promise<void>
  deleteTask: (id: string) => Promise<void>
  toggleStatus: (id: string) => Promise<void>
  getStats: () => TaskStats
  refresh: () => Promise<void>
}

const TaskContext = createContext<TaskContextType | undefined>(undefined)

export function TaskProvider({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth()
  const [tasks, setTasks] = useState<Task[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const refresh = useCallback(async () => {
    setIsLoading(true)
    setError(null)
    try {
      const data = await tasksApi.list()
      setTasks(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Impossible de charger les tâches')
    } finally {
      setIsLoading(false)
    }
  }, [])

  // Recharge les tâches depuis l'API dès qu'un utilisateur est authentifié,
  // et vide la liste locale à la déconnexion.
  useEffect(() => {
    if (isAuthenticated) refresh()
    else setTasks([])
  }, [isAuthenticated, refresh])

  const addTask = async (taskData: Omit<Task, 'id' | 'createdAt'>) => {
    const created = await tasksApi.create(taskData)
    setTasks(prev => [created, ...prev])
  }

  const updateTask = async (task: Task) => {
    const updated = await tasksApi.update(task.id, task)
    setTasks(prev => prev.map(t => (t.id === updated.id ? updated : t)))
  }

  const deleteTask = async (id: string) => {
    await tasksApi.remove(id)
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  const toggleStatus = async (id: string) => {
    const updated = await tasksApi.toggleStatus(id)
    setTasks(prev => prev.map(t => (t.id === updated.id ? updated : t)))
  }

  // Statistiques calculées côté client à partir des tâches déjà chargées
  // (le backend expose aussi GET /stats, calculé de la même façon côté serveur).
  const getStats = (): TaskStats => {
    const total = tasks.length
    const completed = tasks.filter(t => t.status === 'done').length
    const inProgress = tasks.filter(t => t.status === 'in_progress').length
    const now = new Date()
    const overdue = tasks.filter(t => t.dueDate && t.status !== 'done' && new Date(t.dueDate) < now).length
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0

    const byCategory = { work: 0, personal: 0, health: 0, learning: 0, other: 0 } as Record<Category, number>
    const byPriority = { low: 0, medium: 0, high: 0, urgent: 0 } as Record<Priority, number>
    tasks.forEach(t => { byCategory[t.category]++; byPriority[t.priority]++ })

    const days = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam']
    const weeklyActivity = Array.from({ length: 7 }).map((_, i) => {
      const date = new Date()
      date.setDate(date.getDate() - (6 - i))
      const count = tasks.filter(
        t => t.completedAt && new Date(t.completedAt).toDateString() === date.toDateString()
      ).length
      return { day: days[date.getDay()], count }
    })

    return { total, completed, inProgress, overdue, completionRate, byCategory, byPriority, weeklyActivity }
  }

  return (
    <TaskContext.Provider
      value={{ tasks, isLoading, error, addTask, updateTask, deleteTask, toggleStatus, getStats, refresh }}
    >
      {children}
    </TaskContext.Provider>
  )
}

export function useTaskContext() {
  const ctx = useContext(TaskContext)
  if (!ctx) throw new Error('useTaskContext must be used within TaskProvider')
  return ctx
}
