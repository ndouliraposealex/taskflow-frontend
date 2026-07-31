import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { cn } from '../../utils'

const NAV_LINKS = [
  { to: '/dashboard', label: 'Dashboard', icon: '⬡' },
  { to: '/dashboard/tasks', label: 'Tâches', icon: '◎' },
  { to: '/dashboard/stats', label: 'Statistiques', icon: '◈' },
]

export function Navbar() {
  const { pathname } = useLocation()
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => { logout(); navigate('/') }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-3 glass border-b border-white/5">
      <Link to="/" className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-lime-200 flex items-center justify-center">
          <span className="text-ink-900 font-display font-bold text-sm">TF</span>
        </div>
        <span className="font-display font-semibold text-white text-lg hidden sm:block">TaskFlow</span>
      </Link>

      {user && (
        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className={cn(
                'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-body transition-all duration-200',
                pathname === link.to
                  ? 'bg-lime-200/10 text-lime-200 border border-lime-200/20'
                  : 'text-ink-300 hover:text-white hover:bg-white/5'
              )}
            >
              <span className="text-base">{link.icon}</span>
              {link.label}
            </Link>
          ))}
        </nav>
      )}

      <div className="flex items-center gap-3">
        {user ? (
          <>
            <div className="hidden sm:flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-lime-200/20 border border-lime-200/30 flex items-center justify-center">
                <span className="text-lime-200 text-xs font-display font-bold">
                  {user.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                </span>
              </div>
              <span className="text-sm text-ink-300 font-body">{user.name.split(' ')[0]}</span>
            </div>
            <button
              onClick={handleLogout}
              className="text-ink-400 hover:text-coral-400 text-xs font-body transition-colors px-3 py-1.5 rounded-lg hover:bg-coral-400/10"
            >
              Déconnexion
            </button>
          </>
        ) : (
          <div className="flex items-center gap-2">
            <Link to="/auth/login" className="text-sm text-ink-300 hover:text-white font-body transition-colors px-3 py-1.5">
              Connexion
            </Link>
            <Link to="/auth/register" className="bg-lime-200 text-ink-900 text-sm font-body font-medium px-4 py-2 rounded-xl hover:bg-lime-100 transition-colors">
              S'inscrire
            </Link>
          </div>
        )}
      </div>
    </header>
  )
}

export function DashboardSidebar() {
  const { pathname } = useLocation()
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-60 glass border-r border-white/5 flex flex-col z-40 pt-16">
      <div className="p-4 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-lime-200/20 border border-lime-200/30 flex items-center justify-center">
            <span className="text-lime-200 font-display font-bold text-sm">
              {user?.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
            </span>
          </div>
          <div>
            <p className="text-sm font-display font-semibold text-white truncate max-w-[120px]">{user?.name}</p>
            <p className="text-xs text-ink-400 truncate max-w-[120px]">{user?.email}</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-3 space-y-1">
        {NAV_LINKS.map(link => (
          <Link
            key={link.to}
            to={link.to}
            className={cn(
              'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-body transition-all duration-200',
              pathname === link.to
                ? 'bg-lime-200/10 text-lime-200 border border-lime-200/20'
                : 'text-ink-400 hover:text-white hover:bg-white/5'
            )}
          >
            <span className="text-base">{link.icon}</span>
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="p-3 border-t border-white/5">
        <button
          onClick={() => { logout(); navigate('/') }}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-body text-ink-400 hover:text-coral-400 hover:bg-coral-400/10 transition-all duration-200"
        >
          <span>⏻</span>
          Déconnexion
        </button>
      </div>
    </aside>
  )
}
