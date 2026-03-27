# 📦 PRODUCT SPECS & DEFINITION OF DONE

Context: UX Baseline, Analytics, i18n.

---

## 1. 🎨 UX BASELINE

Every user-facing feature MUST implement:

1. **Loading State:** Skeleton or Spinner.
2. **Empty State:** Helpful illustration/text.
3. **Error State:** Message + Retry/Recovery Action.
4. **Success:** Toast or Confirmation.
5. **A11y:** Focus states, contrast, aria-labels.

---

## 2. 📊 ANALYTICS

- **Event Format:** `snake_case` (e.g., `checkout_started`).
- **Properties:** Stable keys.
- **Privacy:** NO PII (Email, Phone, Tokens, Address) in analytics logs.

---

## 3. 🌍 LOCALIZATION (i18n)

- **Strings:** Externalize ALL user strings. No hardcoding.
- **Formatting:** Use locale-aware formatters for Date/Number/Currency.

---

## 4. ✅ DEFINITION OF DONE (Feature)

A feature is DONE only when:

- [ ] Acceptance Criteria met.
- [ ] All UI States (Load/Error/Empty) implemented.
- [ ] Tests added (`testing.md`).
- [ ] Performance checked (`performance.md`).
- [ ] Security audit passed (`security.md`).
- [ ] Contract changes documented (`docs_spec`).

---

## 5. 📝 USER STORY FORMAT (Chuẩn)

### Template:

```
**[US-XXX]** As a [user type], I want to [goal] so that [benefit].

**Acceptance Criteria:**
- AC1: Given [context], when [action], then [expected result]
- AC2: ...

**Priority:** [Must/Should/Could/Won't]
**Story Points:** [1/2/3/5/8/13]
**Dependencies:** [US-YYY] (if any)
```

### Ví dụ:

```
**[US-001]** As a registered user, I want to reset my password so that I can regain access to my account.

**Acceptance Criteria:**
- AC1: Given I'm on login page, when I click "Forgot Password", then I see email input form
- AC2: Given I enter valid email, when I submit, then I receive reset email within 5 minutes
- AC3: Given I click reset link, when it's expired (>24h), then I see appropriate error

**Priority:** Must
**Story Points:** 3
**Dependencies:** None
```

---

## 6. ⚖️ MoSCoW PRIORITIZATION

| Priority   | Meaning                    | Rule                      |
| ---------- | -------------------------- | ------------------------- |
| **M**ust   | Critical for release       | Block release if not done |
| **S**hould | Important but not critical | Try to include, can defer |
| **C**ould  | Nice to have               | Include if time permits   |
| **W**on't  | Out of scope for now       | Explicitly excluded       |

**Quy tắc phân bổ:**

- **Must**: ~60% of effort
- **Should**: ~20% of effort
- **Could**: ~20% of effort

---

## 7. 🎯 EPIC vs USER STORY vs TASK

| Level          | Scope                     | Duration     | Format                  |
| -------------- | ------------------------- | ------------ | ----------------------- |
| **Epic**       | Large feature             | Weeks-Months | `EPIC-XXX: [Feature]`   |
| **User Story** | User-facing functionality | Days         | `US-XXX: As a...`       |
| **Task**       | Technical implementation  | Hours        | `TASK-XXX: [Action]...` |

**Hierarchy:**

```
EPIC-001: User Authentication
├── US-001: Login with email/password
│   ├── TASK-001: Create login form UI
│   ├── TASK-002: Implement auth API call
│   └── TASK-003: Store token securely
├── US-002: Social login (Google/Apple)
└── US-003: Password reset
```
