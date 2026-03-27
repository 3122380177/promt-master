# Migration Validation Checklist

## Phase 1: File Migration ✅ COMPLETE
- [x] All UI components copied
- [x] All feature components copied
- [x] Types and data copied
- [x] Dependencies installed

## Phase 2: Core Adaptation ⏳ IN PROGRESS

### Completed:
- [x] AuthContext adapted for Next.js (localStorage checks)
- [x] Providers component created
- [x] Layout updated with Providers
- [x] All route pages created:
  - [x] app/page.tsx (Home)
  - [x] app/prompts/[id]/page.tsx
  - [x] app/create/page.tsx
  - [x] app/auth/login/page.tsx
  - [x] app/auth/signup/page.tsx
  - [x] app/bookmarks/page.tsx
  - [x] app/profile/page.tsx
  - [x] app/search/page.tsx

### Remaining:
- [ ] Add 'use client' to all component files
- [ ] Update all import paths from relative to @/ alias
- [ ] Fix component interfaces (remove navigation props, use Next.js router)
- [ ] Test compilation

## Files Needing 'use client' + Import Updates:

### Auth Components:
- [ ] src/features/auth/components/AuthModal.tsx
- [ ] src/features/auth/components/LoginPage.tsx
- [ ] src/features/auth/components/SignUpPage.tsx
- [ ] src/features/auth/components/OnboardingPage.tsx
- [ ] src/features/auth/components/AuthGuard.tsx

### Prompt Components:
- [ ] src/features/prompts/components/HomePage.tsx
- [ ] src/features/prompts/components/PromptCard.tsx
- [ ] src/features/prompts/components/PromptFeed.tsx
- [ ] src/features/prompts/components/FilterSection.tsx
- [ ] src/features/prompts/components/MatrixFilter.tsx
- [ ] src/features/prompts/components/PromptDetailPage.tsx
- [ ] src/features/prompts/components/CreatePromptPage.tsx
- [ ] src/features/prompts/components/SearchPage.tsx
- [ ] src/features/prompts/components/BookmarksPage.tsx
- [ ] src/features/prompts/components/ProfilePage.tsx
- [ ] src/features/prompts/components/DesignSystemDemo.tsx

## Import Pattern Updates Needed:

```typescript
// OLD (Vite):
import { Prompt } from '../types'
import { mockPrompts } from '../data/mock'
import { MatrixFilter } from '../components/MatrixFilter'
import { useAuth } from '../../contexts/AuthContext'

// NEW (Next.js):
import { Prompt } from '@/types'
import { mockPrompts } from '@/lib/data/mock'
import { MatrixFilter } from '@/features/prompts/components/MatrixFilter'
import { useAuth } from '@/features/auth/AuthContext'
```

## Navigation Updates Needed:

```typescript
// OLD (Vite - state-based):
interface HomePageProps {
  onNavigate: (page: string, promptId?: string) => void;
}

// NEW (Next.js - router-based):
'use client'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

// No props needed, use router internally
export function HomePage() {
  const router = useRouter()
  const handleNavigate = (id: string) => {
    router.push(`/prompts/${id}`)
  }
}
```

## Next Steps:

1. Manually update HomePage.tsx as template
2. Update other components following same pattern
3. Run `npm run build` to check for errors
4. Fix any TypeScript/compilation errors
5. Test in browser with `npm run dev`

## Estimated Time Remaining:
- Manual updates: 2-3 hours
- Testing & fixes: 1-2 hours
- **Total: 3-5 hours**
