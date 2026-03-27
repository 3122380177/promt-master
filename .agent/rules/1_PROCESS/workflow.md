# 🚀 ENTERPRISE WORKFLOW & QUALITY GATES

Context: Large Scale Web & Mobile App.
Methodology: RFC-Driven Development & Git Flow.

---

## ⚖️ FLOW SELECTION STRATEGY

1. **HOTFIX / CHORE:** ("Fix typo", "Sửa lỗi crash gấp", "Update library")
   👉 Go to **SECTION 1: QUICK FLOW**.

2. **FEATURE / REFACTOR:** ("Làm chức năng mới", "Viết lại module Auth")
   👉 Go to **SECTION 2: STANDARD FLOW (RFC-Driven)**.

---

## ⚡ SECTION 1: QUICK FLOW (Hotfix)

_Goal: Restore stability immediately._

1. **Branching:** Checkout to `hotfix/xxx`.
2. **Analyze:** Find root cause (Log trace).
3. **Fix:** Implement minimal code change.
4. **Verify:**
   - Run specific Unit Test for that function.
   - Manual Check on Simulator/Browser.
5. **Commit:** `fix: [scope] brief description`.
6. **Log:** Update `.agent/memory/current/context.md` → "Fixed critical bug X".

---

## 📋 SECTION 2: STANDARD FLOW (RFC-Driven)

_Goal: Predictability & Maintainability. Think before you code._

### 🟢 PHASE 0: RFC & TECH SPEC (The "Paper" Phase)

_Trigger: Before writing a single line of production code._
_Output: `docs_spec/rfc/[00X]-feature-name.md`_

**AI Action:** Act as a Solution Architect.

1. **Draft RFC:** Create a document covering:
   - **Context:** Why do we need this?
   - **Proposed Solution:** Logic flow, Tech stack changes.
   - **API Contract:** Request/Response JSON structure (DTOs).
   - **Database Changes:** Schema migrations.
   - **Risks:** Breaking changes? Performance impact?

2. **Review:** Ask User to Approve the RFC.
   - _Rule:_ If User says "Change logic", update RFC first. Do not code yet.

---

### 🟢 PHASE 0.5: FEATURE DOCUMENTATION (MANDATORY)

> [!IMPORTANT] 
> **Bắt buộc:** Sau khi RFC được approve, PHẢI tạo feature docs TRƯỚC KHI code.

_Trigger: RFC approved, trước khi bắt đầu implementation._
_Output: `docs_spec/features/[feature-name]/` hoặc convert từ `.kiro/specs/`_

**AI Action:** Tạo documentation structure (2 approaches):

#### Approach 1: Direct Creation

**Folder Naming Convention:**
```
docs_spec/features/NNN-feature-name/

Where NNN = (max existing number + 1), zero-padded to 3 digits
Examples:
- First feature:  001-authentication
- Second feature: 002-user-profile
- Third feature:  003-payment-flow
```

**Folder Structure:**
```
docs_spec/features/NNN-feature-name/
├── README.md              ← Entry point, status, overview
├── specs.md               ← User Requirements + Acceptance Criteria
├── design.md              ← Technical Design + Architecture
├── handoff.md             ← Implementation Guide + Quality Gates
├── implementation-plan.md ← Proposed Changes (AFTER APPROVAL)
└── test-plan.md           ← Test Strategy + QA Checklist
```

**How to determine NNN:**
1. List all folders in `docs_spec/features/`
2. Find highest number (e.g., 005)
3. Add 1 and zero-pad (e.g., 006)
4. If no folders exist, start with 001

#### Approach 2: Kiro Spec System (Recommended) 🆕
```
1. Create spec: .kiro/specs/NNN-feature-name/
2. Fill templates: requirements.md, design.md, tasks.md, handoff.md
3. Run "kiro convert" → generates docs_spec structure
4. Review generated files in docs_spec/features/feature-name/
```

> [!IMPORTANT]
> **Enhanced Structure Benefits:**
> - **specs.md:** User requirements only (cleaner separation)
> - **design.md:** Technical architecture separate from requirements
> - **handoff.md:** Implementation guidelines + quality gates
> - **Better organization:** Each file has clear, focused purpose

**Required Content:**

1. **specs.md Must Include:**
   - User Stories với acceptance criteria
   - Functional requirements
   - Success metrics
   - Out of scope items

2. **design.md Must Include:**
   - Technical architecture
   - API contracts (if applicable)
   - Database changes
   - Integration points
   - Performance considerations

3. **handoff.md Must Include:**
   - Implementation constraints
   - Quality gates và stop/ask points
   - Commands (install, test, lint)
   - Definition of Done checklist

4. **test-plan.md Must Include:**
   - Unit Test Cases
   - Integration Test Cases
   - E2E Test scenarios
   - QA Checklist

> [!CAUTION]
> **MANDATORY APPROVAL CHECKPOINT:**
> 
> **Step 1:** Tạo `implementation-plan.md` trong `docs_spec/features/[feature-name]/`
> - Document TẤT CẢ thay đổi sẽ thực hiện
> - Breakdown tasks chi tiết
> - Estimate time và risk level
> 
> **Step 2:** PRESENT PLAN TO USER
> ```
> 📋 IMPLEMENTATION PLAN CREATED
> Location: docs_spec/features/[feature-name]/implementation-plan.md
> 
> Summary:
> - [X] tasks breakdown
> - [Y] hours estimated  
> - [Risk level]
> 
> ❓ Do you approve this plan?
> - Option A: Yes, proceed
> - Option B: Modify plan first
> - Option C: Different approach
> ```
> 
> **Step 3:** WAIT FOR USER APPROVAL
> - ❌ DO NOT proceed to implementation without approval
> - ❌ DO NOT start coding
> - ❌ DO NOT execute any changes
> 
> **Step 4:** ONLY AFTER APPROVAL → Proceed to Phase 1
> 
> **⚠️ VIOLATION = INCOMPLETE WORK**
> Executing without approval violates Lesson #24 and #29

**Reference Rule Files:**
- Read & integrate relevant rules from `.agent/rules/`
- Document which rules were applied in design.md

---

### 🟡 PHASE 1: SCAFFOLDING & MOCKS

_Goal: Unblock Frontend & Backend parallel work._

1. **Branching:** `feat/feature-name`.
2. **Types:** Define TypeScript Interfaces (Domain Models & DTOs) based on RFC.
3. **Mocks:** Create Mock API handlers (MSW) or stub functions.
   - _Benefit:_ UI can be built even if Backend API isn't real yet.

---

### 🟠 PHASE 2: IMPLEMENTATION (TDD Lite)

_Goal: Clean, working code._

1. **Test First (Optional but Recommended):** Write a failing test case for the main logic hook.
2. **Implement:**
   - **Level 1 (UI):** Build Components (Dumb) using Design System (`ui-ux.md`).
   - **Level 2 (Logic):** Build Hooks (Smart) connecting to State/API (`architect.md`).
3. **Linting:** Ensure no `any` types, no console logs.

---

### 🔵 PHASE 3: QUALITY ASSURANCE (QA)

_Goal: No regressions._

1. **Automated Check:**
   - Run Type Check (`tsc`).
   - Run Tests (`npm test`).

2. **Self-Review (AI Agent):**
   - Check: Did I violate any rules in `security.md`?
   - Check: Is `architect.md` structure respected (No cross-feature imports)?

3. **Manual Verify:**
   - Web: Check Responsive (Mobile/Desktop).
   - Mobile: Check SafeArea, Keyboard handling.

---

### 🟣 PHASE 4: CLOSING & MERGE

1. **Documentation:** Update `docs_spec/features/[name]/final_report.md`.
2. **Cleanup:** Remove unused imports/comments.
3. **Commit:** `feat: implemented [feature-name]`.
4. **Memory Update:**
   - Mark `task.md` as `[x]`.
   - Update `context.md` (Feature Status: Completed).
   - **Retrospective:** Record lessons in `lessons_learned.md`.

---

## 📁 DOCUMENTATION STRUCTURE (Enterprise)

```text
docs_spec/
├── rfc/                    <-- REQUEST FOR COMMENTS (Architecture Decisions)
│   ├── 001-auth-system.md
│   └── 002-checkout-flow.md
├── features/               <-- IMPLEMENTATION DETAILS
│   └── [feature-name]/
│       ├── specs.md        <-- Requirements
│       └── test-plan.md    <-- QA Checklist
```

---

## 🛡️ QUALITY GATES (Definition of Done)

A task is **NOT** done until:

- [ ] RFC is approved.
- [ ] Code compiles without TS errors.
- [ ] Critical paths are tested.
- [ ] UI matches Design Theme (`ui-ux.md`).
- [ ] No cross-feature imports (`architect.md`).
- [ ] Security rules followed (`security.md`).
- [ ] Memory files updated (`context.md`, `task.md`).

---

## 🔀 GIT FLOW BRANCHING

| Branch Type    | Pattern   | Use Case              |
| -------------- | --------- | --------------------- |
| `main`         | Protected | Production-ready only |
| `develop`      | Protected | Integration branch    |
| `feat/xxx`     | Feature   | New features          |
| `hotfix/xxx`   | Hotfix    | Critical bug fixes    |
| `refactor/xxx` | Refactor  | Code improvements     |

**Commit Message Format:**

```
<type>(<scope>): <subject>

feat(auth): add login with Google
fix(cart): resolve quantity calculation bug
refactor(ui): extract Button component
```
