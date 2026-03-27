# 📚 AGENT RULES INDEX

This folder contains the complete Knowledge Base for the AI Agent.

---

## 📁 Folder Structure

```
rules/
├── 1_PROCESS/          ← Workflow, Product, Release
├── 2_TECH_CORE/        ← Architecture, Platform, API, Types, Database
├── 3_QUALITY_GATE/     ← UI/UX, Security, Testing, Performance, Git
└── 4_LEGACY/           ← Deprecated rules (archive only)
```

---

## 📋 Quick Reference

### 1_PROCESS (How We Work)

| File          | Purpose                            |
| ------------- | ---------------------------------- |
| `workflow.md` | RFC-Driven, Quick vs Standard Flow |
| `product.md`  | User Stories, DoD, Analytics, i18n |
| `release.md`  | Web CD, Mobile Store, Versioning   |

### 2_TECH_CORE (How We Build)

| File                | Purpose                                 |
| ------------------- | --------------------------------------- |
| `architect.md`      | DDD, Coding Standards, Clean Code       |
| `platform.md`       | Web vs Mobile, Offline-First, Lifecycle |
| `api-contract.md`   | OpenAPI-First, Response Envelopes       |
| `shared-types.md`   | DTO vs ViewModel, Zod, Mapping          |
| `database.md`       | Schema Design, Indexing, Migrations     |
| `error-handling.md` | Error Boundaries, Global Handlers       |

### 3_QUALITY_GATE (How We Verify)

| File                | Purpose                            |
| ------------------- | ---------------------------------- |
| `ui-ux.md`          | Design System, Tokens, A11y        |
| `security.md`       | Zero Trust, Auth, Input Validation |
| `testing.md`        | AAA Pattern, RTL, Coverage         |
| `performance.md`    | Web Vitals, React Optimization     |
| `git-convention.md` | Commits, Branches, PR Rules        |

### 4_LEGACY

Reserved for deprecated rules. Files here are for reference only.

---

## 🔗 Related Files

- `MASTER_RULES.md` - Main orchestrator (Dynamic Context Routing)
- `memory/context.md` - Current project state
- `memory/task.md` - Task queue
- `memory/lessons_learned.md` - Self-correction log
