# Test Plan: Prompt Detail Page

## Test Strategy

### Scope
- Manual testing (no automated tests for now per project rules)
- Visual regression testing
- Accessibility testing
- Responsive design testing
- User flow testing

---

## Test Cases

### TC1: View Prompt Details

**Preconditions:** User is on home page

**Steps:**
1. Click on any prompt card
2. Observe prompt detail page loads

**Expected Results:**
- [ ] Page loads within 1 second
- [ ] Prompt title displays correctly
- [ ] Author info shows with avatar and level
- [ ] Content displays with proper formatting
- [ ] All metadata visible (models, topics, stats)
- [ ] Created date shows in readable format

---

### TC2: Variable Detection and Testing

**Preconditions:** Viewing prompt with variables (e.g., prompt1)

**Steps:**
1. Navigate to prompt with variables
2. Observe variables section
3. Enter values in variable inputs
4. Observe preview updates

**Expected Results:**
- [ ] All variables detected and listed
- [ ] Input field for each variable
- [ ] Preview updates in real-time
- [ ] Variables highlighted in original content
- [ ] Copy filled button works

---

### TC3: Copy Functionality

**Preconditions:** Viewing any prompt

**Steps:**
1. Click copy button on original content
2. Paste in text editor
3. Fill variable values
4. Click copy filled button
5. Paste in text editor

**Expected Results:**
- [ ] Original content copies correctly
- [ ] Toast notification shows "Copied to clipboard!"
- [ ] Filled content copies with variable values
- [ ] Toast notification shows on second copy

---

### TC4: Like and Bookmark Actions

**Preconditions:** Viewing any prompt

**Steps:**
1. Click like button
2. Observe button state
3. Click like button again
4. Click bookmark button
5. Observe button state

**Expected Results:**
- [ ] Like button toggles active state
- [ ] Toast shows "Liked!" or "Unliked!"
- [ ] Bookmark button toggles active state
- [ ] Toast shows "Bookmarked!" or "Removed from bookmarks!"
- [ ] Icons change color when active

---

### TC5: Share Functionality

**Preconditions:** Viewing any prompt

**Steps:**
1. Click share button
2. Paste in browser address bar

**Expected Results:**
- [ ] URL copied to clipboard
- [ ] Toast shows "Link copied!"
- [ ] Pasted URL matches current page URL

---

### TC6: Remix Flow

**Preconditions:** Viewing any prompt

**Steps:**
1. Click "Remix" button
2. Observe navigation

**Expected Results:**
- [ ] Navigates to /create page
- [ ] (Future: Pre-fills with prompt content)

---

### TC7: View Lineage (Remix Prompts)

**Preconditions:** Viewing remix prompt (e.g., prompt3)

**Steps:**
1. Navigate to prompt3 (remix of prompt1)
2. Observe lineage section
3. Click parent prompt card

**Expected Results:**
- [ ] "Remixed from" section displays
- [ ] Parent prompt card shows
- [ ] Clicking parent navigates to parent detail
- [ ] Root prompt shows if different from parent

---

### TC8: View Remixes

**Preconditions:** Viewing prompt with remixes (e.g., prompt1)

**Steps:**
1. Navigate to prompt1
2. Scroll to remixes section
3. Observe remix cards

**Expected Results:**
- [ ] Remixes section displays
- [ ] Shows count of remixes
- [ ] Grid of remix cards displays
- [ ] Clicking remix card navigates to that prompt

---

### TC9: No Remixes State

**Preconditions:** Viewing prompt without remixes

**Steps:**
1. Navigate to prompt without remixes
2. Scroll to remixes section

**Expected Results:**
- [ ] Empty state displays
- [ ] Shows icon and message
- [ ] "Be the first to remix" message
- [ ] No grid displays

---

### TC10: Prompt Not Found

**Preconditions:** None

**Steps:**
1. Navigate to /prompts/invalid-id
2. Observe page

**Expected Results:**
- [ ] 404 state displays
- [ ] Shows "Prompt not found" message
- [ ] Shows back button or link to home
- [ ] No errors in console

---

### TC11: Owner Actions (Edit/Delete)

**Preconditions:** Viewing own prompt (mock: prompt1 by "Code Wizard")

**Steps:**
1. Navigate to own prompt
2. Observe action buttons
3. Click delete button
4. Observe confirmation dialog

**Expected Results:**
- [ ] Edit button visible for owner
- [ ] Delete button visible for owner
- [ ] Delete shows confirmation dialog
- [ ] Dialog has "Cancel" and "Delete" buttons
- [ ] Cancel closes dialog without action

---

### TC12: Non-Owner View

**Preconditions:** Viewing someone else's prompt

**Steps:**
1. Navigate to prompt by different author
2. Observe action buttons

**Expected Results:**
- [ ] Edit button NOT visible
- [ ] Delete button NOT visible
- [ ] Like, Bookmark, Share, Remix still visible

---

## Responsive Design Tests

### Mobile (320px - 767px)

**Test Cases:**
- [ ] Layout stacks vertically
- [ ] Action buttons stack or wrap
- [ ] Cards are full width
- [ ] Text is readable
- [ ] Touch targets are 44px minimum
- [ ] No horizontal scroll

### Tablet (768px - 1023px)

**Test Cases:**
- [ ] Two-column grid for remixes
- [ ] Action bar horizontal
- [ ] Proper spacing maintained
- [ ] Content readable

### Desktop (1024px+)

**Test Cases:**
- [ ] Three-column grid for remixes
- [ ] Max-width container centers content
- [ ] Proper whitespace
- [ ] All elements visible without scroll (above fold)

---

## Accessibility Tests

### Keyboard Navigation

**Test Cases:**
- [ ] Tab key moves through interactive elements
- [ ] Enter/Space activates buttons
- [ ] Escape closes dialogs
- [ ] Focus visible on all elements
- [ ] Tab order logical

### Screen Reader

**Test Cases:**
- [ ] All IconButtons have labels
- [ ] Headings in proper hierarchy
- [ ] Images have alt text
- [ ] Form inputs have labels
- [ ] Status announcements for actions

### Color Contrast

**Test Cases:**
- [ ] Text meets 4.5:1 contrast ratio
- [ ] Interactive elements distinguishable
- [ ] Focus indicators visible
- [ ] Works in dark mode

---

## Performance Tests

### Load Time

**Test Cases:**
- [ ] Initial page load < 1 second
- [ ] No layout shift
- [ ] Images load progressively
- [ ] No blocking resources

### Interactions

**Test Cases:**
- [ ] Button clicks respond immediately
- [ ] Input changes update preview smoothly
- [ ] No lag when typing in inputs
- [ ] Smooth scrolling

---

## Browser Compatibility

**Test Browsers:**
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)

---

## QA Checklist

### Before Marking Complete

**Code Quality:**
- [ ] Zero TypeScript errors
- [ ] Zero console errors
- [ ] Zero console warnings
- [ ] No unused imports
- [ ] No commented code

**Functionality:**
- [ ] All test cases pass
- [ ] All edge cases handled
- [ ] Error states work
- [ ] Loading states work

**Design:**
- [ ] Matches design system
- [ ] Consistent spacing
- [ ] Proper typography
- [ ] Correct colors

**Accessibility:**
- [ ] WCAG AA compliant
- [ ] Keyboard accessible
- [ ] Screen reader friendly
- [ ] Focus indicators visible

**Performance:**
- [ ] No unnecessary re-renders
- [ ] Fast load time
- [ ] Smooth interactions
- [ ] No memory leaks

**Documentation:**
- [ ] Code comments where needed
- [ ] Memory files updated
- [ ] Session log created
- [ ] Lessons learned documented

---

## Known Limitations

1. **Mock Data Only**
   - No real API calls
   - No data persistence
   - Owner check is simulated

2. **Future Enhancements**
   - Comments section
   - Version history
   - Analytics tracking
   - Social sharing

---

## Bug Reporting Template

```markdown
**Bug Title:** [Brief description]

**Severity:** Critical / High / Medium / Low

**Steps to Reproduce:**
1. 
2. 
3. 

**Expected Result:**

**Actual Result:**

**Screenshots:** [If applicable]

**Environment:**
- Browser:
- Screen size:
- OS:
```

---

**Test Plan Version:** 1.0  
**Created:** 2026-01-23  
**Status:** Ready for testing after implementation
