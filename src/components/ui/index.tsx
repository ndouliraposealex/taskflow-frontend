import { ReactNode, ButtonHTMLAttributes, InputHTMLAttributes, SelectHTMLAttributes, forwardRef } from 'react'
import { cn } from '../../utils'

// ─── Button ────────────────────────────────────────────────────────────────
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  isLoading?: boolean
  children: ReactNode
}

export function Button({ variant = 'primary', size = 'md', isLoading, children, className, disabled, ...props }: ButtonProps) {
  const base = 'inline-flex items-center justify-center gap-2 font-body font-medium rounded-xl transition-all duration-200 active:scale-95 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100'
  const variants = {
    primary: 'bg-lime-200 text-ink-900 hover:bg-lime-100 focus:ring-2 focus:ring-lime-200/50',
    secondary: 'bg-white/5 border border-white/10 text-ink-100 hover:bg-white/10 focus:ring-2 focus:ring-white/20',
    ghost: 'text-ink-300 hover:text-white hover:bg-white/5',
    danger: 'bg-coral-500/10 border border-coral-500/30 text-coral-400 hover:bg-coral-500/20',
  }
  const sizes = { sm: 'px-3 py-1.5 text-sm', md: 'px-5 py-2.5 text-sm', lg: 'px-7 py-3.5 text-base' }

  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && (
        <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      )}
      {children}
    </button>
  )
}

// ─── Input ─────────────────────────────────────────────────────────────────
interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  icon?: ReactNode
}

export const Input = forwardRef<HTMLInputElement, InputProps>(({ label, error, icon, className, ...props }, ref) => (
  <div className="w-full">
    {label && <label className="block text-xs font-medium text-ink-300 mb-1.5 uppercase tracking-wider">{label}</label>}
    <div className="relative">
      {icon && <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400">{icon}</div>}
      <input
        ref={ref}
        className={cn(
          'w-full bg-white/5 border rounded-xl px-4 py-3 text-white placeholder-ink-500 text-sm transition-all duration-200',
          'focus:outline-none focus:ring-1',
          error
            ? 'border-coral-500/50 focus:border-coral-400 focus:ring-coral-400/20'
            : 'border-white/10 focus:border-lime-200/50 focus:ring-lime-200/20',
          icon ? 'pl-10' : undefined,
          className
        )}
        {...props}
      />
    </div>
    {error && <p className="mt-1.5 text-xs text-coral-400">{error}</p>}
  </div>
))
Input.displayName = 'Input'

// ─── Select ────────────────────────────────────────────────────────────────
interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  options: { value: string; label: string }[]
}

export function Select({ label, options, className, ...props }: SelectProps) {
  return (
    <div className="w-full">
      {label && <label className="block text-xs font-medium text-ink-300 mb-1.5 uppercase tracking-wider">{label}</label>}
      <select
        className={cn(
          'w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm',
          'focus:outline-none focus:border-lime-200/50 focus:ring-1 focus:ring-lime-200/20',
          'transition-all duration-200 appearance-none cursor-pointer',
          className
        )}
        {...props}
      >
        {options.map(o => (
          <option key={o.value} value={o.value} className="bg-ink-800 text-white">{o.label}</option>
        ))}
      </select>
    </div>
  )
}

// ─── Badge ─────────────────────────────────────────────────────────────────
interface BadgeProps {
  children: ReactNode
  className?: string
  dot?: string
}

export function Badge({ children, className, dot }: BadgeProps) {
  return (
    <span className={cn('inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium', className)}>
      {dot && <span className={cn('w-1.5 h-1.5 rounded-full', dot)} />}
      {children}
    </span>
  )
}

// ─── Modal ─────────────────────────────────────────────────────────────────
interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  children: ReactNode
}

export function Modal({ isOpen, onClose, title, children }: ModalProps) {
  if (!isOpen) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-ink-950/80 backdrop-blur-sm" />
      <div
        className="relative z-10 glass rounded-2xl w-full max-w-md p-6 animate-fade-up"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-display text-lg font-semibold text-white">{title}</h3>
          <button onClick={onClose} className="text-ink-400 hover:text-white transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

// ─── Progress Ring ──────────────────────────────────────────────────────────
export function ProgressRing({ value, size = 80, stroke = 6, color = '#d9ff57' }: { value: number; size?: number; stroke?: number; color?: string }) {
  const r = (size - stroke) / 2
  const circ = 2 * Math.PI * r
  const offset = circ - (value / 100) * circ
  return (
    <svg width={size} height={size} className="-rotate-90">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={stroke} />
      <circle
        cx={size / 2} cy={size / 2} r={r} fill="none"
        stroke={color} strokeWidth={stroke}
        strokeDasharray={circ} strokeDashoffset={offset}
        strokeLinecap="round"
        style={{ transition: 'stroke-dashoffset 0.8s ease' }}
      />
    </svg>
  )
}

// ─── Toast ─────────────────────────────────────────────────────────────────
interface ToastProps { message: string; type?: 'success' | 'error' | 'info' }

export function Toast({ message, type = 'success' }: ToastProps) {
  const styles = {
    success: 'bg-lime-200/10 border-lime-200/30 text-lime-200',
    error: 'bg-coral-400/10 border-coral-400/30 text-coral-400',
    info: 'bg-blue-400/10 border-blue-400/30 text-blue-300',
  }
  return (
    <div className={cn('fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-xl border text-sm font-medium animate-fade-up', styles[type])}>
      <span>{type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ'}</span>
      {message}
    </div>
  )
}

// ─── Skeleton ──────────────────────────────────────────────────────────────
export function Skeleton({ className }: { className?: string }) {
  return <div className={cn('animate-pulse bg-white/5 rounded-lg', className)} />
}
