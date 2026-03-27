# 🧠 Agent Memory System

This folder contains the AI agent's memory and learning system.

---

## 📁 Folder Structure

```
memory/
├── current/           ← Current project state
│   ├── context.md     ← Project overview, tech stack, progress
│   ├── task.md        ← Task queue and priorities
│   └── pending-issues.md ← Known bugs and warnings
│
├── sessions/          ← Session logs (organized by date)
│   ├── README.md      ← Session logging guide
│   ├── SESSION-TEMPLATE.md ← Template for daily sessions
│   └── YYYY-MM/
│       ├── README.md  ← Monthly summary
│       └── YYYY-MM-DD.md ← Daily session log
│
├── lessons/           ← Lessons learned (organized by category)
│   ├── INDEX.md       ← Master index of all lessons
│   ├── process.md     ← Process and workflow lessons
│   ├── build-errors.md ← Build and compilation lessons
│   ├── architecture.md ← Architecture lessons
│   ├── config.md      ← Configuration lessons
│   ├── performance.md ← Performance lessons
│   └── ui-ux.md       ← UI/UX lessons
│
└── README.md          ← This file
```

---

## 📋 File Purposes

### Current State Files

| File                | Purpose                                    | Update Frequency |
| ------------------- | ------------------------------------------ | ---------------- |
| `context.md`        | Project overview, tech stack, progress     | Every session    |
| `task.md`           | Task queue, priorities, completion status  | Every task       |
| `pending-issues.md` | Known bugs, warnings, technical debt       | As issues arise  |

### Session Logs

- **Location:** `sessions/YYYY-MM/YYYY-MM-DD.md`
- **Purpose:** Daily work log, decisions made, problems solved
- **Format:** One file per day, append to existing file if same day

### Lessons Learned

- **Location:** `lessons/[category].md`
- **Purpose:** Document mistakes and solutions to avoid repeating them
- **Categories:** process, build-errors, config, ui-ux, performance, architecture
- **Index:** `lessons/INDEX.md` provides quick access to all lessons

**How to use:**
1. When you solve a problem, document it in the appropriate category file
2. Update `lessons/INDEX.md` with the new lesson count
3. Reference lessons at the start of each session to avoid repeating mistakes

---

## 🔄 Memory Protocol

### At Session Start

1. Read `current/context.md` - Understand project state
2. Read `current/task.md` - Know what to work on
3. Read `lessons/INDEX.md` - Avoid past mistakes

### During Work

1. Update `task.md` - Mark tasks as in-progress `[/]` or complete `[x]`
2. Update `pending-issues.md` - Document new bugs or warnings

### At Session End

1. Update `context.md` - Document what was accomplished
2. Update `task.md` - Update task status
3. Create/update `sessions/YYYY-MM/YYYY-MM-DD.md` - Log session details
4. Update `lessons/[category].md` - Add new lessons if any

---

## 🚨 Critical Rules

1. **Never skip reading lessons** - They prevent repeating mistakes
2. **Always update memory files** - Future sessions depend on accurate state
3. **One session file per day** - Append to existing file, don't create new
4. **Document lessons immediately** - Don't wait until end of session

---

## 📖 Usage Examples

### Resume Work

```
AI reads:
1. current/context.md → Project state
2. current/task.md → What to work on
3. lessons/INDEX.md → Avoid mistakes
```

### Complete Task

```
AI updates:
1. task.md → Mark task complete [x]
2. context.md → Document accomplishment
3. sessions/YYYY-MM-DD.md → Log details
```

### Learn from Mistake

```
AI updates:
1. lessons/[category].md → Add new lesson
2. lessons/INDEX.md → Update index
```

---

**Created:** [DATE]  
**Purpose:** Provide persistent memory across AI sessions
