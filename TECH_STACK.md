# 🏗️ Tech Stack Overview

Complete overview of the technology stack for this web application.

---

## 📊 Stack Summary

| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| **Frontend** | Next.js | 15.x | React framework with SSR |
| **Backend** | NestJS | 10.x | Node.js framework |
| **Database** | PostgreSQL | 15.x | Relational database |
| **ORM** | Prisma | 5.x | Type-safe database client |
| **Styling** | Tailwind CSS | 3.x | Utility-first CSS |
| **UI Components** | Shadcn/UI | Latest | Accessible components |
| **State Management** | Zustand | 4.x | Global state |
| **Server State** | TanStack Query | 5.x | API state management |
| **Forms** | React Hook Form | 7.x | Form handling |
| **Validation** | Zod | 3.x | Schema validation |
| **Auth** | JWT | - | Authentication |

---

## 🎨 Frontend Stack

### Core Framework

**Next.js 15**
- App Router for modern routing
- Server Components for better performance
- Built-in optimization (images, fonts, scripts)
- API routes for backend integration
- TypeScript support

### Styling

**Tailwind CSS**
- Utility-first CSS framework
- JIT compiler for optimal bundle size
- Custom design system support
- Dark mode support

**Shadcn/UI**
- Accessible component library
- Built on Radix UI primitives
- Customizable with Tailwind
- Copy-paste components (not npm package)

### State Management

**Zustand**
- Lightweight global state
- Simple API
- TypeScript support
- DevTools integration

**TanStack Query (React Query)**
- Server state management
- Automatic caching
- Background refetching
- Optimistic updates

### Forms & Validation

**React Hook Form**
- Performant form handling
- Minimal re-renders
- Easy validation integration

**Zod**
- TypeScript-first schema validation
- Type inference
- Composable schemas

---

## ⚙️ Backend Stack

### Core Framework

**NestJS**
- TypeScript-first framework
- Modular architecture
- Dependency injection
- Built-in testing utilities
- Decorator-based routing

### Database

**PostgreSQL**
- Robust relational database
- ACID compliance
- Advanced features (JSON, full-text search)
- Excellent performance

**Prisma ORM**
- Type-safe database access
- Auto-generated types
- Migration system
- Prisma Studio for database GUI

### Authentication

**JWT (JSON Web Tokens)**
- Stateless authentication
- Access tokens (short-lived)
- Refresh tokens (long-lived)
- Secure token storage

**Passport.js**
- Authentication middleware
- Multiple strategies support
- Easy integration with NestJS

---

## 🔧 Development Tools

### Code Quality

| Tool | Purpose |
|------|---------|
| TypeScript | Type safety |
| ESLint | Code linting |
| Prettier | Code formatting |
| Husky | Git hooks |
| lint-staged | Pre-commit linting |

### Testing

| Tool | Purpose |
|------|---------|
| Jest | Unit testing |
| React Testing Library | Component testing |
| Supertest | API testing |
| Playwright | E2E testing (optional) |

### Development

| Tool | Purpose |
|------|---------|
| VS Code | Code editor |
| Prisma Studio | Database GUI |
| Postman/Insomnia | API testing |
| React DevTools | React debugging |
| Redux DevTools | State debugging |

---

## 📦 Package Structure

### Frontend Dependencies

```json
{
  "dependencies": {
    "next": "^15.0.0",
    "react": "^18.0.0",
    "react-dom": "^18.0.0",
    "tailwindcss": "^3.0.0",
    "zustand": "^4.0.0",
    "@tanstack/react-query": "^5.0.0",
    "react-hook-form": "^7.0.0",
    "zod": "^3.0.0",
    "@radix-ui/react-*": "latest"
  }
}
```

### Backend Dependencies

```json
{
  "dependencies": {
    "@nestjs/core": "^10.0.0",
    "@nestjs/common": "^10.0.0",
    "@nestjs/platform-express": "^10.0.0",
    "@prisma/client": "^5.0.0",
    "@nestjs/jwt": "^10.0.0",
    "@nestjs/passport": "^10.0.0",
    "passport-jwt": "^4.0.0",
    "class-validator": "^0.14.0",
    "class-transformer": "^0.5.0"
  }
}
```

---

## 🏛️ Architecture Patterns

### Frontend Architecture

**Feature-First Structure**
```
features/
└── [feature-name]/
    ├── components/     ← UI components
    ├── hooks/          ← Custom hooks
    ├── api/            ← API calls
    ├── stores/         ← Zustand stores
    └── types/          ← TypeScript types
```

**Benefits:**
- Clear feature boundaries
- Easy to find related code
- Scalable structure
- Reusable components

### Backend Architecture

**Module-Based Structure**
```
modules/
└── [module-name]/
    ├── dto/            ← Data Transfer Objects
    ├── entities/       ← Database entities
    ├── [module].controller.ts
    ├── [module].service.ts
    └── [module].module.ts
```

**Benefits:**
- Clear separation of concerns
- Dependency injection
- Easy testing
- Modular design

---

## 🔐 Security Considerations

### Frontend Security

- XSS prevention (React escapes by default)
- CSRF protection (SameSite cookies)
- Secure token storage (httpOnly cookies)
- Input validation (Zod schemas)
- Environment variable protection

### Backend Security

- JWT token validation
- Password hashing (bcrypt)
- SQL injection prevention (Prisma)
- Rate limiting
- CORS configuration
- Helmet.js for security headers

---

## 🚀 Performance Optimizations

### Frontend

- Server-side rendering (Next.js)
- Image optimization (next/image)
- Code splitting (automatic)
- Lazy loading components
- Caching with TanStack Query
- Optimistic updates

### Backend

- Database indexing
- Query optimization
- Caching (Redis - optional)
- Connection pooling
- Compression middleware

---

## 📈 Scalability

### Current Setup

- Monorepo with apps/web and apps/api
- Shared types (optional)
- Independent deployment possible

### Future Separation

**When to separate:**
- Different deployment schedules needed
- Different scaling requirements
- Different teams working on each

**How to separate:**
1. Create separate repositories
2. Move apps/web → project-web
3. Move apps/api → project-api
4. Setup shared types package (if needed)
5. Update deployment pipelines

---

## 🔄 Migration Path

### From Current Setup

```
Current:
project/
├── apps/web/
└── apps/api/

Future:
project-web/          (separate repo)
project-api/          (separate repo)
project-shared/       (optional, for types)
```

### Benefits of Separation

- Independent versioning
- Separate CI/CD pipelines
- Different scaling strategies
- Team autonomy
- Clearer boundaries

---

## 📚 Learning Resources

### Next.js
- [Official Docs](https://nextjs.org/docs)
- [Learn Next.js](https://nextjs.org/learn)
- [Next.js Examples](https://github.com/vercel/next.js/tree/canary/examples)

### NestJS
- [Official Docs](https://docs.nestjs.com)
- [NestJS Courses](https://courses.nestjs.com)
- [NestJS Examples](https://github.com/nestjs/nest/tree/master/sample)

### Prisma
- [Official Docs](https://www.prisma.io/docs)
- [Prisma Examples](https://github.com/prisma/prisma-examples)

### Tailwind CSS
- [Official Docs](https://tailwindcss.com/docs)
- [Tailwind UI](https://tailwindui.com)

### Shadcn/UI
- [Official Docs](https://ui.shadcn.com)
- [Component Examples](https://ui.shadcn.com/examples)

---

## 🎯 Best Practices

### Code Organization

- Feature-first structure
- Consistent naming conventions
- Clear folder hierarchy
- Separation of concerns

### Type Safety

- Use TypeScript everywhere
- Define interfaces for all data
- Use Zod for runtime validation
- Generate types from Prisma schema

### Testing

- Write tests for critical paths
- Test business logic thoroughly
- Use integration tests for APIs
- E2E tests for user flows

### Documentation

- Document complex logic
- Keep README updated
- Use JSDoc for functions
- Maintain ADRs for decisions

---

**Last Updated:** [DATE]  
**Version:** 1.0
