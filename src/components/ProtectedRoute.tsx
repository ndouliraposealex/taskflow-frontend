import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { ReactNode } from 'react'

export function ProtectedRoute({ children }: { children: ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth()

  // Le temps de vérifier un éventuel token déjà stocké (appel à /auth/me),
  // on évite de rediriger prématurément vers la page de connexion.
  if (isLoading) {
    return (
      <div className="min-h-screen bg-ink-950 flex items-center justify-center">
        <div className="text-ink-500 text-sm font-body">Chargement…</div>
      </div>
    )
  }

  if (!isAuthenticated) return <Navigate to="/auth/login" replace />
  return <>{children}</>
}
