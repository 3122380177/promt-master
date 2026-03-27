---
description: How to resume work in a new conversation
---

# Resume Work Workflow

## 🚀 Quick Start Prompts

### Option 1: Continue Previous Task (Recommended)

```
Đọc context và tiếp tục task đang làm dở
```

### Option 2: Start Fresh with Context

```
Đọc context.md, task.md và lessons_learned.md, sau đó cho tôi biết status hiện tại
```

### Option 3: Specific Task

```
Đọc context và implement [tên feature cụ thể]
```

### Option 4: Brainstorm Mode

```
/brainstorm [topic] - Explore multiple approaches before implementation
```

---

## 📋 What AI Should Do

When receiving "đọc context" or "resume work":

🚨 **MANDATORY EXECUTION ORDER (NO EXCEPTIONS):**

1. **Read Core Memory:**
   - `.agent/memory/current/context.md`
   - `.agent/memory/current/task.md`
   - `.agent/memory/current/pending-issues.md`

2. **Read Lessons (CRITICAL - NEVER SKIP):**
   - `.agent/memory/lessons/INDEX.md`
   - `.agent/memory/lessons/process.md`

3. **Validate & Confirm:**
   - Confirm lessons loaded in response
   - List critical lessons for current session
   - Apply relevant lessons to current request

4. **Summarize & Proceed:**
   - Summarize current status to user
   - Ask what to continue or wait for instruction

**⚠️ SKIPPING LESSONS = INCOMPLETE WORK**
**⚠️ MUST CONFIRM LESSONS LOADED IN EVERY RESPONSE**

---

## 🎯 Trigger Keywords

These keywords should trigger automatic context reading:

| Vietnamese     | English              | Action |
| -------------- | -------------------- | ------ |
| "đọc context"  | "read context"       | Read all memory files + lessons |
| "tiếp tục"     | "continue"           | Read context + task.md + lessons |
| "resume"       | "resume"             | Read all memory files + lessons |
| "status dự án" | "project status"     | Read context + lessons + summarize |
| "đang làm gì"  | "what's in progress" | Read context + task.md + lessons |
| "/resume-work" | (slash command)      | Follow this workflow |
| "/brainstorm"  | "/brainstorm"        | Structured idea exploration |

---

## ✅ Expected AI Behavior

After reading context + lessons, AI should:

1. **Confirm Lessons Loaded:** "📚 Lessons Applied: [count] lessons from INDEX.md"
2. **List Critical Lessons:** Show 2-3 most relevant lessons for current session
3. **Summarize** current project state
4. **List** in-progress tasks from task.md
5. **Remind** any critical bugs or warnings
6. **Ask** what to continue or wait for new instruction

## 🚨 Violation Prevention

**Common Violations to Prevent:**
- Skipping lessons files when reading context
- Not confirming lessons loaded in response
- Missing trigger detection
- Not updating memory files at session end
- Speed over process compliance

**Enforcement Mechanism:**
- MASTER_RULES updated with mandatory validation
- Context.md updated with critical lessons summary
- No hooks needed - relies on trigger detection in MASTER_RULES

---

> 📅 Created: 2026-01-17  
> 📅 Updated: 2026-01-18 - Added lesson enforcement mechanisms