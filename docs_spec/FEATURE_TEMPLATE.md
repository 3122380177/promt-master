# [Feature Name]

**Status:** 🔴 Planning / 🟡 In Progress / ✅ Complete  
**Phase:** [Phase Number]  
**Priority:** High / Medium / Low

---

## 📋 Overview

[Brief description of what this feature does and why it's needed]

**Key Features:**
- [Feature 1]
- [Feature 2]
- [Feature 3]

---

## 📁 Files

- [specs.md](./specs.md) - User Requirements & Acceptance Criteria
- [design.md](./design.md) - Technical Design & Architecture 🆕
- [handoff.md](./handoff.md) - Implementation Guide & Quality Gates 🆕
- [implementation-plan.md](./implementation-plan.md) - Implementation Details (after approval)
- [test-plan.md](./test-plan.md) - QA Checklist & Test Cases
- [final-report.md](./final-report.md) - Post-completion Summary (optional)

### Enhanced Structure Benefits
- **Cleaner separation:** specs.md focuses on user requirements only
- **Better organization:** Technical design separate from requirements
- **Quality focus:** handoff.md ensures implementation quality
- **Comprehensive:** All aspects covered with clear purpose

---

## 🎯 Current Status

### ✅ Completed
- [List completed items]

### 🔄 In Progress
- [List in-progress items]

### ⏳ Pending
- [List pending items]

---

## 📊 Progress

| Metric | Value |
|--------|-------|
| Requirements | [X/Y complete] |
| Implementation | [X% complete] |
| Testing | [X/Y test cases passing] |
| Documentation | [Complete/Incomplete] |

---

## 📁 Files Changed

[List of files modified during implementation]

- `path/to/file1.ext` - [Description of changes]
- `path/to/file2.ext` - [Description of changes]

---

## 🔗 Related

- [Related Feature 1](../related-feature-1/README.md)
- [Related ADR](../../adr/XXX-related-decision.md)
- [Related RFC](../../rfc/XXX-related-rfc.md)

---

**Created:** [YYYY-MM-DD]  
**Last Updated:** [YYYY-MM-DD]  
**Duration:** [Time spent on implementation]

---

## 📝 Template Usage

**To use this template:**

1. **Option 1 - Direct Creation:**
   - Copy this file to `docs_spec/features/[your-feature-name]/README.md`
   - Create all required files manually
   - Replace all `[placeholders]` with actual values

2. **Option 2 - Kiro Spec System (Recommended):** 🆕
   - Use "kiro new doc" to create `.kiro/specs/NNN-feature-name/`
   - Fill out all 4 template files (requirements, design, tasks, handoff)
   - Use "kiro convert" to generate docs_spec structure automatically
   - Review and refine generated files

3. **During Development:**
   - Update status, progress, and files as you work
   - Link to related documentation
   - Keep updated throughout development

**Required Files:**
- `README.md` (this file) - Entry point and status
- `specs.md` - User requirements and acceptance criteria
- `design.md` - Technical design and architecture 🆕
- `handoff.md` - Implementation guide and quality gates 🆕
- `test-plan.md` - QA checklist and test cases
- `implementation-plan.md` - Implementation details (after approval)

**Optional Files:**
- `final-report.md` - Post-completion summary
- `CHANGELOG.md` - Version history for complex features

**Enhanced Structure Benefits:**
- Better separation of concerns (requirements vs design vs implementation)
- Quality-focused handoff process
- Comprehensive implementation guidelines
- Consistent documentation across all features