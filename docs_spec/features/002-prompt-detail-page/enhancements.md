# Prompt Detail Page - Enhancement Ideas

**Feature:** 002 - Prompt Detail Page  
**Status:** ✅ MVP Complete  
**Created:** 2026-01-23  
**Priority:** Future iterations

---

## 🎯 Current State

**Implementation:** Option A - Single-column vertical layout
- ✅ Works on all screen sizes
- ✅ Simple, predictable flow
- ✅ All features implemented
- ✅ Zero errors

**What works well:**
- Mobile-first approach
- Clear information hierarchy
- Easy to maintain
- Accessibility-friendly

**What could be better:**
- Requires scrolling on desktop
- Variables section far from content
- Underutilizes wide screens
- Actions not always visible

---

## 💡 Enhancement Options (Brainstormed)

### 🟢 Quick Wins (Low Effort, High Impact)

#### Enhancement #1: Floating Action Panel
**Effort:** 1-2 hours  
**Impact:** High  
**Priority:** High

**Description:**
Sticky floating panel at bottom with quick actions (Like, Bookmark, Copy, Remix). Always accessible without scrolling.

**Benefits:**
- Actions always visible
- Thumb-friendly on mobile
- Modern, app-like feel
- Doesn't change main layout

**Implementation:**
```tsx
<div className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg p-4 z-40">
  <HStack justify="center" spacing="lg">
    <IconButton icon={Heart} label="Like" active={isLiked} />
    <IconButton icon={Bookmark} label="Bookmark" />
    <IconButton icon={Copy} label="Copy" />
    <Button onClick={handleRemix}>Remix</Button>
  </HStack>
</div>
```

**Considerations:**
- May cover content at bottom (add padding)
- Accessibility (keyboard nav)
- Hide on scroll down, show on scroll up?

---

### 🟡 Medium Enhancements (2-3 hours)

#### Enhancement #2: Sidebar Layout (Desktop)
**Effort:** 2-3 hours  
**Impact:** Medium  
**Priority:** Medium

**Description:**
Two-column layout on desktop (>1024px) - main content left, sticky sidebar right with metadata and actions.

**Benefits:**
- Better use of desktop space
- Stats always visible
- Reduces scrolling
- More "app-like"

**Responsive:**
- Desktop: Two columns
- Tablet: Single column
- Mobile: Single column

**Implementation:**
```tsx
<div className="lg:grid lg:grid-cols-[1fr_300px] lg:gap-8">
  <div>{/* Main content */}</div>
  <aside className="lg:sticky lg:top-4">{/* Sidebar */}</aside>
</div>
```

---

#### Enhancement #3: Accordion/Collapsible Sections
**Effort:** 2-3 hours  
**Impact:** Medium  
**Priority:** Low

**Description:**
Make sections collapsible. Users can expand/collapse as needed.

**Benefits:**
- Customizable view
- Reduces scrolling
- Shows section counts
- Can save preferences

**Smart Defaults:**
- Content: Always expanded
- Variables: Expanded if exist
- Lineage: Collapsed
- Remixes: Expanded if > 0

---

#### Enhancement #4: Modal for Variable Testing
**Effort:** 2-3 hours  
**Impact:** Medium  
**Priority:** Low

**Description:**
Open modal/overlay when clicking "Test Variables". Focused testing experience.

**Benefits:**
- Keeps main page clean
- Focused experience
- Can be full-screen
- Reusable component

**Trigger:**
- Button: "Test with Variables"
- Opens modal with inputs + preview

---

### 🔴 Major Enhancements (3-4 hours)

#### Enhancement #5: Split-Screen Variable Testing
**Effort:** 3-4 hours  
**Impact:** High (for variable-heavy prompts)  
**Priority:** Medium

**Description:**
When variables exist, show content and preview side-by-side. Live comparison.

**Benefits:**
- Optimized for testing workflow
- Live preview always visible
- Clear before/after
- No scrolling

**Responsive:**
- Desktop: Side-by-side
- Mobile: Stacked (same as current)

**Implementation:**
```tsx
{variables.length > 0 ? (
  <Grid cols={2} gap="md" colsSm={1}>
    <Card>{/* Original */}</Card>
    <Card>{/* Preview */}</Card>
  </Grid>
) : (
  <Card>{/* Original only */}</Card>
)}
```

---

#### Enhancement #6: Tabbed Interface
**Effort:** 2-3 hours  
**Impact:** Medium  
**Priority:** Low

**Description:**
Organize into tabs: Content, Variables, Lineage, Remixes.

**Benefits:**
- No scrolling
- Focused attention
- Clean interface
- Tab badges show counts

**Cons:**
- Hidden content
- Extra clicks
- Breaks reading flow

---

## 🎯 Recommended Roadmap

### Phase 1: Quick Win (Next Session)
**Goal:** Improve UX without major changes

- [ ] Add floating action panel (Enhancement #1)
- [ ] Test with users
- [ ] Gather feedback

**Estimated Time:** 1-2 hours

---

### Phase 2: Desktop Optimization (Future)
**Goal:** Better desktop experience

**Option A:** Sidebar layout (Enhancement #2)
- Better for desktop power users
- Keeps mobile experience same

**Option B:** Split-screen variables (Enhancement #5)
- Better for variable testing
- Progressive enhancement

**Decision:** Based on user feedback from Phase 1

**Estimated Time:** 2-4 hours

---

### Phase 3: Customization (Future)
**Goal:** Let users control their experience

- [ ] Collapsible sections (Enhancement #3)
- [ ] Save preferences (localStorage)
- [ ] Keyboard shortcuts
- [ ] Dark mode optimization

**Estimated Time:** 4-6 hours

---

## 📊 Priority Matrix

| Enhancement | Effort | Impact | Priority | When |
|-------------|--------|--------|----------|------|
| #1 Floating Actions | Low | High | 🔴 High | Next session |
| #5 Split-Screen | High | High | 🟡 Medium | After user testing |
| #2 Sidebar | Medium | Medium | 🟡 Medium | After user testing |
| #3 Accordion | Medium | Medium | 🟢 Low | Future |
| #4 Modal Testing | Medium | Medium | 🟢 Low | Future |
| #6 Tabs | Medium | Low | 🟢 Low | Future |

---

## 🧪 User Testing Questions

Before implementing enhancements, test current version and ask:

1. **Navigation:**
   - Do you find it easy to navigate the page?
   - Do you scroll a lot? Is it annoying?

2. **Actions:**
   - Can you easily find the action buttons?
   - Do you need to scroll back to like/bookmark?

3. **Variable Testing:**
   - How often do you test variables?
   - Is the current workflow smooth?
   - Would you prefer side-by-side preview?

4. **Desktop vs Mobile:**
   - Which device do you use most?
   - Does the layout feel optimized for your device?

5. **Information Hierarchy:**
   - Is anything hard to find?
   - Is anything unnecessary or distracting?

---

## 📝 Implementation Notes

### For Floating Action Panel (#1)

**Files to modify:**
- `PromptDetailPage.tsx` - Add floating panel component

**Design considerations:**
- Use `fixed` positioning with `z-40`
- Add bottom padding to main content (avoid overlap)
- Consider "hide on scroll down" behavior
- Ensure keyboard accessibility
- Test on mobile (doesn't conflict with browser UI)

**Component structure:**
```tsx
<Container>
  <VStack spacing="lg" className="pb-24">
    {/* Existing content */}
  </VStack>
  
  {/* Floating Action Panel */}
  <div className="fixed bottom-0 left-0 right-0 bg-card border-t shadow-lg p-4 z-40">
    <Container size="lg">
      <HStack justify="between" align="center">
        <HStack spacing="md">
          <IconButton icon={Heart} label="Like" active={isLiked} onClick={handleLike} />
          <span>{prompt.stats.likes}</span>
          <IconButton icon={Bookmark} label="Bookmark" active={isBookmarked} onClick={handleBookmark} />
        </HStack>
        <HStack spacing="sm">
          <IconButton icon={Copy} label="Copy" onClick={handleCopyContent} />
          <Button onClick={handleRemix}>Remix</Button>
        </HStack>
      </HStack>
    </Container>
  </div>
</Container>
```

---

## 🔄 Review Cycle

1. **After MVP testing** (current session)
   - Gather user feedback
   - Identify pain points
   - Prioritize enhancements

2. **After Phase 1** (floating actions)
   - Measure engagement with actions
   - Check if scrolling reduced
   - Decide on Phase 2

3. **After Phase 2** (desktop optimization)
   - A/B test layouts
   - Measure time on page
   - Check variable testing usage

---

## 📚 References

- Brainstorm session: 2026-01-23
- Design system: `.agent/rules/3_QUALITY_GATE/ui-ux.md`
- Component reference: `.agent/rules/3_QUALITY_GATE/web-components.md`
- Current implementation: `apps/web/src/features/prompts/components/PromptDetailPage.tsx`

---

**Status:** 📝 Documented - Ready for review  
**Next Action:** Test current MVP, gather feedback, then implement Phase 1  
**Owner:** To be decided based on user feedback
