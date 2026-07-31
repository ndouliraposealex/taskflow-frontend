import { useState, FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Input, Button } from '../components/ui'

type AuthMode = 'login' | 'register' | 'reset'

function AuthForm({ mode, onSwitch }: { mode: AuthMode; onSwitch: (m: AuthMode) => void }) {
  const { login, register, isLoading, authError } = useAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [resetSent, setResetSent] = useState(false)

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(f => ({ ...f, [k]: e.target.value }))
    setErrors(er => ({ ...er, [k]: '' }))
  }

  const validate = () => {
    const errs: Record<string, string> = {}
    if (mode === 'register' && !form.name.trim()) errs.name = 'Nom requis'
    if (!form.email.includes('@')) errs.email = 'Email invalide'
    if (mode !== 'reset') {
      if (form.password.length < 6) errs.password = 'Au moins 6 caractères'
      if (mode === 'register' && form.password !== form.confirm) errs.confirm = 'Les mots de passe ne correspondent pas'
    }
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    if (mode === 'reset') { setResetSent(true); return }

    let ok = false
    if (mode === 'login') ok = await login(form.email, form.password)
    else ok = await register(form.name, form.email, form.password)
    if (ok) navigate('/dashboard')
  }

  if (mode === 'reset' && resetSent) {
    return (
      <div className="text-center py-6">
        <div className="w-14 h-14 rounded-2xl bg-lime-200/10 border border-lime-200/20 flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl">✉</span>
        </div>
        <h3 className="font-display text-lg font-semibold text-white mb-2">Email envoyé !</h3>
        <p className="text-ink-400 text-sm font-body mb-6">Vérifiez votre boîte de réception pour le lien de réinitialisation.</p>
        <button onClick={() => { setResetSent(false); onSwitch('login') }} className="text-lime-200 text-sm hover:underline">
          ← Retour à la connexion
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {mode === 'register' && (
        <Input label="Nom complet" type="text" placeholder="Ibrahima Diallo" value={form.name} onChange={set('name')} error={errors.name} autoComplete="name" />
      )}
      <Input label="Adresse email" type="email" placeholder="vous@exemple.com" value={form.email} onChange={set('email')} error={errors.email} autoComplete="email" />
      {mode !== 'reset' && (
        <Input label="Mot de passe" type="password" placeholder="••••••••" value={form.password} onChange={set('password')} error={errors.password} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} />
      )}
      {mode === 'register' && (
        <Input label="Confirmer le mot de passe" type="password" placeholder="••••••••" value={form.confirm} onChange={set('confirm')} error={errors.confirm} autoComplete="new-password" />
      )}
      {mode === 'login' && (
        <div className="flex justify-end">
          <button type="button" onClick={() => onSwitch('reset')} className="text-xs text-ink-400 hover:text-lime-200 transition-colors">
            Mot de passe oublié ?
          </button>
        </div>
      )}
      {mode === 'reset' && (
        <p className="text-xs text-ink-400 font-body">Nous vous enverrons un lien pour réinitialiser votre mot de passe.</p>
      )}
      {authError && mode !== 'reset' && (
        <p className="text-coral-400 text-xs font-body -mt-2">{authError}</p>
      )}
      <Button type="submit" variant="primary" size="lg" isLoading={isLoading} className="w-full mt-2">
        {mode === 'login' ? 'Se connecter' : mode === 'register' ? 'Créer mon compte' : 'Envoyer le lien'}
      </Button>

      {mode !== 'reset' && (
        <>
          <div className="flex items-center gap-3 my-2">
            <div className="flex-1 h-px bg-white/10" />
            <span className="text-ink-500 text-xs font-body">ou</span>
            <div className="flex-1 h-px bg-white/10" />
          </div>
          <button
            type="button"
            className="w-full flex items-center justify-center gap-3 bg-white/5 border border-white/10 rounded-xl py-3 text-sm font-body text-ink-200 hover:bg-white/10 transition-all"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Continuer avec Google
          </button>
        </>
      )}
    </form>
  )
}

export function AuthPage() {
  const { mode: paramMode } = useParams<{ mode?: string }>()
  const navigate = useNavigate()
  const [mode, setMode] = useState<AuthMode>((paramMode as AuthMode) || 'login')

  const switchMode = (m: AuthMode) => {
    setMode(m)
    navigate(`/auth/${m}`, { replace: true })
  }

  const titles: Record<AuthMode, { title: string; sub: string }> = {
    login: { title: 'Bon retour !', sub: 'Connectez-vous à votre espace TaskFlow.' },
    register: { title: 'Commençons.', sub: 'Créez votre compte gratuit en quelques secondes.' },
    reset: { title: 'Réinitialisation', sub: 'Récupérez l\'accès à votre compte.' },
  }

  return (
    <div className="min-h-screen bg-ink-950 flex">
      {/* Left panel — branding */}
      <div className="hidden lg:flex lg:w-1/2 relative flex-col items-center justify-center p-12 bg-gradient-to-br from-ink-900 to-ink-950 border-r border-white/5">
        <div className="absolute inset-0 bg-grid-pattern" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-lime-200/5 blur-[80px]" />

        <div className="relative z-10 text-center">
          <Link to="/" className="flex items-center gap-3 justify-center mb-12">
            <div className="w-10 h-10 rounded-xl bg-lime-200 flex items-center justify-center">
              <span className="text-ink-900 font-display font-bold">TF</span>
            </div>
            <span className="font-display text-2xl font-bold text-white">TaskFlow</span>
          </Link>

          <h2 className="font-display text-4xl font-bold text-white mb-4 leading-tight">
            Maîtrisez votre<br /><span className="text-gradient">productivité.</span>
          </h2>
          <p className="text-ink-400 font-body max-w-xs mx-auto leading-relaxed mb-12">
            Des milliers de personnes utilisent TaskFlow pour accomplir plus chaque jour.
          </p>

          <div className="grid grid-cols-2 gap-3 max-w-xs mx-auto">
            {[['12k+', 'Utilisateurs'], ['98%', 'Satisfaction'], ['50k+', 'Tâches créées'], ['4.9★', 'Note moyenne']].map(([n, l]) => (
              <div key={l} className="glass rounded-xl p-4 text-center">
                <div className="font-display font-bold text-xl text-lime-200">{n}</div>
                <div className="text-ink-400 text-xs mt-1 font-body">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 sm:p-12">
        {/* Mobile logo */}
        <Link to="/" className="flex items-center gap-2 mb-8 lg:hidden">
          <div className="w-8 h-8 rounded-lg bg-lime-200 flex items-center justify-center">
            <span className="text-ink-900 font-display font-bold text-sm">TF</span>
          </div>
          <span className="font-display font-semibold text-white text-lg">TaskFlow</span>
        </Link>

        <div className="w-full max-w-md">
          {/* Mode tabs */}
          <div className="flex gap-1 bg-white/5 rounded-xl p-1 mb-8">
            {(['login', 'register', 'reset'] as AuthMode[]).map(m => (
              <button
                key={m}
                onClick={() => switchMode(m)}
                className={`flex-1 py-2 px-3 rounded-lg text-xs font-body font-medium transition-all duration-200 ${
                  mode === m ? 'bg-lime-200 text-ink-900' : 'text-ink-400 hover:text-white'
                }`}
              >
                {m === 'login' ? 'Connexion' : m === 'register' ? 'Inscription' : 'Réinitialisation'}
              </button>
            ))}
          </div>

          <div className="mb-6">
            <h1 className="font-display text-3xl font-bold text-white mb-1">{titles[mode].title}</h1>
            <p className="text-ink-400 text-sm font-body">{titles[mode].sub}</p>
          </div>

          <AuthForm mode={mode} onSwitch={switchMode} />

          <div className="mt-6 text-center">
            {mode === 'login' ? (
              <p className="text-sm text-ink-400 font-body">
                Pas encore de compte ?{' '}
                <button onClick={() => switchMode('register')} className="text-lime-200 hover:underline">S'inscrire</button>
              </p>
            ) : mode === 'register' ? (
              <p className="text-sm text-ink-400 font-body">
                Déjà inscrit ?{' '}
                <button onClick={() => switchMode('login')} className="text-lime-200 hover:underline">Se connecter</button>
              </p>
            ) : (
              <button onClick={() => switchMode('login')} className="text-sm text-ink-400 hover:text-white transition-colors">
                ← Retour à la connexion
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
