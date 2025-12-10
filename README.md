# Monorepo Full-Stack - NestJS + React 18 + TypeScript

Monorepo professionnel utilisant NPM workspaces avec un backend NestJS, un frontend React 18, et des types TypeScript partagés.

## 🏗️ Structure du Projet

```
monorepo-fullstack/
├── shared/          # Types TypeScript partagés
├── backend/         # API NestJS avec TypeORM et SQLite
├── frontend/        # Application React 18 avec Vite et Tailwind
├── package.json     # Configuration NPM workspaces
└── README.md
```

## 📦 Technologies

### Backend
- **NestJS** - Framework Node.js progressif
- **TypeORM** - ORM pour TypeScript
- **SQLite** - Base de données légère
- **Swagger** - Documentation API stricte
- **Jest** - Tests unitaires et e2e

### Frontend
- **React 18** - Bibliothèque UI moderne
- **Vite** - Build tool ultra-rapide
- **Tailwind CSS** - Framework CSS utility-first
- **Axios** - Client HTTP
- **Jest + Testing Library** - Tests avec accessibilité
- **RGAA Strict** - Conformité accessibilité

### Shared
- **TypeScript** - Types partagés entre frontend et backend

## 🚀 Installation

```bash
# Installer toutes les dépendances du monorepo
npm install
```

## 💻 Développement

### Démarrer le Backend

```bash
# Depuis la racine
npm run start:dev

# Ou depuis le dossier backend
cd backend
npm run start:dev
```

Le backend sera disponible sur `http://localhost:3000`
La documentation Swagger sur `http://localhost:3000/api`

### Démarrer le Frontend

```bash
# Depuis la racine
npm run dev

# Ou depuis le dossier frontend
cd frontend
npm run dev
```

Le frontend sera disponible sur `http://localhost:5173`

## 🧪 Tests

### Tous les tests

```bash
npm test
```

### Tests Backend uniquement

```bash
cd backend
npm test              # Tests unitaires
npm run test:e2e      # Tests e2e
npm run test:cov      # Couverture de code
```

### Tests Frontend uniquement

```bash
cd frontend
npm test              # Tests unitaires
npm run test:coverage # Couverture de code
```

## 🏗️ Build

### Build complet

```bash
npm run build
```

### Build par package

```bash
# Shared
cd shared
npm run build

# Backend
cd backend
npm run build

# Frontend
cd frontend
npm run build
```

## 📝 Linting

```bash
# Lint tout le monorepo
npm run lint

# Lint par package
cd backend && npm run lint
cd frontend && npm run lint
```

## 🎯 Endpoints API

### GET /hello
Retourne un message "Hello World"

**Response:**
```json
{
  "message": "Hello World"
}
```

## ♿ Accessibilité (RGAA)

Le frontend respecte les normes RGAA strictes :
- ✅ Attributs ARIA appropriés
- ✅ Structure sémantique HTML
- ✅ Labels associés aux inputs
- ✅ Contraste de couleurs conforme AA
- ✅ Navigation au clavier
- ✅ Skip to main content
- ✅ Tests d'accessibilité automatisés (jest-axe)

## 📚 Documentation

- **Backend API:** `http://localhost:3000/api` (Swagger)
- **Types partagés:** Voir `shared/src/types/`

## 🔧 Configuration

### Variables d'environnement

#### Backend
- Port par défaut: `3000`
- Base de données: `database.sqlite` (créée automatiquement)

#### Frontend
- Port par défaut: `5173`
- API URL: `http://localhost:3000`

## 🎨 Tailwind CSS

Configuration personnalisée avec couleurs conformes WCAG AA :
- Primary: `#0066CC`
- Secondary: `#6B7280`

## 📋 Scripts Disponibles

### Racine
- `npm install` - Installer toutes les dépendances
- `npm run dev` - Démarrer le frontend
- `npm run start:dev` - Démarrer le backend
- `npm run build` - Build complet
- `npm test` - Lancer tous les tests
- `npm run lint` - Linter tout le code

### Backend
- `npm run start:dev` - Mode développement avec watch
- `npm run build` - Compiler TypeScript
- `npm test` - Tests unitaires
- `npm run test:e2e` - Tests end-to-end
- `npm run lint` - ESLint

### Frontend
- `npm run dev` - Serveur de développement Vite
- `npm run build` - Build de production
- `npm run preview` - Prévisualiser le build
- `npm test` - Tests Jest
- `npm run lint` - ESLint avec règles React et a11y

## 🔒 Qualité du Code

- **TypeScript strict mode** activé
- **ESLint** configuré pour TypeScript, React et NestJS
- **Tests** unitaires et e2e avec couverture
- **Accessibilité** testée automatiquement
- **Swagger** documentation stricte avec DTOs

## 📦 Workspaces NPM

Le projet utilise NPM workspaces pour gérer les dépendances partagées :
- Les packages peuvent se référencer entre eux via `@monorepo/*`
- Installation centralisée des dépendances
- Hoisting des dépendances communes

## 🎯 Prochaines Étapes

1. Installer les dépendances : `npm install`
2. Démarrer le backend : `npm run start:dev`
3. Démarrer le frontend : `npm run dev`
4. Visiter `http://localhost:5173`
5. Consulter la doc API : `http://localhost:3000/api`

## 📄 Licence

MIT
