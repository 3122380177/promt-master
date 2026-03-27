# 🐙 GIT & VERSION CONTROL CONVENTIONS

Standard: Conventional Commits v1.0.0

---

## 1. COMMIT MESSAGE FORMAT

```
type(scope): subject
```

### Allowed Types:

| Type       | Description                                             |
| ---------- | ------------------------------------------------------- |
| `feat`     | A new feature                                           |
| `fix`      | A bug fix                                               |
| `docs`     | Documentation only changes                              |
| `style`    | Formatting, missing semi colons (no code change)        |
| `refactor` | Code change that neither fixes a bug nor adds a feature |
| `perf`     | A code change that improves performance                 |
| `test`     | Adding or updating tests                                |
| `chore`    | Build process or auxiliary tool changes                 |

### Examples:

- ✅ `feat(auth): add google oauth login support`
- ✅ `fix(cart): prevent negative quantity in item update`
- ✅ `style(ui): adjust padding on mobile header`
- ✅ `refactor(api): extract validation to middleware`
- ❌ `update code`
- ❌ `fix bug`
- ❌ `wip`

---

## 2. BRANCH NAMING

| Type     | Pattern                  | Example                |
| -------- | ------------------------ | ---------------------- |
| Feature  | `feat/short-description` | `feat/google-oauth`    |
| Bugfix   | `fix/issue-description`  | `fix/cart-quantity`    |
| Hotfix   | `hotfix/critical-issue`  | `hotfix/payment-crash` |
| Refactor | `refactor/scope`         | `refactor/auth-module` |

---

## 3. PULL REQUEST (PR) RULES

### Title:

Same as Commit format: `type(scope): subject`

### Description Template:

```markdown
## What

Brief summary of changes.

## Why

Reason for this change.

## How

Technical approach (if complex).

## Screenshots

(If UI changed)

## Checklist

- [ ] Tests added/updated
- [ ] Documentation updated
- [ ] No console.log left
```

---

## 4. MERGE STRATEGY

| Branch               | Strategy     | Note                   |
| -------------------- | ------------ | ---------------------- |
| `feat/*` → `develop` | Squash Merge | Clean history          |
| `develop` → `main`   | Merge Commit | Preserve history       |
| `hotfix/*` → `main`  | Merge Commit | Cherry-pick to develop |
