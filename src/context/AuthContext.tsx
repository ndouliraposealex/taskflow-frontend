import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { User, AuthState } from '../types'
import { authApi } from '../api/auth'
import { getToken, setToken, ApiError } from '../api/client'

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<boolean>
  register: (name: string, email: string, password: string) => Promise<boolean>
  logout: () => void
  authError: string | null
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    // true tant qu'on n'a pas vérifié un éventuel token existant (évite un flash de la page de login)
    isLoading: true,
  })
  const [authError, setAuthError] = useState<string | null>(null)

  // Au chargement de l'app : si un token JWT est déjà stocké, on vérifie
  // qu'il est toujours valide en le rejouant contre GET /auth/me.
  useEffect(() => {
    const token = getToken()
    if (!token) {
      setState(s => ({ ...s, isLoading: false }))
      return
    }
    authApi
      .me()
      .then(user => setState({ user, isAuthenticated: true, isLoading: false }))
      .catch(() => {
        setToken(null)
        setState({ user: null, isAuthenticated: false, isLoading: false })
      })
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    setAuthError(null)
    setState(s => ({ ...s, isLoading: true }))
    try {
      const { accessToken, user } = await authApi.login(email, password)
      setToken(accessToken)
      setState({ user, isAuthenticated: true, isLoading: false })
      return true
    } catch (err) {
      setAuthError(err instanceof ApiError ? err.message : 'Connexion impossible')
      setState(s => ({ ...s, isLoading: false }))
      return false
    }
  }

  const register = async (name: string, email: string, password: string): Promise<boolean> => {
    setAuthError(null)
    setState(s => ({ ...s, isLoading: true }))
    try {
      const { accessToken, user } = await authApi.register(name, email, password)
      setToken(accessToken)
      setState({ user, isAuthenticated: true, isLoading: false })
      return true
    } catch (err) {
      setAuthError(err instanceof ApiError ? err.message : 'Inscription impossible')
      setState(s => ({ ...s, isLoading: false }))
      return false
    }
  }

  const logout = () => {
    setToken(null)
    setState({ user: null, isAuthenticated: false, isLoading: false })
  }

  return (
    <AuthContext.Provider value={{ ...state, login, register, logout, authError }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
