# Implementation Plan: Prompt Detail Page

## Overview
Implement full prompt detail page with all sections and functionality.

**Estimated Time:** 2.5 hours  
**Risk Level:** Low  
**Complexity:** Medium

---

## Phase 1: Core Layout & Data (30 min)

### Tasks
1. **Update PromptDetailPage component structure**
   - Import all required design system components
   - Set up Container and VStack layout
   - Add 'use client' directive

2. **Fetch prompt data from mock**
   - Import mockPrompts from lib/data/mock
   - Find prompt by ID
   - Handle not found case

3. **Add state management**
   - isLiked, isBookmarked states
   - variableValues state
   - showDeleteDialog state

4. **Add loading state**
   - Show LoadingSpinner while data loads
   - Show 404 state if prompt not found

**Files Modified:**
- `apps/web/src/features/prompts/components/PromptDetailPage.tsx`

**Acceptance:**
- [ ] Component renders with proper layout
- [ ] Data fetches correctly
- [ ] Loading state displays
- [ ] 404 state displays for invalid ID

---

## Phase 2: Header & Metadata (20 min)

### Tasks
1. **Implement header section**
   - Back button with router.back()
   - Prompt title (h1)
   - Created date

2. **Add author section**
   - UserAvatar component
   - Author name
   - Author level badge

3. **Add action buttons**
   - IconButton for Like (Heart icon)
   - IconButton for Bookmark (Bookmark icon)
   - IconButton for Share (Share icon)
   - Button for Remix (primary CTA)

4. **Add metadata display**
   - Model badges (variant="model")
   - Topic badges (variant="topic")
   - Discovery badge (conditional)
   - StatGroup with likes, views, remixes, bookmarks

**Components Used:**
- UserAvatar, Badge, IconButton, Button, Stat, StatGroup

**Acceptance:**
- [ ] Header displays correctly
- [ ] Author info shows with avatar and level
- [ ] Action buttons render with proper icons
- [ ] Badges display with correct variants
- [ ] Stats show with icons

---

## Phase 3: Content Display (25 min)

### Tasks
1. **Display prompt content**
   - Card component with elevated variant
   - Format content with line breaks
   - Preserve whitespace

2. **Highlight variables**
   - Detect {{variable}} patterns
   - Apply highlighting style
   - Make variables visually distinct

3. **Add copy button**
   - IconButton with Copy icon
   - Copy to clipboard functionality
   - Toast notification on success

4. **Add syntax highlighting for code blocks**
   - Detect code blocks (optional)
   - Apply monospace font
   - Add background color

**Utilities Needed:**
```typescript
// Copy to clipboard
const copyToClipboard = async (text: string) => {
  await navigator.clipboard.writeText(text)
  toast.success('Copied to clipboard!')
}

// Highlight variables in content
const highlightVariables = (content: string) => {
  return content.replace(
    /\{\{(\w+)\}\}/g,
    '<span class="variable-highlight">{{$1}}</span>'
  )
}
```

**Acceptance:**
- [ ] Content displays with proper formatting
- [ ] Variables are highlighted
- [ ] Copy button works
- [ ] Toast shows on copy success

---

## Phase 4: Variables Section (20 min)

### Tasks
1. **Extract variables from content**
   - Parse content for {{variable}} patterns
   - Get unique variable names
   - Store in array

2. **Create input fields**
   - Input component for each variable
   - Label with variable name
   - Controlled inputs with state

3. **Show preview with filled variables**
   - Textarea with filled content
   - Replace {{variable}} with input values
   - Read-only preview

4. **Add "Copy Filled" button**
   - Copy preview content
   - Toast notification

**Utilities Needed:**
```typescript
function extractVariables(content: string): string[] {
  const regex = /\{\{(\w+)\}\}/g
  const matches = content.matchAll(regex)
  const variables = Array.from(matches, m => m[1])
  return [...new Set(variables)]
}

function fillVariables(
  content: string, 
  values: Record<string, string>
): string {
  let filled = content
  Object.entries(values).forEach(([key, value]) => {
    const regex = new RegExp(`\\{\\{${key}\\}\\}`, 'g')
    filled = filled.replace(regex, value || `{{${key}}}`)
  })
  return filled
}
```

**Acceptance:**
- [ ] Variables are extracted correctly
- [ ] Input fields render for each variable
- [ ] Preview updates as user types
- [ ] Copy filled button works

---

## Phase 5: Lineage & Remixes (20 min)

### Tasks
1. **Display parent prompt (if remix)**
   - Check if prompt.parentId exists
   - Find parent prompt from mockPrompts
   - Display as Card with link
   - Show "Remixed from" label

2. **Display root prompt (if different)**
   - Check if prompt.rootId exists and differs from parentId
   - Find root prompt from mockPrompts
   - Display as Card with link
   - Show "Original prompt" label

3. **Fetch remixes**
   - Filter mockPrompts where parentId or rootId matches current prompt
   - Display count

4. **Display remixes grid**
   - Grid component with responsive columns
   - PromptCard for each remix (reuse existing)
   - EmptyState if no remixes

**Acceptance:**
- [ ] Parent prompt displays if exists
- [ ] Root prompt displays if exists
- [ ] Remixes fetch correctly
- [ ] Grid displays remixes
- [ ] Empty state shows when no remixes

---

## Phase 6: Actions & Interactions (15 min)

### Tasks
1. **Implement like/unlike**
   - Toggle isLiked state
   - Update IconButton active state
   - Show toast notification

2. **Implement bookmark/unbookmark**
   - Toggle isBookmarked state
   - Update IconButton active state
   - Show toast notification

3. **Implement share (copy link)**
   - Copy current URL to clipboard
   - Show toast notification

4. **Implement remix button**
   - Navigate to /create page
   - Pass prompt content as query param (future)
   - For now, just navigate

5. **Implement edit button (owner only)**
   - Check if current user is owner
   - Show edit button conditionally
   - Navigate to edit page (future)

6. **Implement delete button (owner only)**
   - Show delete button conditionally
   - Open confirmation dialog
   - Handle delete action (mock for now)

**Components Used:**
- Dialog (from Shadcn/UI) for delete confirmation
- toast (from sonner) for notifications

**Acceptance:**
- [ ] Like button toggles correctly
- [ ] Bookmark button toggles correctly
- [ ] Share copies URL
- [ ] Remix navigates to create page
- [ ] Edit shows for owner only
- [ ] Delete shows for owner only
- [ ] Delete requires confirmation

---

## Quality Checklist

### TypeScript
- [ ] Zero TypeScript errors
- [ ] All props properly typed
- [ ] No `any` types used

### Accessibility
- [ ] All IconButtons have `label` prop
- [ ] Inputs have associated labels
- [ ] Proper heading hierarchy
- [ ] Focus states visible
- [ ] Keyboard navigation works

### Responsive Design
- [ ] Works on mobile (320px+)
- [ ] Works on tablet (768px+)
- [ ] Works on desktop (1024px+)
- [ ] Grid adjusts columns properly

### Design System
- [ ] Uses only design system components
- [ ] Follows spacing guidelines
- [ ] Uses semantic color tokens
- [ ] Badge variants correct

### Performance
- [ ] No unnecessary re-renders
- [ ] Memoized expensive computations
- [ ] No console errors/warnings

### Error Handling
- [ ] 404 state for invalid ID
- [ ] Loading state displays
- [ ] Error messages clear
- [ ] Toast notifications work

---

## Files to Create/Modify

### Modified
1. `apps/web/src/features/prompts/components/PromptDetailPage.tsx` - Main implementation

### Potentially Modified
2. `apps/web/src/app/prompts/[id]/page.tsx` - May need metadata updates

### No Changes Needed
- Mock data (already has all required fields)
- Types (Prompt interface already complete)
- Design system components (all exist)

---

## Dependencies

### Existing (No Installation Needed)
- Design system components (all in place)
- Shadcn/UI components (Button, Input, Textarea, Dialog)
- Lucide icons (Heart, Bookmark, Share, Copy, etc.)
- Sonner (toast notifications)
- Next.js router (useRouter)

### New Dependencies
- None required

---

## Testing Strategy

### Manual Testing
1. Navigate to /prompts/prompt1
2. Verify all sections render
3. Test variable inputs and preview
4. Test copy buttons
5. Test action buttons (like, bookmark, share)
6. Test navigation (back, parent, root, remixes)
7. Test responsive layout on different screen sizes
8. Test with different prompts (with/without variables, with/without lineage)

### Edge Cases
- Prompt not found (invalid ID)
- Prompt with no variables
- Prompt with no remixes
- Prompt that is not a remix (no parent/root)
- Very long content
- Many variables (10+)

---

## Rollback Plan

If issues occur:
1. Revert PromptDetailPage.tsx to stub version
2. Keep route as-is
3. Document issues in pending-issues.md
4. Fix and re-deploy

---

## Success Criteria

✅ **Feature Complete When:**
- All 6 phases implemented
- All quality checks pass
- Manual testing successful
- Zero TypeScript errors
- Zero console errors
- Responsive on all screen sizes
- Accessible (WCAG AA)
- Memory files updated

---

**Ready to implement:** ✅  
**Approved by:** User (Option A)  
**Start date:** 2026-01-23
