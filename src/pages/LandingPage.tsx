import { Link } from 'react-router-dom'
import { Navbar } from '../components/layout/Navbar'

const FEATURES = [
  { icon: '⬡', title: 'Priorités intelligentes', desc: 'Catégorisez chaque tâche selon son urgence et suivez ce qui compte vraiment.', color: 'text-lime-200 bg-lime-200/10 border-lime-200/20' },
  { icon: '◈', title: 'Statistiques en temps réel', desc: 'Visualisez votre productivité avec des graphiques clairs et des métriques actionnables.', color: 'text-blue-400 bg-blue-400/10 border-blue-400/20' },
  { icon: '◎', title: 'Filtres & recherche', desc: 'Retrouvez n\'importe quelle tâche en un instant grâce aux filtres avancés.', color: 'text-purple-400 bg-purple-400/10 border-purple-400/20' },
  { icon: '✦', title: 'Interface minimaliste', desc: 'Un design épuré qui disparaît pour vous laisser vous concentrer sur l\'essentiel.', color: 'text-amber-400 bg-amber-400/10 border-amber-400/20' },
]

const STEPS = [
  { n: '01', title: 'Créez votre compte', desc: 'Inscription gratuite en 30 secondes, sans carte bancaire.' },
  { n: '02', title: 'Ajoutez vos tâches', desc: 'Capturez tout ce que vous devez faire, organisé par projet.' },
  { n: '03', title: 'Mesurez vos progrès', desc: 'Suivez votre productivité et célébrez chaque accomplissement.' },
]

const TESTIMONIALS = [
  { name: 'Fatou Diop', role: 'Designer UX', text: 'TaskFlow a révolutionné ma façon de travailler. Je suis 3× plus productive.', init: 'FD' },
  { name: 'Moussa Sarr', role: 'Dev Frontend', text: 'L\'interface est sublime et la gestion des priorités est exactement ce dont j\'avais besoin.', init: 'MS' },
  { name: 'Aminata Ba', role: 'Chef de projet', text: 'Enfin un outil de gestion de tâches qui ne me donne pas envie de fermer l\'onglet.', init: 'AB' },
]

const TICKER_ITEMS = ['✦ Productivité', '⬡ Focus', '◎ Organisation', '◈ Clarté', '✦ Progression', '⬡ Équilibre', '◎ Résultats', '◈ Croissance']

export function LandingPage() {
  return (
    <div className="min-h-screen bg-ink-950 overflow-x-hidden">
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 pt-20 pb-16">
        {/* Background effects */}
        <div className="absolute inset-0 bg-grid-pattern opacity-100" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-lime-200/5 blur-[120px] pointer-events-none" />
        <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] rounded-full bg-blue-600/5 blur-[80px] pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-lime-200/5 border border-lime-200/20 text-lime-200 text-xs font-mono mb-8 animate-fade-up">
            <span className="w-1.5 h-1.5 rounded-full bg-lime-200 animate-pulse-slow" />
            v1.0 — Disponible maintenant
          </div>

          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold leading-[1.05] mb-6 animate-fade-up stagger-1">
            <span className="text-white">Votre productivité,</span>
            <br />
            <span className="text-gradient">réinventée.</span>
          </h1>

          <p className="text-ink-300 text-lg sm:text-xl max-w-xl mx-auto mb-10 leading-relaxed font-body animate-fade-up stagger-2">
            TaskFlow est l'application de gestion de tâches qui s'adapte à votre rythme. Capturez, organisez et accomplissez — sans friction.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 animate-fade-up stagger-3">
            <Link
              to="/auth/register"
              className="btn-primary text-base px-8 py-4 w-full sm:w-auto"
            >
              Démarrer gratuitement →
            </Link>
            <Link
              to="/auth/login"
              className="btn-secondary text-base px-8 py-4 w-full sm:w-auto"
            >
              Voir la démo
            </Link>
          </div>

          <p className="mt-6 text-ink-500 text-sm font-body animate-fade-up stagger-4">
            Aucune carte bancaire requise · Gratuit pour toujours
          </p>
        </div>

        {/* Floating dashboard preview */}
        <div className="relative z-10 mt-16 w-full max-w-3xl mx-auto animate-float">
          <div className="glass rounded-2xl border border-white/10 p-4 shadow-2xl">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-coral-500/60" />
              <div className="w-3 h-3 rounded-full bg-amber-400/60" />
              <div className="w-3 h-3 rounded-full bg-lime-200/60" />
              <div className="flex-1 h-6 bg-white/5 rounded ml-4 flex items-center px-3">
                <span className="text-ink-500 text-xs font-mono">taskflow.app/dashboard</span>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-3 mb-4">
              {[['12', 'Tâches', '#d9ff57'], ['8', 'En cours', '#60a5fa'], ['4', 'Terminées', '#4ade80'], ['2', 'Urgentes', '#f87171']].map(([n, l, c]) => (
                <div key={l} className="bg-white/5 rounded-xl p-3">
                  <div className="font-display font-bold text-xl" style={{ color: c }}>{n}</div>
                  <div className="text-ink-400 text-xs mt-1">{l}</div>
                </div>
              ))}
            </div>
            <div className="space-y-2">
              {['Finaliser le rapport mensuel', 'Réviser module React TypeScript', 'Déployer sur Vercel'].map((t, i) => (
                <div key={t} className="flex items-center gap-3 bg-white/3 rounded-lg px-3 py-2">
                  <div className={`w-4 h-4 rounded flex-shrink-0 ${i === 2 ? 'bg-lime-200/20 border border-lime-200/50' : 'border border-white/20'}`}>
                    {i === 2 && <span className="text-lime-200 text-[10px] flex items-center justify-center h-full">✓</span>}
                  </div>
                  <span className={`text-sm font-body flex-1 ${i === 2 ? 'text-ink-500 line-through' : 'text-ink-200'}`}>{t}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${i === 0 ? 'bg-coral-400/10 text-coral-400' : 'bg-lime-200/10 text-lime-200'}`}>
                    {i === 0 ? 'Urgent' : 'Normal'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Ticker */}
      <div className="py-4 border-y border-white/5 bg-white/2 overflow-hidden">
        <div className="flex animate-ticker whitespace-nowrap">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <span key={i} className="text-ink-400 text-sm font-mono mx-8">{item}</span>
          ))}
        </div>
      </div>

      {/* Features */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-lime-200 text-xs font-mono uppercase tracking-[0.2em] mb-4">Fonctionnalités</p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">
              Tout ce qu'il vous faut,<br />rien de superflu.
            </h2>
            <p className="text-ink-300 max-w-lg mx-auto font-body">
              Conçu pour les personnes qui valorisent leur temps et leur attention.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {FEATURES.map((f, i) => (
              <div key={f.title} className={`glass rounded-2xl p-6 hover:border-white/10 transition-all duration-300 hover:-translate-y-1 group animate-fade-up stagger-${i + 1}`}>
                <div className={`w-10 h-10 rounded-xl border flex items-center justify-center text-lg mb-4 ${f.color}`}>
                  {f.icon}
                </div>
                <h3 className="font-display text-lg font-semibold text-white mb-2">{f.title}</h3>
                <p className="text-ink-400 text-sm font-body leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 px-4 bg-white/2">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-lime-200 text-xs font-mono uppercase tracking-[0.2em] mb-4">Comment ça marche</p>
            <h2 className="font-display text-4xl font-bold text-white">Opérationnel en 3 minutes.</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STEPS.map((s, i) => (
              <div key={s.n} className="relative glass rounded-2xl p-6">
                <div className="font-mono text-4xl font-bold text-white/5 mb-4">{s.n}</div>
                <h3 className="font-display text-lg font-semibold text-white mb-2">{s.title}</h3>
                <p className="text-ink-400 text-sm font-body">{s.desc}</p>
                {i < 2 && (
                  <div className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 text-ink-600 text-xl z-10">→</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-lime-200 text-xs font-mono uppercase tracking-[0.2em] mb-4">Témoignages</p>
            <h2 className="font-display text-4xl font-bold text-white">Ils adorent TaskFlow.</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {TESTIMONIALS.map(t => (
              <div key={t.name} className="glass rounded-2xl p-6 flex flex-col gap-4">
                <p className="text-ink-200 text-sm font-body leading-relaxed flex-1">"{t.text}"</p>
                <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                  <div className="w-9 h-9 rounded-full bg-lime-200/20 border border-lime-200/30 flex items-center justify-center">
                    <span className="text-lime-200 text-xs font-display font-bold">{t.init}</span>
                  </div>
                  <div>
                    <p className="text-sm font-display font-semibold text-white">{t.name}</p>
                    <p className="text-xs text-ink-400">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="glass neon-border rounded-3xl p-12">
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">
              Prêt à reprendre<br /><span className="text-gradient">le contrôle ?</span>
            </h2>
            <p className="text-ink-300 font-body mb-8">
              Rejoignez des milliers d'utilisateurs qui font confiance à TaskFlow pour gérer leur quotidien.
            </p>
            <Link to="/auth/register" className="btn-primary text-base px-10 py-4 inline-block">
              Commencer gratuitement →
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 px-4">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-lime-200 flex items-center justify-center">
              <span className="text-ink-900 font-display font-bold text-xs">TF</span>
            </div>
            <span className="font-display font-semibold text-white">TaskFlow</span>
          </div>
          <p className="text-ink-500 text-sm font-body">
            © 2025 TaskFlow · Projet Dev Frontend · M. SOUMARE
          </p>
          <div className="flex gap-4">
            <Link to="/auth/login" className="text-ink-400 hover:text-white text-sm transition-colors">Connexion</Link>
            <Link to="/auth/register" className="text-ink-400 hover:text-white text-sm transition-colors">Inscription</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
