---
description: Kiro Spec System workflow for template-based feature specification
---

# Kiro Spec System Workflow

## 🎯 Purpose

Handle template-based feature specification system with automated conversion from .kiro/specs to docs_spec structure.

---

## 🔍 Command Detection

### Trigger Patterns:
- **"kiro new doc"** / **"tạo spec mới"** → Create new specification
- **"kiro convert"** / **"chuyển đổi spec"** → Convert spec to docs_spec
- **"kiro latest"** / **"làm việc spec mới nhất"** → Work on latest spec

---

## 📋 Command Workflows

### 1. "kiro new doc" / "tạo spec mới"

**Purpose:** Create new feature specification folder with templates

**Steps:**
1. **Check current numbering:**
   - Read `.kiro/specs/` directory
   - Find highest numbered folder (NNN-*)
   - Calculate next available number

2. **Get feature information:**
   - Ask user for feature name (kebab-case)
   - Validate naming convention
   - Create folder: `NNN-feature-name/`

3. **Copy templates:**
   - Copy all files from `.kiro/specs/TEMPLATE/`
   - Replace placeholders with actual feature name
   - Update feature ID in all files

4. **Initialize spec:**
   - Open requirements.md for editing
   - Guide user through filling basic information
   - Update `.kiro/specs/README.md` with new highest number

**Response Format:**
```markdown
✅ **New Spec Created: NNN-feature-name**

📁 **Files Created:**
- .kiro/specs/NNN-feature-name/requirements.md
- .kiro/specs/NNN-feature-name/design.md  
- .kiro/specs/NNN-feature-name/tasks.md
- .kiro/specs/NNN-feature-name/handoff.md

🎯 **Next Steps:**
1. Fill out requirements.md with your feature requirements
2. Complete design.md with technical approach
3. Break down tasks.md with implementation plan
4. Use "kiro convert" when ready for docs_spec

**Ready to start with requirements.md?**
```

---

### 2. "kiro convert" / "chuyển đổi spec"

**Purpose:** Convert .kiro spec to docs_spec structure

**Steps:**
1. **Find latest spec:**
   - Scan `.kiro/specs/` for highest numbered folder
   - Verify all 4 files exist and are complete
   - Check handoff.md status

2. **Read spec content:**
   - Parse requirements.md for acceptance criteria
   - Extract design.md technical details
   - Process tasks.md implementation plan
   - Review handoff.md readiness

3. **Apply brainstorm if needed:**
   - Check complexity of requirements
   - If complex, suggest brainstorm workflow first
   - Apply lessons learned from process.md

4. **Generate docs_spec structure:**
   ```
   docs_spec/features/NNN-feature-name/     ← KEEP CONSISTENT NAMING (same as .kiro)
   ├── README.md              ← From handoff.md (entry point + status)
   ├── specs.md              ← From requirements.md ONLY (user requirements + acceptance criteria)
   ├── design.md             ← From design.md (technical design + architecture) - NEW!
   ├── handoff.md            ← From handoff.md (implementation guide) - NEW!
   ├── implementation-plan.md ← From tasks.md (ONLY if approved)
   └── test-plan.md          ← Generated from requirements acceptance criteria
   ```

5. **Create files following enhanced docs_spec format:**
   - **README.md:** Feature overview, status, documentation links (like normalized-api/README.md)
   - **specs.md:** User requirements + acceptance criteria ONLY (cleaner separation)
   - **design.md:** Technical design + architecture (NEW - from .kiro design.md)
   - **handoff.md:** Implementation guide + quality gates (NEW - from .kiro handoff.md)
   - **implementation-plan.md:** Tasks breakdown (only after approval)
   - **test-plan.md:** QA checklist from acceptance criteria

**IMPORTANT:** 
- **BOTH .kiro/specs AND docs_spec/features use NNN-feature-name format**
- Conversion maps: `001-template-system` → `001-template-system` (SAME NAME)
- **NEW:** Keep design.md and handoff.md separate in docs_spec for better organization

**Response Format:**
```markdown
✅ **Spec Converted: NNN-feature-name → feature-name**

📁 **Enhanced docs_spec Structure Created:**
- docs_spec/features/feature-name/README.md        ← Entry point + status
- docs_spec/features/feature-name/specs.md         ← User requirements only
- docs_spec/features/feature-name/design.md        ← Technical design + architecture
- docs_spec/features/feature-name/handoff.md       ← Implementation guide + quality gates
- docs_spec/features/feature-name/implementation-plan.md ← Tasks (if approved)
- docs_spec/features/feature-name/test-plan.md     ← QA checklist

🎯 **Ready for Implementation:**
- Follow handoff.md for implementation guidelines
- Use design.md for technical architecture
- Follow implementation-plan.md for development
- Use test-plan.md for QA validation

**Start implementation now?**
```

---

### 3. "kiro latest" / "làm việc spec mới nhất"

**Purpose:** Work on the most recent specification

**Steps:**
1. **Find latest spec:**
   - Scan `.kiro/specs/` for highest numbered folder
   - Check completion status of each file

2. **Assess current state:**
   - Determine which files are complete
   - Identify next steps needed
   - Check for any blockers

3. **Guide next action:**
   - If requirements incomplete → Help fill requirements.md
   - If design needed → Guide through design.md
   - If tasks needed → Help break down tasks.md
   - If ready → Suggest "kiro convert"

**Response Format:**
```markdown
📋 **Latest Spec: NNN-feature-name**

**Current Status:**
- ✅ requirements.md - Complete
- ⏳ design.md - In progress
- ❌ tasks.md - Not started
- ❌ handoff.md - Not started

🎯 **Recommended Next Step:**
Continue working on design.md - technical approach needed

**What would you like to work on?**
A) Continue design.md
B) Move to tasks.md  
C) Review requirements.md
D) Check overall progress
```

---

## 🔄 Integration with Existing Workflows

### Brainstorm Integration
- If spec has >3 requirements → Suggest brainstorm first
- If complex technical design → Use brainstorm for approaches
- If high-risk implementation → Brainstorm mitigation strategies

### MASTER_RULES Integration
- Follow existing trigger detection system
- Apply lessons learned from process.md
- Use standard flow for complex features
- Use quick flow for simple specs

### Memory Protocol Integration
- Update context.md when specs created/converted
- Add to task.md when implementation starts
- Log in sessions/ when major milestones reached

---

## 📊 File Templates Integration

### Template Placeholders
Replace these in copied templates:
- `[Feature Name]` → Actual feature name
- `NNN-feature-name` → Actual folder name with number
- `[YYYY-MM-DD]` → Current date
- `[X hours/days]` → Estimated effort

### Validation Rules
- Feature name must be kebab-case
- All 4 template files must exist
- handoff.md must be marked "Ready" before conversion
- No duplicate folder numbers allowed in .kiro/specs
- **docs_spec conversion:** Remove NNN- prefix (001-template-system → template-system)
- **Enhanced docs_spec structure:** 6 files (README, specs, design, handoff, implementation-plan, test-plan)
- **File content:** Must match enhanced docs_spec patterns and formatting
- **Separation of concerns:** specs.md = requirements only, design.md = technical only

---

## 🎯 Success Criteria

### For "kiro new doc":
- ✅ New numbered folder created
- ✅ All 4 template files copied
- ✅ Placeholders replaced correctly
- ✅ README.md updated with new number

### For "kiro convert":
- ✅ docs_spec structure created
- ✅ All content properly transformed
- ✅ Files follow existing docs_spec patterns
- ✅ Ready for implementation workflow

### For "kiro latest":
- ✅ Correct latest spec identified
- ✅ Status accurately assessed
- ✅ Clear next steps provided
- ✅ User guided to appropriate action

---

**Created:** [DATE]  
**Purpose:** Enable template-based feature specification workflow  
**Integration:** Works with existing .agent workflows and MASTER_RULES triggers