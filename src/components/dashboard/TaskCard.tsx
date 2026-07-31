import { Task } from '../../types'
import { Badge } from '../ui'
import { PRIORITY_CONFIG, CATEGORY_CONFIG, STATUS_CONFIG, formatDate, getDaysUntil, cn } from '../../utils'
import { useTaskContext } from '../../context/TaskContext'

interface TaskCardProps {
  task: Task
  onEdit?: (task: Task) => void
  compact?: boolean
}

export function TaskCard({ task, onEdit, compact = false }: TaskCardProps) {
  const { toggleStatus, deleteTask } = useTaskContext()
  const pCfg = PRIORITY_CONFIG[task.priority]
  const cCfg = CATEGORY_CONFIG[task.category]
  const sCfg = STATUS_CONFIG[task.status]
  const daysLeft = getDaysUntil(task.dueDate)
  const isDone = task.status === 'done'

  return (
    <div className={cn(
      'glass rounded-xl transition-all duration-200 group hover:border-white/10',
      compact ? 'p-3' : 'p-4',
      isDone && 'opacity-60'
    )}>
      <div className="flex items-start gap-3">
        {/* Checkbox */}
        <button
          onClick={() => toggleStatus(task.id)}
          className={cn(
            'flex-shrink-0 w-5 h-5 rounded-md border-2 flex items-center justify-center mt-0.5 transition-all duration-200',
            isDone ? 'bg-lime-200 border-lime-200' : 'border-white/20 hover:border-lime-200/50'
          )}
        >
          {isDone && <span className="text-ink-900 text-xs">✓</span>}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <p className={cn(
              'font-body text-sm font-medium leading-snug',
              isDone ? 'line-through text-ink-500' : 'text-ink-100'
            )}>
              {task.title}
            </p>
            {!compact && (
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
                {onEdit && (
                  <button onClick={() => onEdit(task)} className="text-ink-500 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-all">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                  </button>
                )}
                <button onClick={() => deleteTask(task.id)} className="text-ink-500 hover:text-coral-400 p-1 rounded-lg hover:bg-coral-400/10 transition-all">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                </button>
              </div>
            )}
          </div>

          {task.description && !compact && (
            <p className="text-ink-500 text-xs mt-1 font-body leading-relaxed">{task.description}</p>
          )}

          <div className="flex items-center flex-wrap gap-1.5 mt-2">
            <Badge className={cn('tag', pCfg.bg, pCfg.color)}>
              <span className={cn('w-1.5 h-1.5 rounded-full', pCfg.dot)} />
              {pCfg.label}
            </Badge>
            <Badge className={cn('tag', cCfg.bg, cCfg.color)}>
              {cCfg.icon} {cCfg.label}
            </Badge>
            {!isDone && (
              <Badge className={cn('tag', sCfg.bg, sCfg.color)}>{sCfg.label}</Badge>
            )}
            {task.dueDate && !isDone && (
              <Badge className={cn(
                'tag',
                daysLeft !== null && daysLeft < 0 ? 'bg-coral-400/10 text-coral-400' :
                daysLeft !== null && daysLeft <= 2 ? 'bg-amber-400/10 text-amber-400' :
                'bg-white/5 text-ink-400'
              )}>
                {daysLeft !== null && daysLeft < 0 ? `En retard ${Math.abs(daysLeft)}j` :
                 daysLeft === 0 ? 'Aujourd\'hui' :
                 daysLeft !== null ? `J-${daysLeft}` : formatDate(task.dueDate)}
              </Badge>
            )}
          </div>

          {task.tags && task.tags.length > 0 && !compact && (
            <div className="flex gap-1 mt-1.5 flex-wrap">
              {task.tags.map(tag => (
                <span key={tag} className="text-[10px] font-mono text-ink-500 bg-white/5 px-2 py-0.5 rounded-md">#{tag}</span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
