# TaskFlow 🗂️
> Application de gestion de tâches personnelles — Projet Dev Frontend 2025-2026

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)](https://typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-06B6D4?logo=tailwindcss)](https://tailwindcss.com)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite)](https://vitejs.dev)

## 🚀 Démo
> [Lien déployé sur Vercel](https://taskflow-votre-projet.vercel.app)

---

## 🔌 Connexion au backend (API REST NestJS)

Ce frontend consomme désormais une vraie API REST (voir le dossier `taskflow-backend/`
livré séparément — Examen Final API REST). L'authentification et les tâches ne sont
plus mockées : `AuthContext` et `TaskContext` appellent le backend via `src/api/`.

```bash
# 1. Copier la variable d'environnement
cp .env.example .env
# VITE_API_URL=http://localhost:3000/api (par défaut)

# 2. Démarrer le backend (dans un autre terminal, voir taskflow-backend/README.md)
cd ../taskflow-backend && npm install && npm run start:dev

# 3. Démarrer le frontend
npm run dev
```

Le token JWT est stocké dans `localStorage` (`taskflow_token`) et joint automatiquement
à chaque requête (`src/api/client.ts`). La météo affichée sur le tableau de bord
(`WeatherWidget`) provient de l'API externe **OpenWeather**, appelée via le backend
(qui protège la clé API et met les résultats en cache).

---

## 📁 Structure du projet

```
taskflow/
├── src/
│   ├── components/
│   │   ├── ui/               # Composants réutilisables (Button, Input, Modal...)
│   │   ├── layout/           # Navbar, Sidebar
│   │   ├── dashboard/        # TaskCard, TaskFormModal
│   │   └── ProtectedRoute.tsx
│   ├── context/
│   │   ├── AuthContext.tsx   # Gestion auth (login, register, logout)
│   │   └── TaskContext.tsx   # Gestion des tâches (CRUD + stats)
│   ├── pages/
│   │   ├── LandingPage.tsx
│   │   ├── AuthPage.tsx      # Login / Register / Reset
│   │   ├── DashboardPage.tsx
│   │   ├── TasksPage.tsx
│   │   └── StatsPage.tsx
│   ├── types/index.ts        # Types TypeScript
│   ├── utils/index.ts        # Helpers & config
│   ├── App.tsx               # Routing principal
│   ├── main.tsx
│   └── index.css             # Tailwind + styles globaux
├── public/
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── tsconfig.json
```

---

## ⚙️ Installation locale

```bash
# 1. Cloner le repo
git clone https://github.com/votre-username/taskflow.git
cd taskflow

# 2. Installer les dépendances
npm install

# 3. Lancer le serveur de développement
npm run dev

# 4. Build de production
npm run build
```

---

## 🌿 Workflow Git (Gitflow)

```bash
# Branches principales
main          # Production stable
develop       # Intégration

# Branches de fonctionnalités
feature/landing-page
feature/auth-pages
feature/dashboard
feature/tasks-crud
feature/statistics
```

### Exemple de workflow complet :
```bash
# Initialiser gitflow
git checkout -b develop
git push -u origin develop

# Créer une feature
git checkout -b feature/landing-page develop

# ... développement ...
git add .
git commit -m "feat: add hero section with animated background"
git commit -m "feat: add features grid and testimonials"

# Merger dans develop
git checkout develop
git merge --no-ff feature/landing-page
git push origin develop

# Release
git checkout -b release/1.0.0 develop
git checkout main
git merge --no-ff release/1.0.0
git tag -a v1.0.0 -m "Release v1.0.0"
git push origin main --tags
```

---

## 🚀 Déploiement sur Vercel

### Méthode 1 — Via interface Vercel (recommandée)
1. Aller sur [vercel.com](https://vercel.com) → New Project
2. Importer votre repo GitHub
3. Framework Preset : **Vite**
4. Build Command : `npm run build`
5. Output Directory : `dist`
6. Cliquer **Deploy**

### Méthode 2 — Via CLI
```bash
npm install -g vercel
vercel login
vercel --prod
```

### Déploiement sur Netlify
```bash
npm run build
# Drag & drop le dossier dist/ sur app.netlify.com/drop
```

---

## 🎨 Charte graphique

| Élément | Valeur |
|---------|--------|
| Police principale | Clash Display |
| Police corps | Satoshi |
| Police mono | JetBrains Mono |
| Couleur primaire | `#02020c` (Ink 950) |
| Couleur accent | `#d9ff57` (Lime 200) |
| Couleur danger | `#ff6b6b` (Coral) |
| Border radius | `12px` / `16px` / `20px` |

---

## 📋 Fonctionnalités

- ✅ Landing Page avec hero, features, témoignages, CTA
- ✅ Auth complète : Login / Inscription / Réinitialisation MDP
- ✅ Dashboard avec KPIs, tâches prioritaires, progression
- ✅ Gestion des tâches : CRUD complet
- ✅ Filtres par statut, priorité, catégorie
- ✅ Recherche en temps réel
- ✅ Statistiques avec graphiques (Bar, Pie, Line)
- ✅ Routes protégées (ProtectedRoute)
- ✅ Context API (AuthContext + TaskContext)
- ✅ TypeScript strict
- ✅ Responsive (mobile-first)
- ✅ Animations CSS

---

## 👨‍💻 Auteur

**[Votre Nom]** — Étudiant en Dev Web Frontend  
Module : Dev web frontend | Prof : M. SOUMARE | 2025-2026
