# Decision Log
 
This file records architectural and implementation decisions using a list format.
2025-12-09 15:13:17 - Log of updates made.

---

## [2025-12-10 09:48:57] Architecture Monorepo NPM Workspaces

**Decision**: Utiliser NPM Workspaces pour structurer le monorepo avec 3 packages: shared, backend, frontend.

**Rationale**:
- Gestion simplifiée avec NPM natif
- Partage de code TypeScript entre packages
- Installation unique à la racine
- Type safety garantie

**Implementation**: Structure root/ avec shared/, backend/, frontend/

---

## [2025-12-10 09:48:57] Backend NestJS + TypeORM + SQLite

**Decision**: Stack backend NestJS 10, TypeORM 0.3, SQLite, Swagger strict.

**Rationale**:
- NestJS: Framework enterprise-grade, architecture modulaire
- TypeORM: ORM mature avec decorators TypeScript
- SQLite: Simple, pas de setup externe
- Swagger: Documentation auto-générée stricte

**Implementation**: Module Hello avec Controller, Service, Entity, tests complets

---

## [2025-12-10 09:48:57] Frontend React 18 + Vite + Tailwind

**Decision**: Stack frontend React 18, Vite 5, TypeScript, Tailwind CSS, Axios.

**Rationale**:
- React 18: Framework moderne
- Vite: Build ultra-rapide
- Tailwind: Utility-first CSS
- Axios: Client HTTP robuste

**Implementation**: Composants React avec services, tests Jest + Testing Library

---

## [2025-12-10 09:48:57] Accessibilité RGAA Strict

**Decision**: Implémenter l'accessibilité RGAA stricte sur tout le frontend.

**Rationale**:
- Conformité légale RGAA
- Inclusivité pour tous les utilisateurs
- Tests automatisés avec jest-axe

**Implementation**: ARIA roles, alt text, labels, couleurs WCAG AA, tests accessibilité

---

## [2025-12-10 09:48:57] Tests Complets

**Decision**: Tests unitaires, E2E et accessibilité sur tous les packages.

**Rationale**:
- Qualité et confiance dans le code
- Détection précoce des bugs
- Documentation vivante

**Implementation**: Jest unitaires + Supertest E2E + jest-axe accessibilité