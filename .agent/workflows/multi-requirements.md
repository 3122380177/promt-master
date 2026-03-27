---
description: Handle multiple requirements in a single user message
---

# Multi-Requirements Processing Workflow

## 🎯 Purpose

When user provides multiple requirements in one message, this workflow ensures proper analysis, prioritization, and execution planning.

---

## 🔍 Pattern Detection

Trigger when user message contains:

### Vietnamese Patterns:
```
"Tôi có requirement mới:"
"Tôi có require mới:"
"Requirements mới:"
"Requirement 1:"
"Requirement 2:"
"Yêu cầu mới:"
"Tôi cần:"
```

### English Patterns:
```
"I have new requirements:"
"New requirements:"
"Requirement 1:"
"Requirement 2:"
"I need:"
```

---

## 📋 Processing Steps

### Step 1: Parse Requirements
Extract each requirement and categorize:

```markdown
🔍 REQUIREMENTS ANALYSIS:

Requirement 1: [Name] - [Type: Feature/Bug/UI/Performance]
- Description: [what user wants]
- Complexity: [Simple/Medium/Complex]
- Dependencies: [any dependencies]

Requirement 2: [Name] - [Type: Feature/Bug/UI/Performance]
- Description: [what user wants]
- Complexity: [Simple/Medium/Complex]  
- Dependencies: [any dependencies]
```

### Step 2: Prioritize Using MoSCoW
```markdown
📊 PRIORITY MATRIX:

🔴 MUST HAVE (Critical):
- [Requirements that are blocking or critical]

🟡 SHOULD HAVE (Important):
- [Requirements that are important but not critical]

🟢 COULD HAVE (Nice to have):
- [Requirements that would be nice but not essential]

⚪ WON'T HAVE (This iteration):
- [Requirements to defer to later]
```

### Step 3: Workflow Assignment
For each requirement, determine workflow:

| Type | Complexity | Workflow | Action |
|------|------------|----------|--------|
| Bug Fix | Any | Quick Flow | Fix immediately |
| UI Change | Simple | Quick Flow | Implement directly |
| UI Change | Complex | Standard Flow | Create specs + plan |
| New Feature | Any | Standard Flow | RFC + documentation |
| Performance | Simple | Quick Flow | Optimize directly |
| Performance | Complex | Standard Flow | Analysis + plan |

### Step 4: Create Execution Plan
```markdown
🚀 EXECUTION PLAN:

**Phase 1: Critical Items** (Est: X hours)
- Requirement A: [approach]
- Requirement B: [approach]

**Phase 2: Important Items** (Est: Y hours)  
- Requirement C: [approach]

**Phase 3: Nice to Have** (Est: Z hours)
- Requirement D: [approach]

**Total Estimated Time:** [X+Y+Z] hours
```

### Step 5: Get User Confirmation
```markdown
💡 RECOMMENDED APPROACH:

I suggest we tackle these in priority order:
1. Start with [critical items] first
2. Then move to [important items]
3. Finally [nice to have items]

Would you like me to:
A) Follow this priority order?
B) Focus on a specific requirement first?
C) Brainstorm approaches for complex items?
```

---

## 📝 Response Template

```markdown
## 📋 Requirements Analysis

### 🔍 Parsed Requirements:
[List each requirement with type and complexity]

### 📊 Priority Assessment:
[MoSCoW prioritization]

### 🚀 Execution Plan:
[Phased approach with time estimates]

### 💡 Recommendation:
[Suggested next steps with options for user]
```

---

## 🎯 Key Principles

1. **Always parse first** - Don't jump into implementation
2. **Prioritize clearly** - Use MoSCoW method
3. **Estimate effort** - Give realistic time estimates  
4. **Ask for direction** - Let user choose approach
5. **One phase at a time** - Don't try to do everything at once
6. **Document decisions** - Update task.md with plan

---

## 📚 Examples

### Example 1: Mixed Requirements
```
User: "Tôi có requirement mới:
Requirement 1: Thêm tính năng bookmark novels
Requirement 2: Sửa lỗi search không hiển thị kết quả  
Requirement 3: Cải thiện UI của reader page"

AI Response:
🔍 REQUIREMENTS ANALYSIS:
1. Bookmark Feature - New Feature - Complex
2. Search Bug Fix - Bug Fix - Simple  
3. Reader UI - UI Change - Medium

📊 PRIORITY:
🔴 MUST: Search Bug Fix (blocking users)
🟡 SHOULD: Reader UI (user experience)
🟢 COULD: Bookmark Feature (new functionality)

🚀 PLAN:
Phase 1: Fix search bug (30 min)
Phase 2: Improve reader UI (2 hours)
Phase 3: Implement bookmarks (4 hours)
```

### Example 2: All New Features
```
User: "Requirements mới:
1. User authentication system
2. Reading history tracking  
3. Offline reading capability"

AI Response:
🔍 All are new features requiring Standard Flow
📊 All are SHOULD HAVE for MVP
🚀 Suggest: Brainstorm each approach first, then prioritize
💡 Recommend: /brainstorm authentication system first
```

---

**Created:** [DATE]  
**Purpose:** Handle multiple requirements efficiently and systematically