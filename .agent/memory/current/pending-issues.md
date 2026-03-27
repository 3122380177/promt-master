# ⚠️ Pending Issues & Known Limitations

**Last Updated:** January 23, 2026  
**Status:** ✅ All Runtime Errors Fixed - Migration Fully Complete

---

## 🚨 Critical Issues

**None** - All critical issues resolved during migration.

---

## ⚠️ Known Limitations

### 1. Stub Pages (Not Implemented Yet)

**Status:** 🟡 Medium Priority  
**Impact:** Features exist but have placeholder content

**Affected Pages:**
- `/prompts/[id]` - PromptDetailPage (shows stub message)
- `/create` - CreatePromptPage (shows stub message)
- `/search` - SearchPage (shows stub message)
- `/bookmarks` - BookmarksPage (shows stub message)
- `/profile` - ProfilePage (shows stub message)

**Workaround:** Home page is fully functional with filtering and prompt cards

**Next Steps:**
- Implement full PromptDetailPage
- Implement CreatePromptPage with form
- Implement SearchPage with filters
- Implement BookmarksPage
- Implement ProfilePage

---

### 2. Mock Data Only

**Status:** 🟡 Expected Behavior  
**Impact:** No real data persistence

**Details:**
- Currently using mock data from `lib/data/mock.ts` and `mockData.ts`
- Authentication uses localStorage (mock implementation)
- No backend API connected yet

**Workaround:** Mock data is sufficient for UI development and testing

**Next Steps:**
- Implement NestJS backend API
- Connect to real database (PostgreSQL + Prisma)
- Replace mock data with API calls
- Implement real authentication with JWT

---

### 3. Backend API Not Implemented

**Status:** 🔴 High Priority for Next Session  
**Impact:** No data persistence, no real authentication

**Details:**
- `apps/api/` folder exists but is empty
- NestJS backend not yet implemented
- Database schema defined but not deployed

**Workaround:** Frontend works independently with mock data

**Next Steps:**
- Setup NestJS project structure
- Configure Prisma with PostgreSQL
- Implement authentication endpoints
- Create prompt CRUD endpoints
- Setup API documentation (Swagger)

---

## 💡 Enhancement Ideas (Future)

### 1. Prompt Detail Page Enhancements

**Status:** 📝 Documented  
**Impact:** UX improvements  
**Priority:** After user testing

**Documented in:** `docs_spec/features/002-prompt-detail-page/enhancements.md`

**Quick Wins:**
- Floating action panel (1-2 hours) - Actions always visible
- Split-screen variable testing (3-4 hours) - Better testing workflow
- Sidebar layout for desktop (2-3 hours) - Better space utilization

**Next Steps:**
1. Test current MVP with users
2. Gather feedback on pain points
3. Prioritize enhancements based on feedback
4. Implement Phase 1 (floating actions)

**Workaround:** Current implementation works well, enhancements are optional

---

## 🐛 Minor Issues

### 1. TypeScript Warnings (Non-blocking)

**Status:** 🟢 Low Priority  
**Impact:** None - code compiles successfully

**Details:**
- Some implicit `any` types in UI components (calendar, chart)
- These are from Shadcn/UI library components
- Do not affect functionality

**Workaround:** Ignored during build (Next.js handles gracefully)

**Next Steps:**
- Can be fixed by adding explicit types if needed
- Not urgent as they don't affect production

---

### 2. Onboarding Flow Not Complete

**Status:** 🟢 Low Priority  
**Impact:** Users can skip onboarding

**Details:**
- OnboardingPage exists but shows stub message
- User interests not collected during signup

**Workaround:** Users can still use the app without onboarding

**Next Steps:**
- Implement full onboarding flow
- Add topic/model selection
- Save user preferences

---

## 📝 Technical Debt

### 1. Component Implementations

**Items:**
- Some components have minimal implementations (stubs)
- Full functionality to be added in next phase

**Priority:** Medium  
**Estimated Effort:** 10-15 hours

---

### 2. Error Handling

**Items:**
- Basic error handling in place
- Need comprehensive error boundaries
- Need better error messages

**Priority:** Medium  
**Estimated Effort:** 3-5 hours

---

### 3. Performance Optimization

**Items:**
- No code splitting yet
- No image optimization
- No caching strategies

**Priority:** Low (optimize after features complete)  
**Estimated Effort:** 5-8 hours

---

## ✅ Recently Resolved

### Migration Issues (All Fixed)

- ✅ Fixed 91 TypeScript compilation errors
- ✅ Fixed UI component imports (removed version numbers)
- ✅ Fixed type definitions (Prompt interface)
- ✅ Fixed import paths in all files
- ✅ Fixed AuthContext for Next.js
- ✅ Fixed navigation patterns
- ✅ Fixed all relative imports to absolute
- ✅ Fixed mock data structure mismatch (author field as object → string)
- ✅ Fixed runtime error: "Objects are not valid as a React child"

---

## 🎯 Action Items for Next Session

### Immediate (High Priority)
1. Start backend API development
2. Implement PromptDetailPage
3. Implement CreatePromptPage

### Short-term (Medium Priority)
4. Complete SearchPage
5. Complete BookmarksPage
6. Complete ProfilePage
7. Add error boundaries

### Long-term (Low Priority)
8. Performance optimization
9. Add analytics
10. Implement advanced features

---

## 📊 Issue Statistics

| Category | Count |
| -------- | ----- |
| Critical Issues | 0 |
| Known Limitations | 3 |
| Minor Issues | 2 |
| Technical Debt Items | 3 |
| Recently Resolved | 7 |

---

**Status:** ✅ No blocking issues - Ready for next phase  
**Last Review:** January 23, 2026

