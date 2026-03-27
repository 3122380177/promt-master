# 📁 Project Structure

Complete overview of the project folder structure.

**Last Updated:** [DATE]  
**Total Files:** 80+ files  
**Total Folders:** 40+ folders

---

## 🌳 Complete Structure

```
project/
├── .agent/                          ← AI Agent System
│   ├── MASTER_RULES.md              ← Main orchestrator
│   ├── memory/
│   │   ├── current/                 ← Current state
│   │   │   ├── context.md
│   │   │   ├── task.md
│   │   │   └── pending-issues.md
│   │   ├── lessons/                 ← Lessons learned
│   │   │   ├── INDEX.md
│   │   │   ├── process.md
│   │   │   ├── build-errors.md
│   │   │   ├── architecture.md
│   │   │   ├── config.md
│   │   │   ├── performance.md
│   │   │   └── ui-ux.md
│   │   └── sessions/                ← Daily logs
│   │       ├── README.md
│   │       └── SESSION-TEMPLATE.md
│   ├── rules/                       ← Knowledge base
│   │   ├── 1_PROCESS/
│   │   │   ├── product.md
│   │   │   ├── release.md
│   │   │   └── workflow.md
│   │   ├── 2_TECH_CORE/
│   │   │   ├── api-contract.md
│   │   │   ├── architect.md
│   │   │   ├── database.md
│   │   │   ├── error-handling.md
│   │   │   ├── platform.md
│   │   │   └── shared-types.md
│   │   └── 3_QUALITY_GATE/
│   │       ├── git-convention.md
│   │       ├── performance.md
│   │       ├── security.md
│   │       ├── testing.md
│   │       ├── ui-ux.md
│   │       └── web-components.md
│   └── workflows/
│       ├── brainstorm.md
│       ├── kiro-spec-system.md
│       ├── multi-requirements.md
│       └── resume-work.md
│
├── apps/                            ← Applications
│   ├── web/                         ← Next.js Frontend (Port 3000)
│   │   ├── src/
│   │   │   ├── app/                 ← App Router pages
│   │   │   │   ├── layout.tsx
│   │   │   │   └── page.tsx
│   │   │   ├── components/          ← React components
│   │   │   │   ├── ui/              ← Shadcn/UI primitives
│   │   │   │   ├── common/          ← Shared components
│   │   │   │   └── layout/          ← Layout components
│   │   │   ├── features/            ← Feature modules
│   │   │   ├── lib/                 ← Utilities
│   │   │   │   └── utils.ts
│   │   │   ├── stores/              ← Zustand stores
│   │   │   ├── types/               ← TypeScript types
│   │   │   └── styles/              ← Global styles
│   │   │       └── globals.css
│   │   ├── public/                  ← Static assets
│   │   ├── .env.example
│   │   ├── .eslintrc.json
│   │   ├── .gitignore
│   │   ├── next.config.js
│   │   ├── package.json
│   │   ├── postcss.config.js
│   │   ├── README.md
│   │   ├── tailwind.config.js
│   │   └── tsconfig.json
│   │
│   └── api/                         ← NestJS Backend (Port 3001)
│       ├── src/
│       │   ├── modules/             ← Feature modules
│       │   ├── common/              ← Shared code
│       │   │   ├── decorators/
│       │   │   ├── filters/
│       │   │   ├── guards/
│       │   │   ├── interceptors/
│       │   │   └── pipes/
│       │   ├── config/              ← Configuration
│       │   ├── app.controller.ts
│       │   ├── app.module.ts
│       │   ├── app.service.ts
│       │   └── main.ts
│       ├── prisma/                  ← Database
│       │   ├── migrations/
│       │   └── schema.prisma
│       ├── .env.example
│       ├── .eslintrc.js
│       ├── .gitignore
│       ├── nest-cli.json
│       ├── package.json
│       ├── README.md
│       └── tsconfig.json
│
├── packages/                        ← Shared Packages
│   ├── types/                       ← Shared TypeScript types
│   │   └── README.md
│   └── utils/                       ← Shared utilities
│       └── README.md
│
├── docs_spec/                       ← Documentation
│   ├── adr/                         ← Architecture Decision Records
│   │   ├── 001-nextjs-nestjs-stack.md
│   │   └── ADR-TEMPLATE.md
│   ├── features/                    ← Feature Specifications
│   │   ├── DESIGN-TEMPLATE.md
│   │   ├── HANDOFF-TEMPLATE.md
│   │   ├── IMPLEMENTATION-PLAN-TEMPLATE.md
│   │   ├── SPECS-TEMPLATE.md
│   │   └── TEST-PLAN-TEMPLATE.md
│   ├── rfc/                         ← Request For Comments
│   │   └── RFC-TEMPLATE.md
│   ├── FEATURE_TEMPLATE.md
│   └── README.md
│
├── .gitignore                       ← Git ignore rules
├── CHANGELOG.md                     ← Version history
├── CHECKLIST.md                     ← Quick verification
├── LICENSE                          ← MIT License
├── PROJECT_SETUP.md                 ← Setup guide
├── PROJECT_STRUCTURE.md             ← This file
├── QUICK_START.md                   ← 5-minute guide
├── README.md                        ← Main documentation
├── SUMMARY.md                       ← Project summary
├── TECH_STACK.md                    ← Tech stack details
└── VALIDATION.md                    ← Validation report
```

---

## 📊 Statistics

### By Category

| Category | Files | Folders | Purpose |
|----------|-------|---------|---------|
| AI Agent | 30+ | 15+ | Agent configuration & memory |
| Frontend | 15+ | 10+ | Next.js application |
| Backend | 10+ | 8+ | NestJS API |
| Documentation | 20+ | 5+ | Specs, ADRs, RFCs |
| Shared | 2+ | 2+ | Types & utilities |
| Root | 10+ | - | Project documentation |

### By Type

| Type | Count | Examples |
|------|-------|----------|
| TypeScript | 10+ | .ts, .tsx files |
| Markdown | 50+ | Documentation |
| Config | 15+ | JSON, JS configs |
| CSS | 2+ | Tailwind, globals |

---

## 🎯 Key Directories

### Frontend (`apps/web/src/`)

**Purpose:** Next.js application with App Router

**Key Folders:**
- `app/` - Pages and routing
- `components/` - Reusable UI components
- `features/` - Feature-specific code
- `lib/` - Utility functions
- `stores/` - State management
- `types/` - TypeScript definitions
- `styles/` - Global styles

**Import Pattern:**
```typescript
import { Button } from '@/components/ui/button'
import { useAuth } from '@/features/auth/hooks'
```

---

### Backend (`apps/api/src/`)

**Purpose:** NestJS API with modular architecture

**Key Folders:**
- `modules/` - Feature modules
- `common/` - Shared utilities
- `config/` - Configuration

**Module Structure:**
```
modules/[module-name]/
├── dto/                    ← Data Transfer Objects
├── entities/               ← Database entities
├── [module].controller.ts  ← HTTP endpoints
├── [module].service.ts     ← Business logic
└── [module].module.ts      ← Module definition
```

---

### AI Agent (`.agent/`)

**Purpose:** AI assistant configuration and memory

**Key Folders:**
- `memory/current/` - Current project state
- `memory/lessons/` - Lessons learned
- `memory/sessions/` - Daily work logs
- `rules/` - Development guidelines
- `workflows/` - Process workflows

**Usage:**
```
AI reads context → Applies rules → Follows workflows
```

---

### Documentation (`docs_spec/`)

**Purpose:** Project documentation and specifications

**Key Folders:**
- `rfc/` - Architecture proposals
- `adr/` - Architecture decisions
- `features/` - Feature specifications

**Workflow:**
```
RFC → ADR → Feature Spec → Implementation
```

---

## 🔄 Development Workflow

### 1. Start Development

```bash
# Terminal 1 - Backend
cd apps/api
npm install
npm run start:dev

# Terminal 2 - Frontend
cd apps/web
npm install
npm run dev
```

### 2. Create New Feature

```bash
# Backend module
cd apps/api/src/modules
nest g module [module-name]
nest g controller [module-name]
nest g service [module-name]

# Frontend feature
cd apps/web/src/features
mkdir [feature-name]
```

### 3. Add Documentation

```bash
# Create feature spec
cd docs_spec/features
mkdir [feature-name]
# Copy templates and fill out
```

---

## 📝 File Naming Conventions

### Frontend

- **Components:** PascalCase (`Button.tsx`, `UserCard.tsx`)
- **Hooks:** camelCase with `use` prefix (`useAuth.ts`, `useUser.ts`)
- **Utils:** camelCase (`formatDate.ts`, `api.ts`)
- **Types:** PascalCase (`User.ts`, `ApiResponse.ts`)
- **Pages:** lowercase (`page.tsx`, `layout.tsx`)

### Backend

- **Controllers:** kebab-case with suffix (`user.controller.ts`)
- **Services:** kebab-case with suffix (`user.service.ts`)
- **Modules:** kebab-case with suffix (`user.module.ts`)
- **DTOs:** PascalCase with suffix (`CreateUserDto.ts`)
- **Entities:** PascalCase (`User.ts`, `Product.ts`)

### Documentation

- **RFCs:** `RFC-NNN-title.md`
- **ADRs:** `NNN-title.md`
- **Features:** `feature-name/` folder with templates

---

## 🚀 Adding New Components

### Frontend Component

```bash
# 1. Create component file
apps/web/src/components/common/MyComponent.tsx

# 2. Add to index (if needed)
apps/web/src/components/common/index.ts

# 3. Use in pages
import { MyComponent } from '@/components/common'
```

### Backend Module

```bash
# 1. Generate module
cd apps/api
nest g module modules/my-module
nest g controller modules/my-module
nest g service modules/my-module

# 2. Add to app.module.ts
import { MyModule } from './modules/my-module/my-module.module'
```

---

## 🔍 Finding Files

### By Feature

```bash
# Frontend feature
apps/web/src/features/[feature-name]/

# Backend module
apps/api/src/modules/[module-name]/
```

### By Type

```bash
# Components
apps/web/src/components/

# API endpoints
apps/api/src/modules/*/**.controller.ts

# Database models
apps/api/prisma/schema.prisma

# Documentation
docs_spec/features/[feature-name]/
```

---

## 📚 Related Documentation

- [PROJECT_SETUP.md](PROJECT_SETUP.md) - Setup instructions
- [TECH_STACK.md](TECH_STACK.md) - Technology details
- [README.md](README.md) - Project overview
- [apps/web/README.md](apps/web/README.md) - Frontend guide
- [apps/api/README.md](apps/api/README.md) - Backend guide

---

**Last Updated:** [DATE]  
**Version:** 1.0
