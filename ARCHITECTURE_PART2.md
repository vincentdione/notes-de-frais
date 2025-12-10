# Plan d'Architecture - Partie 2 (Suite)

## 🎨 FRONTEND - Suite des fichiers

### src/components/Hello/Hello.tsx (suite)

```typescript
        {data && !loading && !error && (
          <div className="space-y-4">
            <div className="bg-green-50 border border-green-200 rounded p-4">
              <p className="text-lg font-medium text-green-900">
                {data.message}
              </p>
              {data.timestamp && (
                <p className="text-sm text-green-700 mt-2">
                  Reçu à: {new Date(data.timestamp).toLocaleString('fr-FR')}
                </p>
              )}
            </div>
            <p className="text-sm text-secondary">
              ✅ Connexion réussie avec le backend NestJS
            </p>
          </div>
        )}
      </section>
    </div>
  );
};
```

### src/components/Hello/Hello.test.tsx

```typescript
import { render, screen, waitFor } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { Hello } from './Hello';
import { helloService } from '../../services/hello.service';

expect.extend(toHaveNoViolations);

jest.mock('../../services/hello.service');

describe('Hello Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders without crashing', () => {
    (helloService.getHello as jest.Mock).mockResolvedValue({
      message: 'Hello World',
      timestamp: new Date(),
    });

    render(<Hello />);
    expect(screen.getByText('Monorepo Full-Stack')).toBeInTheDocument();
  });

  it('displays loading state initially', () => {
    (helloService.getHello as jest.Mock).mockImplementation(
      () => new Promise(() => {}), // Never resolves
    );

    render(<Hello />);
    expect(screen.getByText('Chargement...')).toBeInTheDocument();
  });

  it('displays hello message from backend', async () => {
    (helloService.getHello as jest.Mock).mockResolvedValue({
      message: 'Hello World',
      timestamp: new Date(),
    });

    render(<Hello />);

    await waitFor(() => {
      expect(screen.getByText('Hello World')).toBeInTheDocument();
    });
  });

  it('displays error message on failure', async () => {
    (helloService.getHello as jest.Mock).mockRejectedValue(
      new Error('Network error'),
    );

    render(<Hello />);

    await waitFor(() => {
      expect(
        screen.getByText('Erreur lors de la récupération des données'),
      ).toBeInTheDocument();
    });
  });

  it('should have no accessibility violations', async () => {
    (helloService.getHello as jest.Mock).mockResolvedValue({
      message: 'Hello World',
      timestamp: new Date(),
    });

    const { container } = render(<Hello />);

    await waitFor(() => {
      expect(screen.getByText('Hello World')).toBeInTheDocument();
    });

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
```

### src/components/index.ts

```typescript
export { Hello } from './Hello/Hello';
```

### src/services/api.ts

```typescript
import axios, { AxiosInstance } from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Intercepteur de requête
apiClient.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Intercepteur de réponse
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  },
);
```

### src/services/hello.service.ts

```typescript
import { IHelloResponse } from '@monorepo/shared';
import { apiClient } from './api';

class HelloService {
  async getHello(): Promise<IHelloResponse> {
    const response = await apiClient.get<IHelloResponse>('/hello');
    return response.data;
  }
}

export const helloService = new HelloService();
```

### src/vite-env.d.ts

```typescript
/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
```

### src/__tests__/setup.ts

```typescript
import '@testing-library/jest-dom';

// Configuration globale pour les tests
global.console = {
  ...console,
  error: jest.fn(),
  warn: jest.fn(),
};
```

### jest.config.js

```javascript
export default {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  roots: ['<rootDir>/src'],
  setupFilesAfterEnv: ['<rootDir>/src/__tests__/setup.ts'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
    '^@monorepo/shared$': '<rootDir>/../shared/src',
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
  },
  transform: {
    '^.+\\.tsx?$': ['ts-jest', {
      tsconfig: {
        jsx: 'react-jsx',
      },
    }],
  },
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/**/*.d.ts',
    '!src/main.tsx',
    '!src/vite-env.d.ts',
  ],
  testMatch: [
    '**/__tests__/**/*.test.{ts,tsx}',
    '**/*.test.{ts,tsx}',
  ],
};
```

---

## 📝 Fichiers Backend Additionnels

### backend/src/app.controller.ts

```typescript
import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { AppService } from './app.service';

@ApiTags('app')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @ApiOperation({ summary: 'Health check endpoint' })
  getHealth(): { status: string; message: string } {
    return this.appService.getHealth();
  }
}
```

### backend/src/app.service.ts

```typescript
import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHealth(): { status: string; message: string } {
    return {
      status: 'ok',
      message: 'Backend is running',
    };
  }
}
```

### backend/jest.config.js

```javascript
module.exports = {
  moduleFileExtensions: ['js', 'json', 'ts'],
  rootDir: 'src',
  testRegex: '.*\\.spec\\.ts$',
  transform: {
    '^.+\\.(t|j)s$': 'ts-jest',
  },
  collectCoverageFrom: [
    '**/*.(t|j)s',
  ],
  coverageDirectory: '../coverage',
  testEnvironment: 'node',
  moduleNameMapper: {
    '^@monorepo/shared$': '<rootDir>/../../shared/src',
  },
};
```

---

## 📄 Fichiers Root Additionnels

### .gitignore

```gitignore
# Dependencies
node_modules/
package-lock.json

# Build outputs
dist/
build/
*.tsbuildinfo

# Environment
.env
.env.local
.env.*.local

# IDE
.vscode/
.idea/
*.swp
*.swo
*~

# OS
.DS_Store
Thumbs.db

# Logs
logs/
*.log
npm-debug.log*

# Database
*.sqlite
*.db

# Coverage
coverage/
.nyc_output/

# Temporary
tmp/
temp/
```

### README.md

```markdown
# Monorepo Full-Stack

Monorepo professionnel avec NPM workspaces contenant un backend NestJS, un frontend React 18, et des types TypeScript partagés.

## 🏗️ Architecture

```
monorepo-fullstack/
├── shared/          # Types TypeScript partagés
├── backend/         # API NestJS (Node 20, TypeORM, SQLite, Swagger)
└── frontend/        # Application React 18 (Vite, Tailwind, RGAA)
```

## 🚀 Démarrage Rapide

### Prérequis

- Node.js >= 20.0.0
- npm >= 10.0.0

### Installation

```bash
# Installer toutes les dépendances
npm install
```

### Développement

```bash
# Terminal 1 - Backend (port 3000)
npm run dev:backend

# Terminal 2 - Frontend (port 5173)
npm run dev:frontend
```

### URLs

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000
- **Swagger Documentation**: http://localhost:3000/api

## 🧪 Tests

```bash
# Tous les tests
npm test

# Tests par package
npm run test:shared
npm run test:backend
npm run test:frontend

# Tests backend E2E
cd backend && npm run test:e2e
```

## 🏗️ Build

```bash
# Build complet
npm run build

# Build par package
npm run build:shared
npm run build:backend
npm run build:frontend
```

## 📦 Packages

### Shared

Types TypeScript partagés entre backend et frontend.

**Technologies**: TypeScript

### Backend

API REST avec NestJS.

**Technologies**: 
- NestJS 10
- TypeORM 0.3
- SQLite
- Swagger
- Jest

**Endpoints**:
- `GET /` - Health check
- `GET /hello` - Hello World avec DB

### Frontend

Application React avec interface accessible.

**Technologies**:
- React 18
- Vite 5
- TypeScript
- Tailwind CSS
- Axios
- Jest + Testing Library
- RGAA Strict

## 🎯 Fonctionnalités

### Backend
- ✅ Module Hello World complet
- ✅ Swagger documentation stricte
- ✅ TypeORM avec SQLite
- ✅ Tests unitaires et E2E
- ✅ CORS configuré

### Frontend
- ✅ Interface Hello World responsive
- ✅ Appel API vers backend
- ✅ Accessibilité RGAA stricte
- ✅ Tests avec jest-axe
- ✅ Tailwind CSS configuré

### Shared
- ✅ Interfaces TypeScript partagées
- ✅ Type safety complet

## 📋 Scripts Disponibles

### Root
- `npm install` - Installer toutes les dépendances
- `npm run build` - Build tous les packages
- `npm test` - Lancer tous les tests
- `npm run lint` - Linter tout le code

### Backend
- `npm run start:dev` - Démarrer en mode développement
- `npm run build` - Build le backend
- `npm test` - Tests unitaires
- `npm run test:e2e` - Tests E2E

### Frontend
- `npm run dev` - Démarrer Vite dev server
- `npm run build` - Build pour production
- `npm test` - Tests Jest
- `npm run lint` - ESLint

## 🔧 Configuration

### Variables d'environnement

Frontend (`.env`):
```env
VITE_API_URL=http://localhost:3000
```

## 📚 Documentation

- [Architecture détaillée](./ARCHITECTURE.md)
- [Swagger API](http://localhost:3000/api) (après démarrage du backend)

## ✅ Checklist de Qualité

- [x] TypeScript strict sur toute la stack
- [x] ESLint configuré (TS + React + Nest)
- [x] Tests unitaires (Jest)
- [x] Tests E2E (Supertest)
- [x] Tests accessibilité (jest-axe)
- [x] Swagger documentation complète
- [x] RGAA strict (ARIA, alt, labels, couleurs AA)
- [x] Responsive mobile-first
- [x] NPM workspaces
- [x] Node 20
- [x] Compilation immédiate

## 🎨 Standards

### TypeScript
- Mode strict activé
- Pas de `any` explicite
- Types partagés via `@monorepo/shared`

### Accessibilité
- ARIA roles appropriés
- Alt text obligatoire
- Labels associés aux inputs
- Couleurs conformes WCAG AA
- Structure HTML sémantique

### Tests
- Couverture minimale: 80%
- Tests unitaires pour services et composants
- Tests E2E pour endpoints critiques
- Tests d'accessibilité avec jest-axe

## 📄 Licence

MIT
```

---

## 🎯 Plan d'Implémentation

### Phase 1: Structure Root (5 fichiers)
1. `package.json` - Configuration NPM workspaces
2. `tsconfig.json` - Configuration TypeScript de base
3. `.eslintrc.js` - Configuration ESLint globale
4. `.gitignore` - Fichiers à ignorer
5. `README.md` - Documentation

### Phase 2: Package Shared (5 fichiers)
1. `shared/package.json`
2. `shared/tsconfig.json`
3. `shared/src/index.ts`
4. `shared/src/types/index.ts`
5. `shared/src/types/hello.types.ts`

### Phase 3: Package Backend (20 fichiers)
1. `backend/package.json`
2. `backend/nest-cli.json`
3. `backend/tsconfig.json`
4. `backend/tsconfig.build.json`
5. `backend/jest.config.js`
6. `backend/src/main.ts`
7. `backend/src/app.module.ts`
8. `backend/src/app.controller.ts`
9. `backend/src/app.service.ts`
10. `backend/src/config/typeorm.config.ts`
11. `backend/src/hello/hello.module.ts`
12. `backend/src/hello/hello.controller.ts`
13. `backend/src/hello/hello.service.ts`
14. `backend/src/hello/hello.controller.spec.ts`
15. `backend/src/hello/hello.service.spec.ts`
16. `backend/src/hello/dto/hello-response.dto.ts`
17. `backend/src/hello/entities/hello.entity.ts`
18. `backend/test/app.e2e-spec.ts`
19. `backend/test/jest-e2e.json`
20. `backend/.eslintrc.js`

### Phase 4: Package Frontend (20 fichiers)
1. `frontend/package.json`
2. `frontend/vite.config.ts`
3. `frontend/tsconfig.json`
4. `frontend/tsconfig.node.json`
5. `frontend/tailwind.config.js`
6. `frontend/postcss.config.js`
7. `frontend/jest.config.js`
8. `frontend/.eslintrc.js`
9. `frontend/index.html`
10. `frontend/src/main.tsx`
11. `frontend/src/App.tsx`
12. `frontend/src/App.test.tsx`
13. `frontend/src/index.css`
14. `frontend/src/vite-env.d.ts`
15. `frontend/src/components/index.ts`
16. `frontend/src/components/Hello/Hello.tsx`
17. `frontend/src/components/Hello/Hello.test.tsx`
18. `frontend/src/services/api.ts`
19. `frontend/src/services/hello.service.ts`
20. `frontend/src/__tests__/setup.ts`

### Phase 5: Installation et Vérification
1. `npm install` à la racine
2. `npm run build:shared`
3. `npm run build:backend`
4. `npm run build:frontend`
5. `npm test` (tous les tests)
6. `npm run dev:backend` (vérifier démarrage)
7. `npm run dev:frontend` (vérifier démarrage)
8. Tester l'endpoint `/hello` manuellement
9. Vérifier Swagger sur `/api`
10. Vérifier l'interface frontend

---

## 📊 Résumé des Technologies

### Backend Stack
- **Runtime**: Node.js 20
- **Framework**: NestJS 10
- **Language**: TypeScript 5.3
- **ORM**: TypeORM 0.3
- **Database**: SQLite
- **Documentation**: Swagger 7
- **Testing**: Jest 29 + Supertest
- **Validation**: class-validator, class-transformer

### Frontend Stack
- **Framework**: React 18.2
- **Build Tool**: Vite 5
- **Language**: TypeScript 5.3
- **Styling**: Tailwind CSS 3.4
- **HTTP Client**: Axios 1.6
- **Testing**: Jest 29 + Testing Library + jest-axe
- **Accessibility**: RGAA Strict (WCAG AA)

### Shared Stack
- **Language**: TypeScript 5.3
- **Purpose**: Type definitions partagées

### Quality Tools
- **Linting**: ESLint 8 + TypeScript ESLint 6
- **Type Checking**: TypeScript strict mode
- **Testing**: Jest avec couverture
- **Accessibility**: jest-axe, eslint-plugin-jsx-a11y

---

## 🔍 Points de Vérification

### ✅ Compilation
- [ ] `npm run build` réussit sans erreur
- [ ] Aucune erreur TypeScript
- [ ] Aucun warning ESLint bloquant

### ✅ Tests
- [ ] Tous les tests unitaires passent
- [ ] Tests E2E backend passent
- [ ] Tests accessibilité frontend passent
- [ ] Couverture de code > 80%

### ✅ Fonctionnalités
- [ ] Backend démarre sur port 3000
- [ ] Frontend démarre sur port 5173
- [ ] Endpoint `/hello` retourne "Hello World"
- [ ] Frontend affiche le message du backend
- [ ] Swagger accessible sur `/api`
- [ ] Base de données SQLite créée
- [ ] Entrées sauvegardées dans la DB

### ✅ Qualité
- [ ] TypeScript strict activé partout
- [ ] Pas de `any` explicite
- [ ] ARIA roles présents
- [ ] Alt text sur images
- [ ] Couleurs conformes WCAG AA
- [ ] Structure HTML sémantique
- [ ] Responsive mobile-first

---

## 🚀 Commandes de Démarrage

```bash
# Installation complète
npm install

# Build complet
npm run build

# Tests complets
npm test

# Démarrage développement
# Terminal 1
npm run dev:backend

# Terminal 2
npm run dev:frontend
```

---

## 📝 Notes Importantes

1. **NPM Workspaces**: Utilise `*` pour les dépendances locales
2. **TypeScript Paths**: Configurés pour résoudre `@monorepo/shared`
3. **CORS**: Backend configuré pour accepter `localhost:5173`
4. **Proxy Vite**: Frontend proxy `/api` vers `localhost:3000`
5. **SQLite**: Base de données créée automatiquement au démarrage
6. **Swagger**: Documentation auto-générée stricte
7. **RGAA**: Accessibilité stricte avec tests automatisés
8. **Jest**: Configuration séparée pour chaque package
9. **ESLint**: Règles strictes mais raisonnables
10. **Node 20**: Version minimale requise

---

## 🎓 Bonnes Pratiques Implémentées

### Architecture
- ✅ Séparation claire des responsabilités
- ✅ Types partagés pour éviter la duplication
- ✅ Modules NestJS bien structurés
- ✅ Composants React réutilisables

### Code Quality
- ✅ TypeScript strict mode
- ✅ ESLint avec règles strictes
- ✅ Tests automatisés
- ✅ Documentation inline

### Accessibilité
- ✅ ARIA landmarks
- ✅ Rôles sémantiques
- ✅ Alt text obligatoire
- ✅ Contraste couleurs AA
- ✅ Navigation clavier

### Performance
- ✅ Vite pour build rapide
- ✅ Code splitting automatique
- ✅ Tree shaking
- ✅ Lazy loading potentiel

### Sécurité
- ✅ CORS configuré
- ✅ Validation des données
- ✅ TypeScript pour type safety
- ✅ Pas de secrets en dur

---

**Total de fichiers à créer**: ~50 fichiers
**Temps estimé d'implémentation**: 2-3 heures
**Complexité**: Moyenne
**Prêt pour production**: Après ajout de variables d'environnement et configuration de production
