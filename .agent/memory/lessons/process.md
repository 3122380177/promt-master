# 🔄 Process Lessons

**Category:** Workflow & Planning  
**Last Updated:** January 23, 2026  
**Total Lessons:** 5

---

## Lesson #1: Always Read Memory Files First

**Date:** 2026-01-23  
**Context:** UIUX to Next.js Migration  
**Severity:** 🔴 Critical

### What Happened
Started migration without reading existing context and lessons, leading to potential repeated mistakes.

### Root Cause
Jumped directly into implementation without understanding project state.

### Solution
**MANDATORY PROTOCOL:**
1. Read `.agent/memory/current/context.md`
2. Read `.agent/memory/current/task.md`
3. Read `.agent/memory/current/pending-issues.md`
4. Read `.agent/memory/lessons/INDEX.md`
5. Read `.agent/memory/lessons/process.md`

### Prevention
- Add checklist to MASTER_RULES.md
- Make memory reading first step in any session
- Confirm lessons loaded in response

### Impact
- **Time Saved:** Prevents repeating past mistakes
- **Quality:** Ensures continuity across sessions

---

## Lesson #2: Create Implementation Plan Before Coding

**Date:** 2026-01-23  
**Context:** Migration execution  
**Severity:** 🔴 Critical

### What Happened
Migration was successful but could have been more structured with upfront planning.

### Root Cause
Eager to start coding without detailed breakdown.

### Solution
**BEFORE writing code:**
1. Create implementation plan in artifact
2. Break down into phases
3. Estimate time for each phase
4. Request user approval
5. THEN start implementation

### Prevention
- Follow workflow.md Phase 0.5 strictly
- Create `implementation-plan.md` in `docs_spec/features/`
- Get explicit approval before proceeding

### Impact
- **Time Saved:** Reduces rework and confusion
- **Quality:** Better organized, trackable progress

---

## Lesson #3: Test Incrementally, Not at End

**Date:** 2026-01-23  
**Context:** Migration testing  
**Severity:** 🟡 Medium

### What Happened
Encountered 91 TypeScript errors at the end, took 30 minutes to fix all at once.

### Root Cause
Waited until all files migrated before running type check.

### Solution
**Testing Strategy:**
1. Run `npx tsc --noEmit` after each major change
2. Test dev server after each phase
3. Verify routes immediately after creation
4. Don't accumulate errors

### Prevention
- Add type check to phase completion checklist
- Run tests more frequently
- Fix errors immediately when found

### Impact
- **Time Saved:** 15-20 minutes (catch errors early)
- **Quality:** Easier to debug with smaller changesets

---

## Lesson #4: Use Automation for Bulk Changes

**Date:** 2026-01-23  
**Context:** Fixing UI component imports  
**Severity:** 🟢 Low

### What Happened
Needed to fix imports in 48 UI component files. Used PowerShell script to automate.

### Root Cause
Manual editing would be time-consuming and error-prone.

### Solution
**For bulk changes:**
1. Identify pattern to change
2. Write regex or script
3. Test on one file first
4. Apply to all files
5. Verify results

### Example Script
```powershell
Get-ChildItem -Path "src/components/ui/*.tsx" | ForEach-Object {
  $content = Get-Content $_.FullName -Raw
  $content = $content -replace '@radix-ui/([^@]+)@[\d\.]+', '@radix-ui/$1'
  Set-Content $_.FullName $content -NoNewline
}
```

### Prevention
- Keep useful scripts in project
- Document regex patterns
- Use find-replace tools effectively

### Impact
- **Time Saved:** 1-2 hours of manual editing
- **Quality:** Consistent changes, no typos

---

## Lesson #5: Document Decisions Immediately

**Date:** 2026-01-23  
**Context:** Migration completion  
**Severity:** 🟡 Medium

### What Happened
Created comprehensive documentation after migration complete.

### Root Cause
Good practice - documented while fresh in memory.

### Solution
**Documentation Workflow:**
1. Update `context.md` after each phase
2. Update `task.md` as tasks complete
3. Create session log at end of session
4. Add lessons learned immediately
5. Don't wait days to document

### Prevention
- Make documentation part of "task complete" definition
- Use templates for consistency
- Document as you go, not at end

### Impact
- **Time Saved:** Easier to remember details
- **Quality:** More accurate documentation

---

## 📊 Summary Statistics

- **Total Lessons:** 5
- **Critical:** 2
- **Medium:** 2
- **Low:** 1
- **Time Saved:** ~2-3 hours per session

---

## 🎯 Action Items

### Before Every Session
- [ ] Read memory files (Lesson #1)
- [ ] Review previous lessons

### During Work
- [ ] Create implementation plan first (Lesson #2)
- [ ] Test incrementally (Lesson #3)
- [ ] Use automation when possible (Lesson #4)

### After Completion
- [ ] Update documentation immediately (Lesson #5)
- [ ] Add new lessons learned
- [ ] Update session log

---

**Status:** ✅ Active lessons - Apply in every session


---

## Lesson #6: Always Restart Dev Server After Data Structure Changes

**Date:** 2026-01-23  
**Context:** Fixing mock data runtime errors  
**Severity:** 🔴 Critical

### What Happened
Fixed mock data structure in `mock.ts` but runtime error persisted because dev server was using cached old code.

### Root Cause
Next.js Fast Refresh doesn't always catch data structure changes in imported modules. Old code remained in memory.

### Solution
**After changing data structures:**
1. Stop the dev server completely
2. Start fresh dev server
3. Wait for full compilation
4. Verify no errors in logs

**Don't rely on:**
- Fast Refresh for data changes
- Hot Module Replacement for type changes
- Automatic reloading for structural changes

### Prevention
- Restart dev server after:
  - Changing type definitions
  - Modifying mock data structures
  - Updating shared constants
  - Changing configuration files
- Don't assume Fast Refresh will catch everything

### Impact
- **Time Saved:** 5-10 minutes of debugging "phantom errors"
- **Quality:** Ensures you're testing actual changes, not cached code

---

## 📊 Summary Statistics

- **Total Lessons:** 6
- **Critical:** 3
- **Medium:** 2
- **Low:** 1
- **Time Saved:** ~3-4 hours per session
