# ADR-001: Next.js + NestJS Tech Stack

**Status:** Accepted  
**Date:** [DATE]  
**Deciders:** [Your Name]

---

## Context

Need to choose a tech stack for building a modern web application with:
- Fast development velocity
- Type safety across frontend and backend
- Good developer experience
- Scalability for future growth
- Easy separation of frontend and backend later

---

## Decision

We will use:
- **Frontend:** Next.js 15 with App Router
- **Backend:** NestJS
- **Database:** PostgreSQL with Prisma ORM
- **Styling:** Tailwind CSS with Shadcn/UI
- **State Management:** Zustand + TanStack Query

---

## Rationale

### Next.js 15 (Frontend)

**Pros:**
- Server-side rendering (SSR) for better SEO
- App Router for modern routing patterns
- Built-in optimization (images, fonts, etc.)
- Great TypeScript support
- Large ecosystem and community

**Cons:**
- Learning curve for App Router
- Some features still in beta

**Why Chosen:** Industry standard for React applications, excellent performance, and great DX.

---

### NestJS (Backend)

**Pros:**
- TypeScript-first framework
- Modular architecture (similar to Angular)
- Built-in dependency injection
- Easy to test and maintain
- Great for building scalable APIs

**Cons:**
- More opinionated than Express
- Slightly heavier than minimal frameworks

**Why Chosen:** Excellent structure for maintainable backend code, TypeScript support, and scalability.

---

### PostgreSQL + Prisma

**Pros:**
- Robust relational database
- Prisma provides type-safe database access
- Great migration system
- Excellent TypeScript integration

**Cons:**
- Requires database hosting
- More complex than NoSQL for simple use cases

**Why Chosen:** Type safety, excellent tooling, and industry standard for relational data.

---

### Tailwind CSS + Shadcn/UI

**Pros:**
- Utility-first CSS for rapid development
- Shadcn/UI provides beautiful, accessible components
- Easy to customize
- No runtime overhead

**Cons:**
- HTML can look cluttered with many classes
- Learning curve for utility-first approach

**Why Chosen:** Fast development, consistent design, and excellent component library.

---

## Consequences

### Positive

- Full TypeScript stack for type safety
- Modern, performant web application
- Good developer experience
- Easy to find developers familiar with these technologies
- Clear separation of concerns (frontend/backend)

### Negative

- Need to manage two separate applications (web + api)
- Requires understanding of both Next.js and NestJS patterns
- Database hosting costs

### Neutral

- Will need to separate into different repos later (planned)
- Need to maintain consistent types between frontend and backend

---

## Implementation

### Required Setup

- [x] Initialize Next.js project in `apps/web/`
- [x] Initialize NestJS project in `apps/api/`
- [x] Setup Prisma with PostgreSQL
- [x] Configure Tailwind CSS
- [x] Install Shadcn/UI components
- [x] Setup environment variables
- [x] Configure CORS for local development

### Development Workflow

1. Run backend: `cd apps/api && npm run start:dev` (Port 3001)
2. Run frontend: `cd apps/web && npm run dev` (Port 3000)
3. Access app: `http://localhost:3000`

### Future Separation Plan

When ready to separate:
1. Create two new repositories: `project-web` and `project-api`
2. Move `apps/web/` to `project-web`
3. Move `apps/api/` to `project-api`
4. Setup shared types package if needed
5. Update deployment pipelines

---

## Compliance

### Standards

- [x] Follows TypeScript best practices
- [x] Follows React best practices
- [x] Follows NestJS architecture patterns
- [x] Documented in ADR

### Review

- [x] Reviewed by team
- [x] Approved for implementation

---

## References

- [Next.js Documentation](https://nextjs.org/docs)
- [NestJS Documentation](https://docs.nestjs.com)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Shadcn/UI Documentation](https://ui.shadcn.com)

---

## Notes

This stack provides a solid foundation for building a modern web application with room to grow. The decision to use separate apps (web/api) makes future separation straightforward.

---

**Approved by:** [Your Name]  
**Approval Date:** [DATE]
