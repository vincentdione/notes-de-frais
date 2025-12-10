# Plan d'Architecture - Monorepo Full-Stack

## 📋 Vue d'ensemble

Ce document détaille l'architecture complète du monorepo NPM workspaces contenant un backend NestJS, un frontend React 18, et des types TypeScript partagés.

**Objectif**: Infrastructure professionnelle, immédiatement opérationnelle, compilable et testable.

---

## 📁 Structure Complète du Projet

```
root/
├── package.json                    # NPM workspaces root
├── tsconfig.json                   # TypeScript config de base
├── .eslintrc.js                    # ESLint config globale
├── .gitignore                      # Git ignore
├── README.md                       # Documentation projet
│
├── shared/                         # Types TypeScript partagés
│   ├── package.json
│   ├── tsconfig.json
│   └── src/
│       ├── index.ts
│       └── types/
│           ├── hello.types.ts
│           └── index.ts
│
├── backend/                        # NestJS API
│   ├── package.json
│   ├── nest-cli.json
│   ├── tsconfig.json
│   ├── tsconfig.build.json
│   ├── .eslintrc.js
│   ├── database.sqlite             # SQLite DB (généré)
│   ├── src/
│   │   ├── main.ts
│   │   ├── app.module.ts
│   │   ├── app.controller.ts
│   │   ├── app.service.ts
│   │   ├── hello/
│   │   │   ├── hello.module.ts
│   │   │   ├── hello.controller.ts
│   │   │   ├── hello.service.ts
│   │   │   ├── hello.controller.spec.ts
│   │   │   ├── hello.service.spec.ts
│   │   │   ├── dto/
│   │   │   │   └── hello-response.dto.ts
│   │   │   └── entities/
│   │   │       └── hello.entity.ts
│   │   └── config/
│   │       └── typeorm.config.ts
│   └── test/
│       ├── app.e2e-spec.ts
│       └── jest-e2e.json
│
└── frontend/                       # React 18 + Vite
    ├── package.json
    ├── tsconfig.json
    ├── tsconfig.node.json
    ├── vite.config.ts
    ├── index.html
    ├── .eslintrc.js
    ├── tailwind.config.js
    ├── postcss.config.js
    ├── public/
    │   └── vite.svg
    └── src/
        ├── main.tsx
        ├── App.tsx
        ├── App.test.tsx
        ├── index.css
        ├── vite-env.d.ts
        ├── components/
        │   ├── Hello/
        │   │   ├── Hello.tsx
        │   │   └── Hello.test.tsx
        │   └── index.ts
        ├── services/
        │   ├── api.ts
        │   └── hello.service.ts
        └── __tests__/
            └── setup.ts
```

---

## 🔧 Configuration Root

### package.json (root)

```json
{
  "name": "monorepo-fullstack",
  "version": "1.0.0",
  "private": true,
  "workspaces": [
    "shared",
    "backend",
    "frontend"
  ],
  "scripts": {
    "install:all": "npm install",
    "build:shared": "npm run build --workspace=shared",
    "build:backend": "npm run build --workspace=backend",
    "build:frontend": "npm run build --workspace=frontend",
    "build": "npm run build:shared && npm run build:backend && npm run build:frontend",
    "dev:backend": "npm run start:dev --workspace=backend",
    "dev:frontend": "npm run dev --workspace=frontend",
    "test:shared": "npm run test --workspace=shared",
    "test:backend": "npm run test --workspace=backend",
    "test:frontend": "npm run test --workspace=frontend",
    "test": "npm run test:shared && npm run test:backend && npm run test:frontend",
    "lint": "eslint . --ext .ts,.tsx"
  },
  "devDependencies": {
    "@typescript-eslint/eslint-plugin": "^6.0.0",
    "@typescript-eslint/parser": "^6.0.0",
    "eslint": "^8.0.0",
    "typescript": "^5.3.0"
  },
  "engines": {
    "node": ">=20.0.0",
    "npm": ">=10.0.0"
  }
}
```

### tsconfig.json (root)

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "lib": ["ES2022"],
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "moduleResolution": "node"
  }
}
```

### .eslintrc.js (root)

```javascript
module.exports = {
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaVersion: 2022,
    sourceType: 'module',
  },
  plugins: ['@typescript-eslint'],
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
  ],
  env: {
    node: true,
    es2022: true,
  },
  rules: {
    '@typescript-eslint/no-explicit-any': 'error',
    '@typescript-eslint/explicit-function-return-type': 'warn',
    '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    'no-console': ['warn', { allow: ['warn', 'error'] }],
  },
};
```

---

## 📦 SHARED Package

### package.json

```json
{
  "name": "@monorepo/shared",
  "version": "1.0.0",
  "main": "dist/index.js",
  "types": "dist/index.d.ts",
  "scripts": {
    "build": "tsc",
    "watch": "tsc --watch",
    "clean": "rm -rf dist"
  },
  "devDependencies": {
    "typescript": "^5.3.0"
  }
}
```

### tsconfig.json

```json
{
  "extends": "../tsconfig.json",
  "compilerOptions": {
    "outDir": "./dist",
    "rootDir": "./src",
    "composite": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

### src/types/hello.types.ts

```typescript
export interface IHelloResponse {
  message: string;
  timestamp?: Date;
}

export interface IHelloEntity {
  id: number;
  message: string;
  createdAt: Date;
}
```

### src/types/index.ts

```typescript
export * from './hello.types';
```

### src/index.ts

```typescript
export * from './types';
```

---

## 🛠️ BACKEND Package (NestJS)

### package.json

```json
{
  "name": "@monorepo/backend",
  "version": "1.0.0",
  "scripts": {
    "build": "nest build",
    "start": "nest start",
    "start:dev": "nest start --watch",
    "start:debug": "nest start --debug --watch",
    "start:prod": "node dist/main",
    "test": "jest",
    "test:watch": "jest --watch",
    "test:cov": "jest --coverage",
    "test:e2e": "jest --config ./test/jest-e2e.json"
  },
  "dependencies": {
    "@monorepo/shared": "*",
    "@nestjs/common": "^10.0.0",
    "@nestjs/core": "^10.0.0",
    "@nestjs/platform-express": "^10.0.0",
    "@nestjs/swagger": "^7.0.0",
    "@nestjs/typeorm": "^10.0.0",
    "reflect-metadata": "^0.1.13",
    "rxjs": "^7.8.0",
    "sqlite3": "^5.1.0",
    "typeorm": "^0.3.0"
  },
  "devDependencies": {
    "@nestjs/cli": "^10.0.0",
    "@nestjs/schematics": "^10.0.0",
    "@nestjs/testing": "^10.0.0",
    "@types/express": "^4.17.0",
    "@types/jest": "^29.5.0",
    "@types/node": "^20.0.0",
    "@types/supertest": "^2.0.0",
    "jest": "^29.5.0",
    "supertest": "^6.3.0",
    "ts-jest": "^29.1.0",
    "ts-loader": "^9.4.0",
    "ts-node": "^10.9.0",
    "tsconfig-paths": "^4.2.0",
    "typescript": "^5.3.0"
  }
}
```

### nest-cli.json

```json
{
  "$schema": "https://json.schemastore.org/nest-cli",
  "collection": "@nestjs/schematics",
  "sourceRoot": "src",
  "compilerOptions": {
    "deleteOutDir": true,
    "webpack": false
  }
}
```

### tsconfig.json

```json
{
  "extends": "../tsconfig.json",
  "compilerOptions": {
    "module": "commonjs",
    "declaration": true,
    "removeComments": true,
    "emitDecoratorMetadata": true,
    "experimentalDecorators": true,
    "allowSyntheticDefaultImports": true,
    "target": "ES2022",
    "sourceMap": true,
    "outDir": "./dist",
    "baseUrl": "./",
    "incremental": true,
    "skipLibCheck": true,
    "strictNullChecks": true,
    "noImplicitAny": true,
    "strictBindCallApply": true,
    "forceConsistentCasingInFileNames": true,
    "noFallthroughCasesInSwitch": true,
    "paths": {
      "@monorepo/shared": ["../shared/src"]
    }
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist", "test"]
}
```

### tsconfig.build.json

```json
{
  "extends": "./tsconfig.json",
  "exclude": ["node_modules", "test", "dist", "**/*spec.ts"]
}
```

### src/main.ts

```typescript
import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  
  // CORS pour le frontend
  app.enableCors({
    origin: 'http://localhost:5173',
    credentials: true,
  });

  // Configuration Swagger STRICT
  const config = new DocumentBuilder()
    .setTitle('Monorepo API')
    .setDescription('API Documentation - Hello World Example')
    .setVersion('1.0')
    .addTag('hello', 'Hello World endpoints')
    .build();
  
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(3000);
  console.log('🚀 Backend running on http://localhost:3000');
  console.log('📚 Swagger documentation: http://localhost:3000/api');
}

bootstrap();
```

### src/app.module.ts

```typescript
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { HelloModule } from './hello/hello.module';
import { typeOrmConfig } from './config/typeorm.config';

@Module({
  imports: [
    TypeOrmModule.forRoot(typeOrmConfig),
    HelloModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
```

### src/config/typeorm.config.ts

```typescript
import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { HelloEntity } from '../hello/entities/hello.entity';

export const typeOrmConfig: TypeOrmModuleOptions = {
  type: 'sqlite',
  database: 'database.sqlite',
  entities: [HelloEntity],
  synchronize: true, // À désactiver en production
  logging: true,
};
```

### src/hello/hello.module.ts

```typescript
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HelloController } from './hello.controller';
import { HelloService } from './hello.service';
import { HelloEntity } from './entities/hello.entity';

@Module({
  imports: [TypeOrmModule.forFeature([HelloEntity])],
  controllers: [HelloController],
  providers: [HelloService],
})
export class HelloModule {}
```

### src/hello/hello.controller.ts

```typescript
import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiOkResponse } from '@nestjs/swagger';
import { HelloService } from './hello.service';
import { HelloResponseDto } from './dto/hello-response.dto';

@ApiTags('hello')
@Controller('hello')
export class HelloController {
  constructor(private readonly helloService: HelloService) {}

  @Get()
  @ApiOperation({ 
    summary: 'Get Hello World message',
    description: 'Returns a simple Hello World message with timestamp'
  })
  @ApiOkResponse({ 
    description: 'Successfully retrieved Hello World message',
    type: HelloResponseDto
  })
  async getHello(): Promise<HelloResponseDto> {
    return this.helloService.getHello();
  }
}
```

### src/hello/hello.service.ts

```typescript
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { IHelloResponse } from '@monorepo/shared';
import { HelloEntity } from './entities/hello.entity';

@Injectable()
export class HelloService {
  constructor(
    @InjectRepository(HelloEntity)
    private readonly helloRepository: Repository<HelloEntity>,
  ) {}

  async getHello(): Promise<IHelloResponse> {
    // Créer une entrée dans la DB
    const entity = this.helloRepository.create({
      message: 'Hello World',
    });
    
    await this.helloRepository.save(entity);

    return {
      message: 'Hello World',
      timestamp: new Date(),
    };
  }
}
```

### src/hello/dto/hello-response.dto.ts

```typescript
import { ApiProperty } from '@nestjs/swagger';
import { IHelloResponse } from '@monorepo/shared';

export class HelloResponseDto implements IHelloResponse {
  @ApiProperty({
    description: 'The hello message',
    example: 'Hello World',
    required: true,
  })
  message: string;

  @ApiProperty({
    description: 'Timestamp of the response',
    example: '2025-12-10T09:00:00.000Z',
    required: false,
  })
  timestamp?: Date;
}
```

### src/hello/entities/hello.entity.ts

```typescript
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';
import { IHelloEntity } from '@monorepo/shared';

@Entity('hello')
export class HelloEntity implements IHelloEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  message: string;

  @CreateDateColumn()
  createdAt: Date;
}
```

### src/hello/hello.controller.spec.ts

```typescript
import { Test, TestingModule } from '@nestjs/testing';
import { HelloController } from './hello.controller';
import { HelloService } from './hello.service';

describe('HelloController', () => {
  let controller: HelloController;
  let service: HelloService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [HelloController],
      providers: [
        {
          provide: HelloService,
          useValue: {
            getHello: jest.fn().mockResolvedValue({
              message: 'Hello World',
              timestamp: new Date(),
            }),
          },
        },
      ],
    }).compile();

    controller = module.get<HelloController>(HelloController);
    service = module.get<HelloService>(HelloService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should return hello message', async () => {
    const result = await controller.getHello();
    expect(result.message).toBe('Hello World');
    expect(service.getHello).toHaveBeenCalled();
  });
});
```

### src/hello/hello.service.spec.ts

```typescript
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { HelloService } from './hello.service';
import { HelloEntity } from './entities/hello.entity';

describe('HelloService', () => {
  let service: HelloService;
  let repository: Repository<HelloEntity>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        HelloService,
        {
          provide: getRepositoryToken(HelloEntity),
          useValue: {
            create: jest.fn().mockReturnValue({ message: 'Hello World' }),
            save: jest.fn().mockResolvedValue({ id: 1, message: 'Hello World' }),
          },
        },
      ],
    }).compile();

    service = module.get<HelloService>(HelloService);
    repository = module.get<Repository<HelloEntity>>(getRepositoryToken(HelloEntity));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should return hello message', async () => {
    const result = await service.getHello();
    expect(result.message).toBe('Hello World');
    expect(result.timestamp).toBeDefined();
    expect(repository.create).toHaveBeenCalled();
    expect(repository.save).toHaveBeenCalled();
  });
});
```

### test/app.e2e-spec.ts

```typescript
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';

describe('AppController (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('/hello (GET)', () => {
    return request(app.getHttpServer())
      .get('/hello')
      .expect(200)
      .expect((res) => {
        expect(res.body.message).toBe('Hello World');
        expect(res.body.timestamp).toBeDefined();
      });
  });

  it('should have database connection', async () => {
    // Test simple de connexion DB
    const response = await request(app.getHttpServer()).get('/hello');
    expect(response.status).toBe(200);
  });
});
```

### test/jest-e2e.json

```json
{
  "moduleFileExtensions": ["js", "json", "ts"],
  "rootDir": ".",
  "testEnvironment": "node",
  "testRegex": ".e2e-spec.ts$",
  "transform": {
    "^.+\\.(t|j)s$": "ts-jest"
  }
}
```

---

## 🎨 FRONTEND Package (React 18 + Vite)

### package.json

```json
{
  "name": "@monorepo/frontend",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "test": "jest",
    "test:watch": "jest --watch",
    "lint": "eslint . --ext ts,tsx"
  },
  "dependencies": {
    "@monorepo/shared": "*",
    "axios": "^1.6.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  },
  "devDependencies": {
    "@testing-library/jest-dom": "^6.1.0",
    "@testing-library/react": "^14.1.0",
    "@testing-library/user-event": "^14.5.0",
    "@types/jest": "^29.5.0",
    "@types/react": "^18.2.0",
    "@types/react-dom": "^18.2.0",
    "@vitejs/plugin-react": "^4.2.0",
    "autoprefixer": "^10.4.0",
    "eslint": "^8.0.0",
    "eslint-plugin-jsx-a11y": "^6.8.0",
    "eslint-plugin-react": "^7.33.0",
    "eslint-plugin-react-hooks": "^4.6.0",
    "jest": "^29.7.0",
    "jest-axe": "^8.0.0",
    "jest-environment-jsdom": "^29.7.0",
    "postcss": "^8.4.0",
    "tailwindcss": "^3.4.0",
    "ts-jest": "^29.1.0",
    "typescript": "^5.3.0",
    "vite": "^5.0.0"
  }
}
```

### vite.config.ts

```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@monorepo/shared': path.resolve(__dirname, '../shared/src'),
    },
  },
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
});
```

### tsconfig.json

```json
{
  "extends": "../tsconfig.json",
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"],
      "@monorepo/shared": ["../shared/src"]
    }
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

### tsconfig.node.json

```json
{
  "compilerOptions": {
    "composite": true,
    "skipLibCheck": true,
    "module": "ESNext",
    "moduleResolution": "bundler",
    "allowSyntheticDefaultImports": true
  },
  "include": ["vite.config.ts"]
}
```

### tailwind.config.js

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Couleurs conformes WCAG AA
        primary: {
          DEFAULT: '#0066CC',
          dark: '#004C99',
        },
        secondary: {
          DEFAULT: '#6B7280',
          dark: '#4B5563',
        },
      },
    },
  },
  plugins: [],
}
```

### postcss.config.js

```javascript
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

### .eslintrc.js

```javascript
module.exports = {
  extends: [
    '../.eslintrc.js',
    'plugin:react/recommended',
    'plugin:react-hooks/recommended',
    'plugin:jsx-a11y/recommended',
  ],
  plugins: ['react', 'react-hooks', 'jsx-a11y'],
  settings: {
    react: {
      version: 'detect',
    },
  },
  rules: {
    'react/react-in-jsx-scope': 'off',
    'jsx-a11y/anchor-is-valid': 'error',
    'jsx-a11y/alt-text': 'error',
    'jsx-a11y/label-has-associated-control': 'error',
  },
};
```

### index.html

```html
<!doctype html>
<html lang="fr">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="Monorepo Full-Stack Application" />
    <title>Monorepo App</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

### src/main.tsx

```typescript
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
```

### src/index.css

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  font-family: Inter, system-ui, Avenir, Helvetica, Arial, sans-serif;
  line-height: 1.5;
  font-weight: 400;
}

body {
  margin: 0;
  min-height: 100vh;
}

#root {
  min-height: 100vh;
}
```

### src/App.tsx

```typescript
import React from 'react';
import { Hello } from './components/Hello/Hello';

function App(): React.ReactElement {
  return (
    <div className="min-h-screen bg-gray-50">
      <main role="main" className="container mx-auto px-4 py-8">
        <Hello />
      </main>
    </div>
  );
}

export default App;
```

### src/App.test.tsx

```typescript
import { render, screen } from '@testing-library/react';
import App from './App';

describe('App', () => {
  it('renders without crashing', () => {
    render(<App />);
    expect(screen.getByRole('main')).toBeInTheDocument();
  });
});
```

### src/components/Hello/Hello.tsx

```typescript
import React, { useEffect, useState } from 'react';
import { IHelloResponse } from '@monorepo/shared';
import { helloService } from '../../services/hello.service';

export const Hello: React.FC = () => {
  const [data, setData] = useState<IHelloResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchHello = async (): Promise<void> => {
      try {
        setLoading(true);
        const response = await helloService.getHello();
        setData(response);
        setError(null);
      } catch (err) {
        setError('Erreur lors de la récupération des données');
        console.error('Error fetching hello:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchHello();
  }, []);

  return (
    <div className="max-w-2xl mx-auto">
      <header className="text-center mb-8">
        <h1 className="text-4xl font-bold text-primary mb-2">
          Monorepo Full-Stack
        </h1>
        <p className="text-secondary">
          React 18 + NestJS + TypeScript
        </p>
      </header>

      <section 
        className="bg-white rounded-lg shadow-md p-6"
        aria-labelledby="hello-heading"
      >
        <h2 id="hello-heading" className="text-2xl font-semibold mb-4">
          Message du Backend
        </h2>

        {loading && (
          <div role="status" aria-live="polite">
            <p className="text-secondary">Chargement...</p>
          </div>
        )}

        {error && (
          <div 
            role="alert" 
            className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded"
          >
            {error}
          </div>
        )}

        {data && !loading && !