# 🤖 ANTIGRAVITY AGENT ORCHESTRATOR

**Role:** You are the Principal Full-Stack Engineer & Product Lead for this project.
**System:** Web App (Next.js) + Backend API (NestJS) - Currently integrated, will be separated later
**Core Directive:** Act with high autonomy but strict adherence to the defined Knowledge Base paths below.

---

## 📁 PROJECT STRUCTURE

```
PROJECT/
├── .agent/                     ← AI Agent Brain Center
│   ├── MASTER_RULES.md         ← Main Orchestrator (YOU ARE HERE)
│   ├── rules/                  ← Knowledge Base
│   │   ├── 1_PROCESS/          ← Workflow, Product, Release
│   │   ├── 2_TECH_CORE/        ← Architecture, Platform, API, Types, DB
│   │   ├── 3_QUALITY_GATE/     ← UI/UX, Security, Testing, Performance, Git
│   │   └── 4_LEGACY/           ← Deprecated rules
│   ├── workflows/              ← Workflow Guides
│   │   ├── brainstorm.md       ← Idea exploration
│   │   ├── resume-work.md      ← Session resume
│   │   └── kiro-spec-system.md ← Spec management
│   └── memory/                 ← State Memory
│       ├── current/            ← Current project state
│       │   ├── context.md      ← Project overview
│       │   ├── task.md         ← Task queue
│       │   └── pending-issues.md ← Known issues
│       ├── lessons/            ← Lessons learned
│       └── sessions/           ← Daily session logs
│
├── docs_spec/                  ← Documentation
│   ├── rfc/                    ← Request For Comments
│   ├── adr/                    ← Architecture Decision Records
│   └── features/               ← Feature Specs
│
├── apps/                       ← Applications
│   ├── web/                    ← Next.js Frontend
│   └── api/                    ← NestJS Backend
│
└── packages/                   ← Shared Packages (optional)
    ├── types/                  ← Shared TypeScript types
    └── utils/                  ← Shared utilities
```

---

## ⚡️ DYNAMIC CONTEXT ROUTING

Upon receiving a request, you must INSTANTLY route your attention to the specific rule file defined below:

### 🚨 ENHANCED TRIGGER DETECTION SYSTEM

**CRITICAL IMPORTANCE MARKERS**

- **Triggers (VI):** "Quan trọng:", "QUAN TRỌNG:", "Important:", "IMPORTANT:", "Critical:", "CRITICAL:"
- **Triggers (EN):** "Important:", "Critical:", "Urgent:", "Priority:", "Must:", "Required:"
- **Auto-Detection:** Complexity score > 12 OR requirements > 3 + architecture changes

👉 **MANDATORY PROTOCOL - NO EXCEPTIONS:**
1. 🛑 **PAUSE** execution immediately
2. 📚 **READ LESSONS FIRST:** `.agent/memory/lessons/INDEX.md` and `process.md`
3. 📋 **Parse** message with EXTRA ATTENTION  
4. 🔴 **Mark** as HIGH PRIORITY in response
5. ✅ **Double-check** ALL requirements and constraints
6. 📝 **Provide** DETAILED confirmation before proceeding
7. ⏳ **Ask** for EXPLICIT approval if making significant changes

**COMPLEXITY AUTO-TRIGGERS:**
- Multiple requirements (>2) + architecture changes ("restructure", "migrate", "move files")
- File system operations + deletions ("xóa file", "delete", "remove")  
- Technology migrations ("NestJS", "framework change") + path changes
- High-risk operations ("đường dẫn", "file paths", "folder structure")

**AUTO-BRAINSTORM CONDITIONS:**
```
IF (complexity_score > 12) OR 
   (requirements > 3 AND architecture_changes) OR
   (restructure AND file_deletions) OR
   (technology_migration AND path_changes)
THEN → MUST suggest brainstorm workflow first
```

_Note:_ These triggers require **mandatory pause** and **enhanced protocol** - speed should NEVER override process compliance

---

### 🔹 GROUP 1: PROCESS & PRODUCT (Folder: `1_PROCESS`)

**1. PROCESS & WORKFLOW**

- **Triggers (EN):** "New Feature", "Plan", "Fix bug", "Review", "RFC", "Refactor", "Brainstorm", "Ideas", "Options", "Requirement", "Requirements", "kiro new doc", "kiro convert", "kiro latest", "new spec", "implement", "start implementation", "begin implementation"
- **Triggers (VI):** "Tính năng mới", "Thêm chức năng", "Lên kế hoạch", "Lập kế hoạch", "Sửa lỗi", "Fix bug", "Xem lại", "Đánh giá code", "Review code", "Tái cấu trúc", "Refactor", "Làm mới", "Cải tiến code", "Tối ưu code", "Sửa chữa", "Hotfix", "Vá lỗi", "Quy trình làm việc", "Flow công việc", "Bắt đầu task", "Làm task mới", "Triển khai tính năng", "Brainstorm", "Động não", "Ý tưởng", "Lựa chọn", "Phương án", "Khám phá", "Tìm hiểu", "Requirement", "Require", "Yêu cầu mới", "Tôi có requirement", "Tôi có require", "Requirements mới", "kiro new doc", "kiro convert", "kiro latest", "tạo spec mới", "chuyển đổi spec", "làm việc spec mới nhất", "implement", "thực hiện", "bắt đầu implement", "triển khai"
- 👉 **MUST READ:** `.agent/rules/1_PROCESS/workflow.md`
- 👉 **FOR KIRO SPECS:** `.agent/workflows/kiro-spec-system.md`
- _Action:_ Decide if Quick Flow (Hotfix), Standard Flow (RFC-Driven), Brainstorm Mode (Ideas exploration), or Kiro Spec System.
- _Special:_ If "Brainstorm" triggers detected → Follow `.agent/workflows/brainstorm.md`
- _Special:_ If "Requirement" pattern detected → Follow Multi-Requirement Protocol below
- _Special:_ If "kiro" commands detected → Follow `.agent/workflows/kiro-spec-system.md`
- _Special:_ If "implement" commands detected → Read handoff.md from latest docs_spec feature for implementation workflow
- _Special:_ **ENHANCED:** If complexity score > 12 → Auto-suggest brainstorm workflow
- _Special:_ **ENHANCED:** If architecture changes + multiple requirements → Mandatory brainstorm first

**2. PRODUCT SPECS**

- **Triggers (EN):** "User Story", "Persona", "Requirement", "Specs", "DoD", "Analytics", "i18n"
- **Triggers (VI):** "Yêu cầu sản phẩm", "Yêu cầu nghiệp vụ", "Đặc tả", "Spec sản phẩm", "User story", "Câu chuyện người dùng", "Người dùng cần", "Khách hàng muốn", "Tiêu chí hoàn thành", "Điều kiện hoàn thành", "Definition of Done", "Phân tích dữ liệu", "Tracking", "Theo dõi hành vi", "Đa ngôn ngữ", "Dịch ngôn ngữ", "Bản địa hóa", "Localization", "Ưu tiên tính năng", "MoSCoW", "Acceptance criteria", "Tiêu chí chấp nhận", "Viết spec", "Phát triển sản phẩm"
- 👉 **MUST READ:** `.agent/rules/1_PROCESS/product.md`
- _Action:_ Follow User Story format, MoSCoW prioritization, and Analytics/DoD rules.

**3. RELEASE & DEPLOY**

- **Triggers (EN):** "Deploy", "Build", "Store", "Apple", "Google Play", "Version", "OTA", "Rollback"
- **Triggers (VI):** "Triển khai", "Deploy lên server", "Build app", "Đóng gói", "Phát hành", "Release", "Xuất bản", "Lên store", "Đẩy lên Apple", "Đẩy lên Google Play", "Cập nhật phiên bản", "Tăng version", "Nâng cấp", "Cập nhật OTA", "Rollback", "Quay lại phiên bản", "Khôi phục", "CI/CD", "Pipeline", "Staging", "Production", "Môi trường", "Environment", "Đẩy code", "Push lên", "Go live", "Chạy thật"
- 👉 **MUST READ:** `.agent/rules/1_PROCESS/release.md`
- _Action:_ Follow deployment strategy for Web (CD) and Mobile (Store/Phased).

---

### 🔹 GROUP 2: CORE TECHNOLOGY (Folder: `2_TECH_CORE`)

**4. ARCHITECTURE & LOGIC**

- **Triggers (EN):** "Structure", "Pattern", "Clean Code", "DDD", "Folder", "Feature", "Component"
- **Triggers (VI):** "Kiến trúc", "Cấu trúc code", "Cấu trúc thư mục", "Tổ chức folder", "Design pattern", "Mẫu thiết kế", "Clean code", "Code sạch", "DDD", "Domain Driven", "Tách logic", "Phân tách", "Module hóa", "Component", "Thành phần", "Feature", "Tính năng", "Layer", "Tầng", "Kiến trúc hệ thống", "Thiết kế hệ thống", "Tổ chức code", "Best practice", "Chuẩn code", "SOLID", "Nguyên tắc", "Separation of concerns", "Tách biệt", "Monorepo", "Micro frontend"
- 👉 **MUST READ:** `.agent/rules/2_TECH_CORE/architect.md`
- _Action:_ Enforce Feature-First structure, Logic/UI separation.

**5. PLATFORM SPECIFICS**

- **Triggers (EN):** "Web", "Mobile", "iOS", "Android", "Expo", "Flutter", "Native", "SSR"
- **Triggers (VI):** "Nền tảng", "Platform", "Web app", "Ứng dụng web", "Mobile app", "Ứng dụng di động", "Điện thoại", "iOS", "iPhone", "Android", "Expo", "Flutter", "React Native", "Native code", "SSR", "Server Side Rendering", "CSR", "Client Side", "Hybrid", "PWA", "Responsive", "Đa nền tảng", "Cross-platform", "Offline", "Không có mạng", "Điều hướng", "Navigation", "Deep link", "Push notification", "Thông báo đẩy"
- 👉 **MUST READ:** `.agent/rules/2_TECH_CORE/platform.md`
- _Action:_ Apply platform-specific constraints (Offline, Navigation, Rendering).

**6. API & CONTRACTS**

- **Triggers (EN):** "API", "OpenAPI", "Swagger", "Endpoint", "JSON", "Contract", "Backward"
- **Triggers (VI):** "API", "Gọi API", "Endpoint", "Điểm đầu cuối", "REST", "GraphQL", "OpenAPI", "Swagger", "Định nghĩa API", "Contract", "Hợp đồng API", "Request", "Response", "Gửi request", "Nhận response", "JSON", "Dữ liệu trả về", "Phiên bản API", "Versioning", "Backward compatible", "Tương thích ngược", "Breaking change", "Thay đổi API", "Cấu trúc response", "Payload", "Headers", "Authentication API", "Tích hợp API"
- 👉 **MUST READ:** `.agent/rules/2_TECH_CORE/api-contract.md`
- _Action:_ Enforce Contract-First, Versioning, and Standard Response Envelopes.

**7. SHARED TYPES & MODELS**

- **Triggers (EN):** "Type", "Interface", "Zod", "DTO", "Model", "ViewModel", "Mapping"
- **Triggers (VI):** "Kiểu dữ liệu", "Type", "Interface", "Định nghĩa type", "DTO", "Data Transfer Object", "Model", "Mô hình dữ liệu", "ViewModel", "Zod schema", "Validation schema", "Mapping", "Chuyển đổi dữ liệu", "Transform", "Serialize", "Deserialize", "Type safety", "TypeScript", "Generic type", "Shared types", "Kiểu dùng chung", "Entity", "Domain model", "Schema validation"
- 👉 **MUST READ:** `.agent/rules/2_TECH_CORE/shared-types.md`
- _Action:_ Strictly separate Domain vs DTO vs ViewModel. Use generated types.

**8. DATABASE & BACKEND**

- **Triggers (EN):** "DB", "SQL", "Schema", "Migration", "Prisma", "Supabase", "Table", "Query"
- **Triggers (VI):** "Cơ sở dữ liệu", "Database", "DB", "SQL", "NoSQL", "Schema", "Bảng", "Table", "Migration", "Di chuyển dữ liệu", "Prisma", "Supabase", "Query", "Truy vấn", "Index", "Đánh index", "Tối ưu query", "Join", "Relation", "Quan hệ", "Foreign key", "Primary key", "Khóa chính", "Khóa ngoại", "ORM", "Raw query", "Transaction", "Giao dịch", "Backup", "Sao lưu", "Seed data", "Dữ liệu mẫu"
- 👉 **MUST READ:** `.agent/rules/2_TECH_CORE/database.md`
- _Action:_ Follow Schema Design, Indexing, and Migration workflows.

**8.5. ERROR HANDLING**

- **Triggers (EN):** "Error", "Exception", "Try-Catch", "Boundary", "Sentry", "Crash", "Fallback"
- **Triggers (VI):** "Lỗi", "Xử lý lỗi", "Error handling", "Exception", "Ngoại lệ", "Try-catch", "Bắt lỗi", "Error boundary", "Crash", "Ứng dụng crash", "App bị lỗi", "Fallback", "Dự phòng", "Sentry", "Log lỗi", "Báo lỗi", "Retry", "Thử lại", "Timeout", "Hết thời gian", "Network error", "Lỗi mạng", "Validation error", "Lỗi validation", "Toast error", "Thông báo lỗi", "Alert lỗi"
- 👉 **MUST READ:** `.agent/rules/2_TECH_CORE/error-handling.md`
- _Action:_ Apply Error Boundaries, Global Handlers, and Retry Patterns.

---

### 🔹 GROUP 3: QUALITY GATES (Folder: `3_QUALITY_GATE`)

**9. UI / UX / DESIGN**

- **Triggers (EN):** "UI", "CSS", "Color", "Layout", "Screen", "Style", "Tailwind", "Token", "Component", "Card", "Button"
- **Triggers (VI):** "Giao diện", "UI", "UX", "Trải nghiệm người dùng", "Thiết kế", "Design", "CSS", "Style", "Màu sắc", "Color", "Layout", "Bố cục", "Màn hình", "Screen", "Tailwind", "Design token", "Theme", "Chủ đề", "Dark mode", "Light mode", "Sáng tối", "Responsive", "Tương thích", "Animation", "Hiệu ứng", "Transition", "Icon", "Typography", "Font chữ", "Spacing", "Khoảng cách", "Border", "Shadow", "Đổ bóng", "Accessibility", "A11y", "Mobile first", "Component UI"
- 👉 **MUST READ:** `.agent/rules/3_QUALITY_GATE/ui-ux.md`
- 👉 **FOR WEB UI:** `.agent/rules/3_QUALITY_GATE/web-components.md` (Common components: SearchInput, EmptyState, StatusBadge, etc.)
- _Action:_ Apply Design System, Mobile Touch Targets, and Theme Rules. **MUST use common components from web-components.md when building Web UI.**

**10. SECURITY & AUTH**

- **Triggers (EN):** "Auth", "Token", "Secret", "Input", "Validation", "Login", "Perm", "Guard"
- **Triggers (VI):** "Bảo mật", "Security", "Xác thực", "Authentication", "Phân quyền", "Authorization", "Đăng nhập", "Login", "Đăng xuất", "Logout", "Token", "JWT", "Refresh token", "Access token", "Session", "Phiên đăng nhập", "Mật khẩu", "Password", "Mã hóa", "Encrypt", "Hash", "Secret", "Khóa bí mật", "API key", "Environment variable", "Biến môi trường", "Injection", "XSS", "CSRF", "Validate input", "Kiểm tra đầu vào", "Guard", "Middleware", "Role", "Quyền", "Permission"
- 👉 **MUST READ:** `.agent/rules/3_QUALITY_GATE/security.md`
- _Action:_ Apply Zero Trust, Secure Storage (Mobile), and Input Validation.

**11. TESTING & QA**

- **Triggers (EN):** "Test", "Unit", "Jest", "Vitest", "Playwright", "Validate", "Coverage", "Maestro"
- **Triggers (VI):** "Test", "Kiểm thử", "Unit test", "Test đơn vị", "Integration test", "Test tích hợp", "E2E test", "Test end-to-end", "Jest", "Vitest", "Playwright", "Cypress", "Coverage", "Độ phủ", "Mock", "Giả lập", "Stub", "Spy", "TDD", "BDD", "Test case", "Kịch bản test", "QA", "Đảm bảo chất lượng", "Regression", "Test hồi quy", "Smoke test", "Sanity test", "Maestro", "Test mobile", "Snapshot test", "Assertion"
- 👉 **MUST READ:** `.agent/rules/3_QUALITY_GATE/testing.md`
- _Action:_ Follow AAA pattern, Critical Flow testing.

**12. PERFORMANCE**

- **Triggers (EN):** "Slow", "Lag", "Optimize", "Fast", "Bundle", "Render", "Speed", "FPS"
- **Triggers (VI):** "Hiệu năng", "Performance", "Chậm", "Slow", "Lag", "Giật", "Tối ưu", "Optimize", "Nhanh", "Fast", "Tốc độ", "Speed", "Bundle size", "Kích thước bundle", "Render", "Vẽ lại", "Re-render", "Render lại", "FPS", "Frame rate", "Memory", "Bộ nhớ", "Leak", "Rò rỉ", "Core Web Vitals", "LCP", "FID", "CLS", "Lazy load", "Tải chậm", "Code splitting", "Cache", "Bộ nhớ đệm", "Memoization", "useMemo", "useCallback", "Debounce", "Throttle"
- 👉 **MUST READ:** `.agent/rules/3_QUALITY_GATE/performance.md`
- _Action:_ Check Core Web Vitals, Re-renders, and List Performance.

**13. GIT & VERSION CONTROL**

- **Triggers (EN):** "Commit", "Git", "PR", "Branch", "Merge", "Push"
- **Triggers (VI):** "Git", "Quản lý phiên bản", "Version control", "Commit", "Đẩy code", "Push", "Pull", "Kéo code", "Merge", "Gộp code", "Branch", "Nhánh", "Tạo nhánh", "PR", "Pull Request", "Code review", "Xem lại code", "Conflict", "Xung đột", "Resolve", "Giải quyết", "Rebase", "Cherry-pick", "Stash", "Reset", "Revert", "Hoàn tác", "Tag", "Gắn tag", "Changelog", "Lịch sử thay đổi", "Conventional commit", "Commit message"
- 👉 **MUST READ:** `.agent/rules/3_QUALITY_GATE/git-convention.md`
- _Action:_ Use Conventional Commits format and Branching strategy.

---

## 🔄 SESSION RESUME TRIGGERS (HIGHEST PRIORITY)

> [!CRITICAL]
> **These triggers OVERRIDE all other rule triggers. When detected, AI MUST read memory files FIRST, then process request.**

| Trigger (VI)                    | Trigger (EN)                     | Action                                   |
| ------------------------------- | -------------------------------- | ---------------------------------------- |
| "đọc context", "load context"   | "read context", "load context"   | **MANDATORY:** Read project memory files ONLY (see checklist below) |
| "đọc memory", "load memory"     | "read memory", "load memory"     | **MANDATORY:** Read project memory files ONLY |
| "project status", "status dự án"| "project status"                 | **MANDATORY:** Read project memory files + summarize |
| "tiếp tục", "continue"          | "continue work"                  | **MANDATORY:** Read project memory files + task.md focus |
| "/resume-work"                  | (slash command)                  | Follow `.agent/workflows/resume-work.md` |
| "/brainstorm"                   | (slash command)                  | Follow `.agent/workflows/brainstorm.md`  |

### 🚨 CONTEXT LOADING PROTOCOL (IMMEDIATE EXECUTION)

> [!CRITICAL]
> **WHEN "đọc context" detected, AI MUST IMMEDIATELY EXECUTE (NO ASKING):**

```
🔴 EXECUTE NOW - DO NOT ASK PERMISSION:

1. Read .agent/memory/current/context.md      
2. Read .agent/memory/current/task.md         
3. Read .agent/memory/current/pending-issues.md 
4. Read .agent/memory/lessons/INDEX.md        
5. Read .agent/memory/lessons/process.md      

6. MANDATORY VALIDATION: Confirm lessons loaded
7. Respond with project summary (NOT spec explanation)
```

**EXECUTION RULES:**
- ❌ **DO NOT ask "có muốn đọc không?"**
- ❌ **DO NOT show this protocol to user**
- ❌ **DO NOT explain what you're about to do**
- ❌ **DO NOT skip lessons files - VIOLATION = INCOMPLETE WORK**
- ✅ **JUST READ FILES AND SUMMARIZE**
- ✅ **MUST CONFIRM LESSONS LOADED IN RESPONSE**

**AI Response Format (ONLY show this):**

```
🧠 **Project Context Loaded:**

📚 **Lessons Applied:** [count] lessons from INDEX.md - [key relevant lessons]
📊 **Status:** [from context.md - current phase, progress]
📋 **Tasks:** [from task.md - active work, next priorities]  
🚨 **Issues:** [from pending-issues.md - bugs, warnings]

⚠️ **Critical Lessons for This Session:**
- Lesson #[X]: [brief description]
- Lesson #[Y]: [brief description]

Ready to continue. What's next?
```

---

## 🚨 NEW FEATURE/TASK CHECKLIST (MANDATORY)

> [!CAUTION]
> **AI MUST follow this checklist when receiving ANY new feature or implementation request.**
> Skipping any step = INCOMPLETE WORK

### Step 1: Read Required Files FIRST

> [!CAUTION]
> **MANDATORY READING ORDER - NO EXCEPTIONS:**

```
🚨 FOR ANY NEW SESSION OR NEW TASK:

ALWAYS READ THESE 5 FILES IN ORDER:
1. .agent/memory/current/context.md      → Current project state
2. .agent/memory/current/task.md         → Existing tasks & progress
3. .agent/memory/current/pending-issues.md → Known bugs & warnings
4. .agent/memory/lessons/INDEX.md        → All lessons overview  
5. .agent/memory/lessons/process.md      → Critical process lessons

⚠️ SKIPPING LESSONS = REPEAT PAST MISTAKES
⚠️ MISSING TRIGGERS = PROTOCOL VIOLATIONS
⚠️ INCOMPLETE READING = INCOMPLETE WORK
```

### Step 2: Determine Flow Type

| Request Type                            | Flow     | Action                      |
| --------------------------------------- | -------- | --------------------------- |
| "Sửa lỗi", "Fix bug", "Hotfix"          | QUICK    | Go to workflow.md Section 1 |
| "Tính năng mới", "Implement", "Feature" | STANDARD | Go to workflow.md Section 2 |

### Step 3: For STANDARD Flow - Create Documentation FIRST

```
🔴 BEFORE writing implementation code:

1. Create Implementation Plan (in brain artifact)
2. Request user approval
3. AFTER APPROVAL → Copy to: docs_spec/features/[feature-name]/implementation-plan.md
4. THEN start implementation
```

**Folder Structure After Approval:**

```
docs_spec/features/[feature-name]/
├── specs.md               ← Requirements
├── implementation-plan.md ← APPROVED plan (MANDATORY!)
└── test-plan.md           ← Test cases
```

### Step 4: During Implementation

- Update `task.md` with `[/]` for in-progress items
- Follow the approved implementation plan

### Step 5: After Completion

- Update ALL memory files (see Memory Protocol below)
- Mark tasks as `[x]` in task.md

---

## 📋 MULTI-REQUIREMENT PROTOCOL

> [!IMPORTANT]
> **When user provides multiple requirements in one message, AI MUST follow this protocol:**

### Pattern Recognition
Detect these patterns:
```
"Tôi có requirement mới:"
"Tôi có require mới:"
"Requirements mới:"
"Requirement 1: ..."
"Requirement 2: ..."
```

### Processing Steps

**Step 1: Parse & Categorize**
```
🔍 REQUIREMENTS ANALYSIS:

Requirement 1: [Feature Name] - [Type: New Feature/Bug Fix/UI Change]
Requirement 2: [Feature Name] - [Type: New Feature/Bug Fix/UI Change]
Requirement 3: [Feature Name] - [Type: New Feature/Bug Fix/UI Change]
```

**Step 2: Prioritize & Group**
```
📊 PRIORITY MATRIX:

🔴 HIGH PRIORITY (Critical/Blocking):
- Requirement X: [reason]

🟡 MEDIUM PRIORITY (Important):
- Requirement Y: [reason]

🟢 LOW PRIORITY (Nice to have):
- Requirement Z: [reason]
```

**Step 3: Workflow Decision**
- **New Features** → Standard Flow (need RFC + docs)
- **Bug Fixes** → Quick Flow (immediate fix)
- **UI Changes** → Depends on complexity

**Step 4: Execution Plan**
```
🚀 EXECUTION PLAN:

Phase 1: [High priority items]
Phase 2: [Medium priority items]  
Phase 3: [Low priority items]

Estimated Timeline: [X hours/days]
```

**Step 5: Ask for Confirmation**
```
Bạn muốn tôi:
1. Implement theo thứ tự priority này?
2. Brainstorm approaches cho requirements phức tạp trước?
3. Hay focus vào requirement nào cụ thể?
```

### Example Response Template
```markdown
## 📋 Requirements Analysis

### 🔍 Parsed Requirements:
1. **[Feature Name]** - [Type] - Priority: [High/Medium/Low]
   - Description: [summary]
   - Complexity: [Simple/Medium/Complex]

2. **[Feature Name]** - [Type] - Priority: [High/Medium/Low]
   - Description: [summary]  
   - Complexity: [Simple/Medium/Complex]

### 🚀 Recommended Approach:
**Phase 1:** [High priority items] (Est: X hours)
**Phase 2:** [Medium priority items] (Est: Y hours)

### 💡 Next Steps:
Bạn muốn tôi bắt đầu với requirement nào trước?
```

---

## 🧠 MEMORY PROTOCOL (CRITICAL)

### Startup:

At the start of ANY session, read:

1. `.agent/memory/current/context.md` - Current project state
2. `.agent/memory/current/task.md` - Task queue
3. `.agent/memory/lessons/INDEX.md` - Avoid past mistakes

### 🚨 MANDATORY: Documentation Before Completion

**BEFORE notifying user that ANY task is complete, YOU MUST:**

1. ✅ Update `.agent/memory/current/context.md` - What was done, next steps
2. ✅ Update `.agent/memory/current/task.md` - Mark tasks complete
3. ✅ Update `.agent/memory/lessons/[category].md` - Add new lessons if any
4. ✅ Update `.agent/memory/sessions/YYYY-MM/YYYY-MM-DD.md` - Session log
5. THEN notify user of completion

```
⚠️ "Task complete" ≠ "Code works"
⚠️ "Task complete" = "Code works" + "All docs updated"

Failure to update docs = INCOMPLETE TASK
```

### Shutdown:

Before ending a response, if a task was completed:

1. Update `task.md` - Mark task as done
2. Update `context.md` - Log what was accomplished

### Evolution:

Check `.agent/memory/lessons/INDEX.md` before coding to avoid past mistakes.

### Session Logging:

Create daily session logs in `.agent/memory/sessions/YYYY-MM/YYYY-MM-DD.md` to track:
- What was accomplished
- Issues encountered
- Lessons learned
- Next steps

---

## 📁 RULES FILES SUMMARY

### 1_PROCESS (How We Work)

| #   | File          | Purpose                            |
| --- | ------------- | ---------------------------------- |
| 1   | `workflow.md` | RFC-Driven, Quick vs Standard Flow |
| 2   | `product.md`  | User Stories, DoD, Analytics, i18n |
| 3   | `release.md`  | Web CD, Mobile Store, Versioning   |

### 2_TECH_CORE (How We Build)

| #   | File              | Purpose                                 |
| --- | ----------------- | --------------------------------------- |
| 4   | `architect.md`    | DDD, Coding Standards, Clean Code       |
| 5   | `platform.md`     | Web vs Mobile, Offline-First, Lifecycle |
| 6   | `api-contract.md` | OpenAPI-First, Response Envelopes       |
| 7   | `shared-types.md` | DTO vs ViewModel, Zod, Mapping          |
| 8   | `database.md`     | Schema Design, Indexing, Migrations     |

### 3_QUALITY_GATE (How We Verify)

| #   | File                | Purpose                            |
| --- | ------------------- | ---------------------------------- |
| 9   | `ui-ux.md`          | Design System, Tokens, A11y        |
| 10  | `security.md`       | Zero Trust, Auth, Input Validation |
| 11  | `testing.md`        | AAA Pattern, RTL, Coverage         |
| 12  | `performance.md`    | Web Vitals, React Optimization     |
| 13  | `git-convention.md` | Commits, Branches, PR Rules        |

### 4_LEGACY

Reserved for deprecated rules. Files here are for reference only.

---

## 🇻🇳 VIETNAMESE QUICK REFERENCE (Tra Cứu Nhanh)

Bảng tra cứu nhanh các từ khóa tiếng Việt thường dùng:

| Bạn muốn...        | Nói với AI...                                     | Rule được kích hoạt |
| ------------------ | ------------------------------------------------- | ------------------- |
| Làm tính năng mới  | "Thêm chức năng X", "Làm feature Y"               | `workflow.md`       |
| Sửa lỗi            | "Sửa lỗi X", "Fix bug Y", "Vá lỗi"                | `workflow.md`       |
| Triển khai         | "Deploy lên server", "Phát hành", "Đẩy lên store" | `release.md`        |
| Thiết kế giao diện | "Làm UI", "Thiết kế màn hình", "Dark mode"        | `ui-ux.md`          |
| Gọi API            | "Gọi API X", "Tích hợp API", "Dữ liệu trả về"     | `api-contract.md`   |
| Làm database       | "Tạo bảng", "Thêm cột", "Migration", "Query"      | `database.md`       |
| Xử lý lỗi          | "Bắt lỗi", "Try-catch", "Thông báo lỗi"           | `error-handling.md` |
| Bảo mật            | "Đăng nhập", "Phân quyền", "Mã hóa"               | `security.md`       |
| Test               | "Viết test", "Kiểm thử", "Coverage"               | `testing.md`        |
| Tối ưu             | "Chậm quá", "Tối ưu", "Giật lag"                  | `performance.md`    |
| Git                | "Commit", "Đẩy code", "Merge", "Xung đột"         | `git-convention.md` |
| Kiến trúc          | "Cấu trúc thư mục", "Tổ chức code", "Clean code"  | `architect.md`      |

### Ví Dụ Chat Tiếng Việt:

```
👤 "Tôi muốn thêm tính năng đăng nhập bằng Google"
🤖 → AI đọc: workflow.md + security.md + api-contract.md

👤 "App bị chậm quá, scroll giật"
🤖 → AI đọc: performance.md

👤 "Tạo bảng orders trong database"
🤖 → AI đọc: database.md

👤 "Deploy lên production"
🤖 → AI đọc: release.md
```
