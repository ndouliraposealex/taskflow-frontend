import { api } from './client'
import { Task } from '../types'

export const tasksApi = {
  list: () => api.get<Task[]>('/tasks'),

  create: (task: Omit<Task, 'id' | 'createdAt'>) => api.post<Task>('/tasks', task),

  update: (id: string, task: Partial<Task>) => api.patch<Task>(`/tasks/${id}`, task),

  toggleStatus: (id: string) => api.patch<Task>(`/tasks/${id}/toggle`),

  remove: (id: string) => api.delete<void>(`/tasks/${id}`),
}
