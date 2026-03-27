# 🚀 Project Setup Guide

Complete setup guide for the Next.js + NestJS web application.

---

## 📋 Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- PostgreSQL database (local or hosted)
- Git
- Code editor (VS Code recommended)

---

## 🏗️ Project Structure

```
project/
├── .agent/                 ← AI Agent configuration
├── docs_spec/              ← Documentation
├── apps/
│   ├── web/                ← Next.js Frontend (Port 3000)
│   └── api/                ← NestJS Backend (Port 3001)
└── packages/               ← Shared code (optional)
```

---

## ⚡ Quick Setup

### 1. Clone and Install

```bash
# Clone repository
git clone [your-repo-url]
cd [project-name]

# Install dependencies for both apps
cd apps/web && npm install
cd ../api && npm install
```

### 2. Setup Environment Variables

**Backend (`apps/api/.env`):**
```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/dbname"

# JWT
JWT_SECRET="your-secret-key-here"
JWT_EXPIRES_IN="1h"
REFRESH_TOKEN_SECRET="your-refresh-secret-here"
REFRESH_TOKEN_EXPIRES_IN="7d"

# Server
PORT=3001
NODE_ENV=development

# CORS
CORS_ORIGIN="http://localhost:3000"
```

**Frontend (`apps/web/.env.local`):**
```env
# API URL
NEXT_PUBLIC_API_URL=http://localhost:3001

# Other configs
NEXT_PUBLIC_APP_NAME="Your App Name"
```

### 3. Setup Database

```bash
cd apps/api

# Generate Prisma client
npx prisma generate

# Run migrations
npx prisma migrate dev

# (Optional) Seed database
npx prisma db seed
```

### 4. Start Development Servers

**Terminal 1 - Backend:**
```bash
cd apps/api
npm run start:dev
```

**Terminal 2 - Frontend:**
```bash
cd apps/web
npm run dev
```

**Access:**
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001
- API Docs: http://localhost:3001/api (if Swagger enabled)

---

## 📦 Tech Stack Details

### Frontend (Next.js)

**Core:**
- Next.js 15 with App Router
- React 18
- TypeScript

**Styling:**
- Tailwind CSS
- Shadcn/UI components
- CSS Modules (optional)

**State Management:**
- Zustand (global state)
- TanStack Query (server state)
- React Hook Form (forms)

**Utilities:**
- Zod (validation)
- date-fns (dates)
- clsx (classnames)

### Backend (NestJS)

**Core:**
- NestJS framework
- TypeScript
- Node.js

**Database:**
- PostgreSQL
- Prisma ORM

**Authentication:**
- JWT tokens
- Refresh tokens
- Passport.js

**Utilities:**
- class-validator (validation)
- class-transformer (transformation)

---

## 🔧 Development Commands

### Backend (apps/api)

```bash
# Development
npm run start:dev          # Start with hot reload

# Build
npm run build              # Build for production
npm run start:prod         # Start production build

# Database
npx prisma studio          # Open Prisma Studio
npx prisma migrate dev     # Create migration
npx prisma generate        # Generate Prisma client

# Testing
npm run test               # Run unit tests
npm run test:e2e           # Run e2e tests
npm run test:cov           # Run with coverage

# Linting
npm run lint               # Run ESLint
npm run format             # Format with Prettier
```

### Frontend (apps/web)

```bash
# Development
npm run dev                # Start dev server

# Build
npm run build              # Build for production
npm run start              # Start production build

# Testing
npm run test               # Run tests
npm run test:watch         # Run tests in watch mode

# Linting
npm run lint               # Run ESLint
npm run format             # Format with Prettier

# Type checking
npm run type-check         # Check TypeScript types
```

---

## 🗂️ Folder Structure

### Frontend Structure

```
apps/web/src/
├── app/                    ← App Router pages
│   ├── (auth)/             ← Auth group
│   ├── (dashboard)/        ← Dashboard group
│   ├── layout.tsx          ← Root layout
│   └── page.tsx            ← Home page
│
├── components/             ← React components
│   ├── ui/                 ← Shadcn/UI primitives
│   ├── common/             ← Shared components
│   └── layout/             ← Layout components
│
├── features/               ← Feature modules
│   └── [feature-name]/
│       ├── components/     ← Feature components
│       ├── hooks/          ← Feature hooks
│       ├── api/            ← API calls
│       └── types/          ← Feature types
│
├── lib/                    ← Utilities
│   ├── api.ts              ← API client
│   ├── utils.ts            ← Helper functions
│   └── constants.ts        ← Constants
│
├── stores/                 ← Zustand stores
├── types/                  ← TypeScript types
└── styles/                 ← Global styles
```

### Backend Structure

```
apps/api/src/
├── modules/                ← Feature modules
│   └── [module-name]/
│       ├── dto/            ← Data Transfer Objects
│       ├── entities/       ← Database entities
│       ├── [module].controller.ts
│       ├── [module].service.ts
│       └── [module].module.ts
│
├── common/                 ← Shared code
│   ├── decorators/         ← Custom decorators
│   ├── filters/            ← Exception filters
│   ├── guards/             ← Auth guards
│   ├── interceptors/       ← Interceptors
│   └── pipes/              ← Validation pipes
│
├── config/                 ← Configuration
│   └── configuration.ts    ← App config
│
├── prisma/                 ← Prisma schema
│   ├── schema.prisma       ← Database schema
│   └── migrations/         ← Migrations
│
└── main.ts                 ← Entry point
```

---

## 🔐 Environment Setup

### Development

1. Copy `.env.example` to `.env` in both apps
2. Update database credentials
3. Generate JWT secrets: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`
4. Update CORS origin if needed

### Production

1. Use environment variables from hosting platform
2. Never commit `.env` files
3. Use strong JWT secrets
4. Enable HTTPS
5. Configure proper CORS origins

---

## 🧪 Testing

### Backend Tests

```bash
cd apps/api

# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Coverage
npm run test:cov
```

### Frontend Tests

```bash
cd apps/web

# Component tests
npm run test

# E2E tests (if configured)
npm run test:e2e
```

---

## 🚀 Deployment

### Backend Deployment

**Options:**
- Railway
- Render
- Heroku
- AWS/GCP/Azure
- DigitalOcean

**Steps:**
1. Build: `npm run build`
2. Set environment variables
3. Run migrations: `npx prisma migrate deploy`
4. Start: `npm run start:prod`

### Frontend Deployment

**Options:**
- Vercel (recommended for Next.js)
- Netlify
- AWS Amplify
- Railway

**Steps:**
1. Connect repository
2. Set environment variables
3. Deploy (automatic on push)

---

## 🔄 Future Separation Plan

When ready to separate web and api:

### Step 1: Create New Repositories

```bash
# Create two new repos
mkdir project-web
mkdir project-api

# Move code
cp -r apps/web/* project-web/
cp -r apps/api/* project-api/

# Copy shared configs
cp .gitignore project-web/
cp .gitignore project-api/
```

### Step 2: Update Configurations

**Web:**
- Update `NEXT_PUBLIC_API_URL` to production API URL
- Update package.json
- Setup deployment

**API:**
- Update CORS origins
- Update package.json
- Setup deployment

### Step 3: Shared Types (Optional)

If needed, create a shared types package:
```bash
npm create @types/shared-types
```

---

## 🆘 Troubleshooting

### Port Already in Use

```bash
# Kill process on port 3000
npx kill-port 3000

# Kill process on port 3001
npx kill-port 3001
```

### Database Connection Issues

1. Check PostgreSQL is running
2. Verify DATABASE_URL in .env
3. Check database credentials
4. Ensure database exists

### Prisma Issues

```bash
# Reset database (WARNING: deletes all data)
npx prisma migrate reset

# Regenerate client
npx prisma generate
```

### CORS Issues

1. Check CORS_ORIGIN in backend .env
2. Verify NEXT_PUBLIC_API_URL in frontend .env
3. Ensure backend is running on correct port

---

## 📚 Additional Resources

- [Next.js Docs](https://nextjs.org/docs)
- [NestJS Docs](https://docs.nestjs.com)
- [Prisma Docs](https://www.prisma.io/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Shadcn/UI Docs](https://ui.shadcn.com)

---

**Last Updated:** [DATE]  
**Version:** 1.0
