# 🤖 AI Agent Project Template

A comprehensive template for AI-assisted software development with structured workflows, documentation, and memory management.

---

## 📋 Overview

This template provides a complete framework for managing AI-assisted development projects with:

- **Structured workflows** for feature development
- **Memory system** for context persistence across sessions
- **Documentation templates** for RFCs, ADRs, and features
- **Quality gates** and best practices
- **Bilingual support** (English & Vietnamese)

---

## 📁 Project Structure

```
project/
├── .agent/                     ← AI Agent Configuration
│   ├── MASTER_RULES.md         ← Main orchestrator & routing
│   ├── rules/                  ← Knowledge base
│   │   ├── 1_PROCESS/          ← Workflow, product, release
│   │   ├── 2_TECH_CORE/        ← Architecture, platform, API
│   │   └── 3_QUALITY_GATE/     ← UI/UX, security, testing
│   ├── workflows/              ← Workflow guides
│   │   ├── brainstorm.md       ← Idea exploration
│   │   ├── resume-work.md      ← Session resume
│   │   └── kiro-spec-system.md ← Spec management
│   └── memory/                 ← State & learning
│       └── current/            ← Current project state
│           ├── context.md      ← Project overview
│           ├── task.md         ← Task queue
│           └── pending-issues.md ← Known issues
│
├── docs_spec/                  ← Documentation
│   ├── rfc/                    ← Request For Comments
│   ├── adr/                    ← Architecture Decision Records
│   ├── features/               ← Feature specifications
│   └── README.md               ← Documentation guide
│
└── README.md                   ← This file
```

---

## 🚀 Getting Started

### 1. Initialize Your Project

1. **Clone or copy this template**
2. **Update project information:**
   - Edit `.agent/memory/current/context.md` with your project details
   - Update tech stack information
   - Set initial goals and priorities

### 2. Configure AI Agent

The AI agent uses `.agent/MASTER_RULES.md` for dynamic context routing:

- **Trigger-based routing:** Keywords automatically load relevant rules
- **Bilingual support:** Works with English and Vietnamese
- **Memory protocol:** Maintains context across sessions

### 3. Start Development

**For new features:**
```
"Tôi muốn thêm tính năng [feature name]"
or
"I want to add [feature name]"
```

**To resume work:**
```
"Đọc context và tiếp tục"
or
"Read context and continue"
```

**For brainstorming:**
```
"/brainstorm [topic]"
```

---

## 📚 Documentation System

### RFC (Request For Comments)

Use for major architectural decisions:
- Template: `docs_spec/rfc/RFC-TEMPLATE.md`
- Naming: `RFC-NNN-title.md`

### ADR (Architecture Decision Records)

Document important technical decisions:
- Template: `docs_spec/adr/ADR-TEMPLATE.md`
- Naming: `NNN-title.md`

### Feature Specifications

Complete feature documentation:
- Template: `docs_spec/FEATURE_TEMPLATE.md`
- Structure:
  - `README.md` - Overview & status
  - `specs.md` - User requirements
  - `design.md` - Technical design
  - `handoff.md` - Implementation guide
  - `implementation-plan.md` - Task breakdown
  - `test-plan.md` - QA checklist

---

## 🔄 Workflows

### Standard Feature Development

1. **Planning Phase**
   - Create RFC for major changes
   - Get stakeholder approval
   - Document in ADR

2. **Specification Phase**
   - Create feature spec
   - Define requirements
   - Design technical approach
   - Plan implementation

3. **Implementation Phase**
   - Follow implementation plan
   - Update task tracking
   - Write tests
   - Document changes

4. **Quality Assurance**
   - Run test suite
   - Code review
   - Performance check
   - Security review

5. **Deployment**
   - Deploy to staging
   - Run smoke tests
   - Deploy to production
   - Monitor metrics

### Quick Fix Workflow

For hotfixes and small changes:
1. Identify issue
2. Implement fix
3. Test
4. Deploy
5. Update documentation

---

## 🧠 Memory System

The AI agent maintains memory across sessions:

### Current State
- `context.md` - Project overview, progress, tech stack
- `task.md` - Task queue and priorities
- `pending-issues.md` - Known bugs and warnings

### Session Logs
- Organized by date: `sessions/YYYY-MM/YYYY-MM-DD.md`
- One file per day
- Append to existing file

### Lessons Learned
- Organized by category
- Indexed in `lessons/INDEX.md`
- Prevents repeating mistakes

---

## 🎯 Best Practices

### Documentation

- **Keep it updated:** Documentation should reflect current state
- **Be specific:** Avoid vague descriptions
- **Include examples:** Code snippets, diagrams, screenshots
- **Link related docs:** Cross-reference RFCs, ADRs, features

### Code Quality

- **Follow style guide:** Consistent formatting
- **Write tests:** Aim for high coverage
- **Review code:** Peer review before merge
- **Document decisions:** Use ADRs for important choices

### Project Management

- **Update memory files:** Keep context current
- **Track tasks:** Use task.md for priorities
- **Log sessions:** Document what was done
- **Learn from mistakes:** Add to lessons learned

---

## 🔧 Customization

### Adding New Rules

1. Create rule file in appropriate folder:
   - `1_PROCESS/` - Workflow and process rules
   - `2_TECH_CORE/` - Technical architecture rules
   - `3_QUALITY_GATE/` - Quality and testing rules

2. Add triggers to `MASTER_RULES.md`

3. Document in `.agent/rules/README.md`

### Adding New Workflows

1. Create workflow file in `.agent/workflows/`
2. Add trigger detection to `MASTER_RULES.md`
3. Document usage in workflow file

### Customizing Templates

All templates are in `docs_spec/`:
- Modify to match your needs
- Keep consistent structure
- Update documentation

---

## 📖 Key Commands

### AI Agent Commands

| Command | Purpose |
|---------|---------|
| `đọc context` / `read context` | Load project state |
| `tiếp tục` / `continue` | Resume work |
| `/brainstorm [topic]` | Explore ideas |
| `kiro new doc` | Create new spec |
| `kiro convert` | Convert spec to docs |

### Trigger Keywords

See `.agent/MASTER_RULES.md` for complete list of trigger keywords in English and Vietnamese.

---

## 🌍 Language Support

This template supports both English and Vietnamese:

- **Trigger keywords:** Work in both languages
- **Documentation:** Can be written in either language
- **AI responses:** Match user's language preference

---

## 📊 Project Status

Update these sections as your project progresses:

### Current Phase
Web Application Development (Next.js + NestJS)

### Progress
- Total Tasks: 0
- Completed: 0
- In Progress: 0
- Progress: 0%

### Tech Stack
- **Frontend:** Next.js 15 (App Router) + Tailwind CSS + Shadcn/UI
- **Backend:** NestJS + Prisma + PostgreSQL
- **State:** Zustand + TanStack Query
- **Auth:** JWT + Refresh Token

### Architecture
- Monorepo structure with `apps/web` and `apps/api`
- Will be separated into different repos later
- Feature-first architecture
- Type-safe API communication

---

## 🤝 Contributing

When contributing to this template:

1. Follow existing structure
2. Update documentation
3. Add examples
4. Test workflows
5. Submit clear descriptions

---

## 📝 License

[Your license here]

---

## 🆘 Support

For questions or issues:
- Check `.agent/rules/` for guidelines
- Review `docs_spec/README.md` for documentation help
- See `.agent/workflows/` for workflow guides

---

**Created:** [DATE]  
**Version:** 1.0  
**Last Updated:** [DATE]

---

## 🎯 Quick Start Checklist

- [ ] Update `README.md` with project details
- [ ] Configure `.agent/memory/current/context.md`
- [ ] Set up tech stack in context.md
- [ ] Create first RFC (if needed)
- [ ] Initialize task.md with initial tasks
- [ ] Start development with AI agent

**Ready to build something amazing! 🚀**
