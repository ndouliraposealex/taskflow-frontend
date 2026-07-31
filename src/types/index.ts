export type Priority = 'low' | 'medium' | 'high' | 'urgent'
export type Category = 'work' | 'personal' | 'health' | 'learning' | 'other'
export type Status = 'todo' | 'in_progress' | 'done'

export interface Task {
  id: string
  title: string
  description?: string
  priority: Priority
  category: Category
  status: Status
  dueDate?: string
  createdAt: string
  completedAt?: string
  tags?: string[]
}

export type UserRole = 'user' | 'admin'

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  joinedAt: string
  role?: UserRole
}

export interface TaskStats {
  total: number
  completed: number
  inProgress: number
  overdue: number
  completionRate: number
  byCategory: Record<Category, number>
  byPriority: Record<Priority, number>
  weeklyActivity: { day: string; count: number }[]
}

export interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
}

export type FilterType = 'all' | Status | Priority | Category
