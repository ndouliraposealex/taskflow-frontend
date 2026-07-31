import { Priority, Category, Status } from '../types'

export const PRIORITY_CONFIG: Record<Priority, { label: string; color: string; bg: string; dot: string }> = {
  low:    { label: 'Faible',   color: 'text-ink-300',    bg: 'bg-ink-300/10',    dot: 'bg-ink-400' },
  medium: { label: 'Normale',  color: 'text-lime-200',   bg: 'bg-lime-200/10',   dot: 'bg-lime-200' },
  high:   { label: 'Haute',    color: 'text-amber-400',  bg: 'bg-amber-400/10',  dot: 'bg-amber-400' },
  urgent: { label: 'Urgente',  color: 'text-coral-400',  bg: 'bg-coral-400/10',  dot: 'bg-coral-400' },
}

export const CATEGORY_CONFIG: Record<Category, { label: string; icon: string; color: string; bg: string }> = {
  work:     { label: 'Travail',      icon: '💼', color: 'text-blue-400',   bg: 'bg-blue-400/10' },
  personal: { label: 'Personnel',    icon: '🏠', color: 'text-purple-400', bg: 'bg-purple-400/10' },
  health:   { label: 'Santé',        icon: '🌿', color: 'text-lime-300',   bg: 'bg-lime-300/10' },
  learning: { label: 'Apprentissage',icon: '📚', color: 'text-amber-400',  bg: 'bg-amber-400/10' },
  other:    { label: 'Autre',        icon: '✦',  color: 'text-ink-300',    bg: 'bg-ink-300/10' },
}

export const STATUS_CONFIG: Record<Status, { label: string; color: string; bg: string }> = {
  todo:        { label: 'À faire',    color: 'text-ink-300',   bg: 'bg-ink-300/10' },
  in_progress: { label: 'En cours',  color: 'text-lime-200',  bg: 'bg-lime-200/10' },
  done:        { label: 'Terminée',  color: 'text-green-400', bg: 'bg-green-400/10' },
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })
}

export function isOverdue(dueDate?: string): boolean {
  if (!dueDate) return false
  return new Date(dueDate) < new Date()
}

export function getDaysUntil(dueDate?: string): number | null {
  if (!dueDate) return null
  const diff = new Date(dueDate).getTime() - new Date().getTime()
  return Math.ceil(diff / (1000 * 60 * 60 * 24))
}

export function getGreeting(name: string): string {
  const hour = new Date().getHours()
  if (hour < 12) return `Bonjour, ${name.split(' ')[0]} ☀️`
  if (hour < 17) return `Bon après-midi, ${name.split(' ')[0]} 👋`
  return `Bonsoir, ${name.split(' ')[0]} 🌙`
}

export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ')
}
