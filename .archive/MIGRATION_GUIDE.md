# 🔄 UIUX to Next.js Migration Guide

Complete guide for migrating the UIUX (Vite + React) project to Next.js App Router.

**Date:** [DATE]  
**Status:** ✅ Files Migrated - Needs Adaptation

---

## 📊 Migration Summary

### ✅ What Was Migrated

**UI Components (48 files):**
- ✅ All Shadcn/UI components → `apps/web/src/components/ui/`
- ✅ Layout components (Header) → `apps/web/src/components/layout/`

**Feature Components:**
- ✅ Auth components → `apps/web/src/features/auth/components/`
  - LoginPage, SignUpPage, OnboardingPage
  - AuthModal, AuthContext
- ✅ Prompt components → `apps/web/src/features/prompts/components/`
  - PromptCard, PromptFeed, FilterSection, MatrixFilter
  - HomePage, PromptDetailPage, CreatePromptPage
  - SearchPage, BookmarksPage, ProfilePage

**Data & Types:**
- ✅ Types → `apps/web/src/types/index.ts`
- ✅ Mock data → `apps/web/src/lib/data/`
- ✅ Utils → `apps/web/src/lib/`

**Styles:**
- ✅ Global CSS → `apps/web/src/styles/globals.css`

**Dependencies:**
- ✅ All Radix UI packages added to package.json
- ✅ Additional libraries (lucide-react, next-themes, sonner, etc.)

---

## 🔄 Required Adaptations

### 1. Convert Pages to Next.js App Router

**Current:** Vite routing with state management
```typescript
// UIUX/src/App.tsx
const [currentPage, setCurrentPage] = useState<Page>('home');
```

**Target:** Next.js App Router
```
apps/web/src/app/
├── page.tsx                    ← Home
├── prompts/
│   └── [id]/
│       └── page.tsx            ← Detail
├── create/
│   └── page.tsx                ← Create
├── auth/
│   ├── login/
│   │   └── page.tsx
│   └── signup/
│       └── page.tsx
├── bookmarks/
│   └── page.tsx
├── profile/
│   └── page.tsx
└── search/
    └── page.tsx
```

**Action Items:**
- [ ] Create route folders in `apps/web/src/app/`
- [ ] Convert page components to Next.js pages
- [ ] Update navigation to use Next.js `<Link>` and `useRouter`
- [ ] Remove client-side routing logic

---

### 2. Update Import Paths

**Old (Vite):**
```typescript
import { Button } from './components/ui/button'
import { useAuth } from './contexts/AuthContext'
```

**New (Next.js):**
```typescript
import { Button } from '@/components/ui/button'
import { useAuth } from '@/features/auth/AuthContext'
```

**Action Items:**
- [ ] Update all relative imports to use `@/` alias
- [ ] Fix import paths in migrated components
- [ ] Update component references

---

### 3. Add 'use client' Directives

Next.js App Router uses Server Components by default. Components with:
- State (`useState`, `useReducer`)
- Effects (`useEffect`)
- Event handlers (`onClick`, `onChange`)
- Browser APIs (`window`, `localStorage`)
- Context (`useContext`)

Need `'use client'` at the top.

**Example:**
```typescript
'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'

export function MyComponent() {
  const [count, setCount] = useState(0)
  // ...
}
```

**Action Items:**
- [ ] Add `'use client'` to all interactive components
- [ ] Add `'use client'` to context providers
- [ ] Add `'use client'` to components using hooks

---

### 4. Update AuthContext for Next.js

**Current:** React Context with localStorage
```typescript
// UIUX/src/contexts/AuthContext.tsx
const AuthProvider = ({ children }) => {
  // Uses localStorage directly
}
```

**Target:** Next.js compatible
```typescript
'use client'

import { createContext, useContext, useState, useEffect } from 'react'

// Check if window is defined (client-side only)
const getStoredUser = () => {
  if (typeof window === 'undefined') return null
  // localStorage logic
}
```

**Action Items:**
- [ ] Add `'use client'` to AuthContext
- [ ] Wrap localStorage access with `typeof window` checks
- [ ] Create AuthProvider component for layout
- [ ] Update auth logic for Next.js

---

### 5. Create Next.js Pages from Components

**HomePage → apps/web/src/app/page.tsx:**
```typescript
import { HomePage } from '@/features/prompts/components/HomePage'

export default function Home() {
  return <HomePage />
}
```

**PromptDetailPage → apps/web/src/app/prompts/[id]/page.tsx:**
```typescript
import { PromptDetailPage } from '@/features/prompts/components/PromptDetailPage'

export default function PromptDetail({ params }: { params: { id: string } }) {
  return <PromptDetailPage promptId={params.id} />
}
```

**Action Items:**
- [ ] Create page.tsx files for each route
- [ ] Pass route params to components
- [ ] Update navigation logic

---

### 6. Update Navigation

**Old (Vite):**
```typescript
const navigateToDetail = (promptId: string) => {
  setSelectedPromptId(promptId);
  setCurrentPage('detail');
};
```

**New (Next.js):**
```typescript
import { useRouter } from 'next/navigation'

const router = useRouter()
const navigateToDetail = (promptId: string) => {
  router.push(`/prompts/${promptId}`)
}
```

**Action Items:**
- [ ] Replace state-based navigation with Next.js router
- [ ] Update all navigation functions
- [ ] Use `<Link>` for navigation links

---

### 7. Update Styles

**Current:** Vite imports CSS directly
```typescript
import './index.css'
```

**Target:** Next.js imports in layout
```typescript
// apps/web/src/app/layout.tsx
import '@/styles/globals.css'
```

**Action Items:**
- [ ] Verify globals.css is imported in layout.tsx
- [ ] Check Tailwind config matches
- [ ] Test dark mode with next-themes

---

### 8. Setup Providers

Create providers component for layout:

```typescript
// apps/web/src/components/providers/Providers.tsx
'use client'

import { ThemeProvider } from 'next-themes'
import { AuthProvider } from '@/features/auth/AuthContext'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

const queryClient = new QueryClient()

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          {children}
        </AuthProvider>
      </QueryClientProvider>
    </ThemeProvider>
  )
}
```

**Action Items:**
- [ ] Create Providers component
- [ ] Add to layout.tsx
- [ ] Test all providers work

---

## 📋 Step-by-Step Migration Checklist

### Phase 1: Setup (1-2 hours)

- [x] Copy UI components to apps/web/src/components/ui/
- [x] Copy feature components to apps/web/src/features/
- [x] Copy types to apps/web/src/types/
- [x] Copy data to apps/web/src/lib/data/
- [x] Update package.json with dependencies
- [ ] Run `npm install` in apps/web/
- [ ] Verify no dependency conflicts

### Phase 2: Core Adaptation (2-3 hours)

- [ ] Add `'use client'` to all interactive components
- [ ] Update all import paths to use `@/` alias
- [ ] Fix TypeScript errors
- [ ] Update AuthContext for Next.js
- [ ] Create Providers component
- [ ] Update layout.tsx with Providers

### Phase 3: Routing (2-3 hours)

- [ ] Create app/page.tsx (Home)
- [ ] Create app/prompts/[id]/page.tsx (Detail)
- [ ] Create app/create/page.tsx (Create)
- [ ] Create app/auth/login/page.tsx
- [ ] Create app/auth/signup/page.tsx
- [ ] Create app/bookmarks/page.tsx
- [ ] Create app/profile/page.tsx
- [ ] Create app/search/page.tsx

### Phase 4: Navigation (1-2 hours)

- [ ] Update all navigation to use Next.js router
- [ ] Replace state-based routing
- [ ] Update Header component with Next.js Link
- [ ] Test all navigation flows

### Phase 5: Testing (2-3 hours)

- [ ] Test all pages load correctly
- [ ] Test authentication flow
- [ ] Test navigation between pages
- [ ] Test dark mode
- [ ] Test responsive design
- [ ] Fix any bugs found

### Phase 6: Cleanup (1 hour)

- [ ] Remove unused Vite files
- [ ] Update documentation
- [ ] Create migration notes
- [ ] Archive UIUX folder

---

## 🔧 Common Issues & Solutions

### Issue 1: "window is not defined"

**Problem:** Accessing browser APIs in Server Components

**Solution:**
```typescript
'use client' // Add this at top

// Or check if window exists
if (typeof window !== 'undefined') {
  // Browser API code
}
```

### Issue 2: Import errors

**Problem:** Old relative imports don't work

**Solution:**
```typescript
// Change from:
import { Button } from './components/ui/button'

// To:
import { Button } from '@/components/ui/button'
```

### Issue 3: Hydration errors

**Problem:** Server and client render differently

**Solution:**
- Use `'use client'` for dynamic content
- Use `useEffect` for client-only code
- Avoid using `Date.now()` or `Math.random()` in render

### Issue 4: Context not working

**Problem:** Context provider not wrapping components

**Solution:**
- Create Providers component
- Add to layout.tsx
- Ensure `'use client'` is added

---

## 📚 Resources

- [Next.js App Router Docs](https://nextjs.org/docs/app)
- [Server vs Client Components](https://nextjs.org/docs/app/building-your-application/rendering/server-components)
- [Next.js Migration Guide](https://nextjs.org/docs/app/building-your-application/upgrading/app-router-migration)
- [Shadcn/UI with Next.js](https://ui.shadcn.com/docs/installation/next)

---

## 🎯 Next Steps

1. **Install Dependencies:**
   ```bash
   cd apps/web
   npm install
   ```

2. **Start Adaptation:**
   - Begin with Phase 2 (Core Adaptation)
   - Add `'use client'` to components
   - Fix import paths

3. **Create Routes:**
   - Follow Phase 3 checklist
   - Create page.tsx files

4. **Test:**
   - Run `npm run dev`
   - Test each page
   - Fix issues as they arise

---

**Estimated Total Time:** 10-15 hours  
**Complexity:** Medium  
**Priority:** High

---

**Last Updated:** [DATE]  
**Status:** Ready for Phase 2
