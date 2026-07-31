import { useState, FormEvent } from 'react'
import { Task, Priority, Category, Status } from '../../types'
import { useTaskContext } from '../../context/TaskContext'
import { Modal, Input, Button, Select } from '../ui'

interface TaskFormProps {
  isOpen: boolean
  onClose: () => void
  editTask?: Task
}

const PRIORITY_OPTS = [
  { value: 'low', label: '🔵 Faible' },
  { value: 'medium', label: '🟢 Normale' },
  { value: 'high', label: '🟡 Haute' },
  { value: 'urgent', label: '🔴 Urgente' },
]

const CATEGORY_OPTS = [
  { value: 'work', label: '💼 Travail' },
  { value: 'personal', label: '🏠 Personnel' },
  { value: 'health', label: '🌿 Santé' },
  { value: 'learning', label: '📚 Apprentissage' },
  { value: 'other', label: '✦ Autre' },
]

const STATUS_OPTS = [
  { value: 'todo', label: '⬜ À faire' },
  { value: 'in_progress', label: '🔄 En cours' },
  { value: 'done', label: '✅ Terminée' },
]

export function TaskFormModal({ isOpen, onClose, editTask }: TaskFormProps) {
  const { addTask, updateTask } = useTaskContext()

  const [form, setForm] = useState({
    title: editTask?.title || '',
    description: editTask?.description || '',
    priority: editTask?.priority || 'medium' as Priority,
    category: editTask?.category || 'work' as Category,
    status: editTask?.status || 'todo' as Status,
    dueDate: editTask?.dueDate || '',
    tags: editTask?.tags?.join(', ') || '',
  })

  const [error, setError] = useState('')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!form.title.trim()) { setError('Le titre est requis'); return }

    const taskData = {
      title: form.title.trim(),
      description: form.description.trim() || undefined,
      priority: form.priority,
      category: form.category,
      status: form.status,
      dueDate: form.dueDate || undefined,
      tags: form.tags ? form.tags.split(',').map(t => t.trim()).filter(Boolean) : undefined,
    }

    if (editTask) {
      updateTask({ ...editTask, ...taskData })
    } else {
      addTask(taskData)
    }
    onClose()
  }

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }))

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={editTask ? 'Modifier la tâche' : 'Nouvelle tâche'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-ink-300 mb-1.5 uppercase tracking-wider">Titre *</label>
          <input
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-ink-500 text-sm focus:outline-none focus:border-lime-200/50 focus:ring-1 focus:ring-lime-200/20 transition-all"
            placeholder="Nom de la tâche..."
            value={form.title}
            onChange={set('title')}
            autoFocus
          />
          {error && <p className="mt-1 text-xs text-coral-400">{error}</p>}
        </div>

        <div>
          <label className="block text-xs font-medium text-ink-300 mb-1.5 uppercase tracking-wider">Description</label>
          <textarea
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-ink-500 text-sm focus:outline-none focus:border-lime-200/50 focus:ring-1 focus:ring-lime-200/20 transition-all resize-none"
            placeholder="Détails optionnels..."
            rows={2}
            value={form.description}
            onChange={set('description')}
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Select label="Priorité" options={PRIORITY_OPTS} value={form.priority} onChange={set('priority')} />
          <Select label="Catégorie" options={CATEGORY_OPTS} value={form.category} onChange={set('category')} />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Select label="Statut" options={STATUS_OPTS} value={form.status} onChange={set('status')} />
          <Input label="Date limite" type="date" value={form.dueDate} onChange={set('dueDate')} />
        </div>

        <Input label="Tags (séparés par des virgules)" placeholder="react, frontend, urgent" value={form.tags} onChange={set('tags')} />

        <div className="flex gap-3 pt-2">
          <Button type="button" variant="secondary" onClick={onClose} className="flex-1">Annuler</Button>
          <Button type="submit" variant="primary" className="flex-1">
            {editTask ? 'Sauvegarder' : 'Créer la tâche'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
