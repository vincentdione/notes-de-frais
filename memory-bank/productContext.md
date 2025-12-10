# Product Context
 
This file provides a high-level overview of the project and the expected product that will be created. Initially it is based upon projectBrief.md (if provided) and all other available project-related information in the working directory. This file is intended to be updated as the project evolves, and should be used to inform all other modes of the project's goals and context.
2025-12-09 15:12:49 - Log of updates made will be appended as footnotes to the end of this file.

## Project Goal

Créer un monorepo NPM workspaces full-stack professionnel avec une infrastructure complète et fonctionnelle. Le projet doit être immédiatement opérationnel, compilable et testable, sans implémentation métier - uniquement l'infrastructure.

## Key Features

### Backend (NestJS)
- **Stack**: Node 20, TypeScript latest, NestJS latest, TypeORM v0.3, SQLite, Jest
- **Module Hello**: Controller, Service, Module avec endpoint GET /hello
- **Swagger STRICT**: Documentation complète avec @ApiTags, @ApiOperation, @ApiOkResponse, DTOs avec @ApiProperty
- **Database**: SQLite configuré avec TypeORM, entité HelloEntity (id + message)
- **Tests**: Unit tests (service, controller), E2E test /hello, test connexion SQLite

### Frontend (React 18 + Vite)
- **Stack**: React 18, Vite, TypeScript latest, Axios, Tailwind CSS
- **Accessibilité RGAA STRICT**: Alt sur images, ARIA roles, labels associés, couleurs AA, HTML sémantique
- **Hello World UI**: Page avec affichage "Hello World", appel Axios vers backend /hello, affichage dynamique, responsive mobile-first
- **Tests**: Jest avec test composant, test accessibilité (jest-axe), test Axios mock

### Shared
- **Types TypeScript partagés**: Interfaces communes (ex: IHelloResponse)
- **Compilation**: Vers dist pour réutilisation

### Qualité
- **ESLint**: Configuration stricte pour TS + React + Nest
- **NPM Workspaces**: Monorepo structure
- **Scripts**: dev, start:dev, test fonctionnels immédiatement

## Overall Architecture

```
Monorepo NPM Workspaces
├── shared/          → Types TypeScript partagés
├── backend/         → NestJS API (TypeORM + SQLite + Swagger)
└── frontend/        → React 18 + Vite + Tailwind + RGAA
```

**Communication**: Frontend (Axios) → Backend (NestJS REST API)
**Database**: SQLite avec TypeORM
**Testing**: Jest pour tous les packages
**Type Safety**: TypeScript strict sur toute la stack

---

2025-12-10 09:43:41 - Initialisation du projet monorepo full-stack professionnel