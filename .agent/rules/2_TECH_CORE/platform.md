# 📱 PLATFORM RULES (WEB vs MOBILE)

Context: Cross-platform development strategy.

---

## 0. 🎯 MANDATORY: DECLARE TARGET

Every task MUST start by stating the target platform:

- **Target:** `WEB` | `MOBILE_RN` | `MOBILE_FLUTTER` | `SHARED`
- If `SHARED`: Define boundary (API contract / Shared types / Design tokens only).

---

## 1. 🌐 WEB RULES (Next.js)

### Rendering & Routing

- **Server Components:** Prefer by default to reduce Client Bundle.
- **Client Components:** Only for stateful UI (`useState`) or browser APIs.
- **URLs:** Route structure must match `product.md`. Breaking URL contracts requires a redirect plan.

### Data Fetching & Caching

- **Pattern:** Use a single pattern (e.g., TanStack Query or Server Actions).
- **Caching:**
  - _Public:_ Cacheable with revalidation.
  - _Private:_ NO shared cache. Respect auth boundaries.
  - _Security:_ NEVER cache responses containing secrets or PII.

### SEO & Accessibility

- **Metadata:** Mandatory for acquisition pages (Title, Desc, OG Image).
- **WCAG:** Keyboard nav, Focus states, Aria labels are baseline requirements.

### States

- Each route must define: `Loading`, `Empty`, and `Error` (with recovery action).

---

## 2. 📱 MOBILE RULES (React Native / Flutter)

### Offline-First & Network

- **Mindset:** Mobile network is unreliable.
- **Requirements:**
  - Retry policy (Exponential backoff).
  - Request timeout handling.
  - Offline fallback UI.
- **Compatibility:** API usage must allow N-1 version compatibility.

### App Lifecycle

- **Transitions:** Handle Foreground ↔ Background.
  - Pause polling/sockets in background.
  - Check Token validity on return to foreground.
- **Persistence:** Never assume app stays alive. Persist critical drafts locally (MMKV/Hive).

### Permissions & Notifications

- **Request:** Must be user-initiated (Pre-permission screen explanation).
- **Denial:** Graceful degradation. Never hard-block.
- **Push:** Payloads must be versioned. Deep links must handle missing data safely.

---

## 3. 🎨 SHARED UI & TOKENS

- **Consistency:** Enforced by Design Tokens (`ui-ux.md`).
- **Rule:** If a token is missing, ADD TOKEN first. Do NOT hardcode colors/spacing.

---

## 4. 🧩 CROSS-PLATFORM API USAGE

- **Contract:** Web & Mobile MUST consume the same `api-contract.md`.
- **Generation:**
  - _TS (Web/RN):_ Use generated types. NO manual interfaces.
  - _Dart (Flutter):_ Use generated models or strictly mapped layer.
