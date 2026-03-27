---
trigger: always_on
---

# 🛡️ ENTERPRISE SECURITY & COMPLIANCE

Context: Zero Trust Architecture, OWASP Top 10, GDPR/PII Compliance.
Platforms: Next.js (Web) & React Native (Mobile).

## 1. 🔐 AUTHENTICATION & STORAGE (The "Golden Rule")

### A. Token Storage Strategy (Strict Separation)

- **WEB:**
  - ✅ **Access Token:** Stored in memory (variable) or HTTPOnly Cookie.
  - ✅ **Refresh Token:** MUST be `HTTPOnly`, `Secure`, `SameSite=Strict` Cookie.
  - ❌ **NEVER** store sensitive tokens in `localStorage` or `sessionStorage` (Vulnerable to XSS).
- **MOBILE (React Native):**
  - ✅ **Use:** `expo-secure-store` (iOS Keychain / Android Keystore).
  - ❌ **NEVER:** Use `AsyncStorage` for tokens (It is unencrypted plain text).
  - ❌ **NEVER:** Hardcode API Keys in JS bundle.

### B. Session Management

- **Expiration:** Access tokens max 15-30 mins. Refresh tokens max 7-14 days.
- **Rotation:** Implementing Refresh Token Rotation (Old refresh token becomes invalid instantly after use).
- **Logout:** Must invalidate tokens on the Server/DB side (Blacklisting), not just clear client storage.

---

## 2. 🛡️ API & NETWORK SECURITY

### A. Input Validation (First Line of Defense)

- **Rule:** Trust NO ONE. Validate ALL incoming data (Body, Query Params, URL Params).
- **Tool:** Use **Zod** for schema validation.
  ```typescript
  // ✅ Good: Strict validation
  const loginSchema = z.object({
    email: z.string().email(),
    password: z
      .string()
      .min(8)
      .regex(/[#?!@$%^&*-]/),
  });
  ```
- **Sanitization:** Strip HTML tags from user input to prevent Stored XSS.

### B. Headers & Transport

- **HTTPS:** Enforce HTTPS everywhere (HSTS).
- **CORS:** Whitelist specific domains. NEVER use `Access-Control-Allow-Origin: *` in production.
- **Security Headers:** Use `helmet` (Express) or Next.js Config:
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: DENY` (Clickjacking protection)
  - `Content-Security-Policy` (CSP): Restrict script sources.

### C. Rate Limiting (DDoS Protection)

- Implement per-IP rate limiting on API Routes (e.g., `upstash/ratelimit`).
- Stricter limits on Auth endpoints (Login/Register) to prevent Brute Force.

---

## 3. 📱 MOBILE SPECIFIC SECURITY

### A. Jailbreak/Root Detection

- Check if device is rooted/jailbroken using `expo-device` or native modules.
- _Action:_ Disable sensitive features (e.g., Fingerprint Login) on rooted devices.

### B. Screen Shielding

- Prevent OS form taking screenshots of sensitive screens (e.g., Payment/OTP).
- Use `expo-screen-capture` -> `preventScreenCaptureAsync()`.

### C. SSL Pinning (Advanced)

- Prevent Man-In-The-Middle (MITM) attacks by verifying server certificate hash.

---

## 4. 💉 DATA PROTECTION & VULNERABILITIES

### A. Injection Attacks (SQL/NoSQL)

- **Rule:** NEVER concatenate strings to build queries.
- ✅ **Use:** ORM (Prisma/Drizzle) or Parameterized Queries.
  - _Bad:_ `db.query("SELECT * FROM users WHERE name = " + input)`
  - _Good:_ `db.user.findFirst({ where: { name: input } })`

### B. XSS (Cross-Site Scripting)

- **React Default:** React escapes content by default.
- **Danger Zone:** NEVER use `dangerouslySetInnerHTML` unless content is sanitized by `dompurify` first.

### C. CSRF (Cross-Site Request Forgery)

- Web forms ensuring state modifying requests (POST/PUT/DELETE) use CSRF Tokens or `SameSite` cookies.

---

## 5. 👁️ LOGGING & PII (Data Privacy)

### A. What NOT to Log (Redaction Rules)

- ❌ Passwords (Plain or Hashed).
- ❌ API Tokens / Refresh Tokens.
- ❌ Credit Card Numbers (PCI-DSS).
- ❌ PII (Personally Identifiable Information) like User Real Address/Phone in public logs.

### B. Audit Trails

- Log critical actions: "User A changed Role of User B", "Failed Login Attempt".
- Include: `Timestamp`, `IP Address`, `UserAgent`, `Action`, `ResourceID`.

---

## 6. 🔑 SECRETS MANAGEMENT

- **Environment:** Access via `process.env`.
- **Commit:** Add `.env*` to `.gitignore`.
- **Exposure:**
  - Prefix `NEXT_PUBLIC_` or `EXPO_PUBLIC_` ONLY for non-sensitive data (Analytics ID).
  - Secret Keys (Stripe Secret, Database URL) must NEVER have this prefix.

---

## 7. 🔐 AUTHENTICATION PATTERNS (Project-Specific)

### A. Frontend-Only Authentication (MVP/Demo)

**Current Implementation:**
- React Context API for global state management
- localStorage for session persistence
- Mock authentication for prototyping

**Architecture:**
```
AuthContext (Global State)
  ├─ User state management
  ├─ Login/Signup/Logout functions
  └─ localStorage persistence
       │
       ├─ Auth Pages (Login, Signup, Onboarding)
       └─ Auth Guards (Protected routes, Modals)
```

**LocalStorage Keys:**
- `prompt_library_users` → Array<User> (all registered users)
- `prompt_library_current_user` → User (currently logged in user)

**User Data Model:**
```typescript
interface User {
  id: string;
  email: string;
  username: string;
  avatar?: string;
  bio?: string;
  level: 'Novice' | 'Apprentice' | 'Expert' | 'Master' | 'Grandmaster';
  points: number;
  badges: string[];
  interests: {
    topics: string[];   // ['coding', 'writing', ...]
    models: string[];   // ['chatgpt', 'claude', ...]
  };
  createdAt: string;
}
```

### B. Authentication Flow Patterns

**New User Registration:**
1. User visits site (not authenticated)
2. Shows AuthModal or navigates to SignUpPage
3. Validates form (username, email, password)
4. Creates user in localStorage
5. Auto-login → Sets current user
6. Triggers onboarding check
7. Shows OnboardingPage (3-step wizard)
8. Completes → Redirects to HomePage

**Returning User Login:**
1. User enters credentials
2. Validates against localStorage users
3. Success → Sets current user
4. Checks if onboarding completed
5. Redirects appropriately

**Auto-Login (Persistent Session):**
1. App loads → AuthContext checks localStorage
2. If current_user exists → Auto-restore session
3. User stays logged in across page refreshes

### C. Form Validation Rules

**Username:**
- Pattern: `/^[a-zA-Z0-9_]+$/`
- Min length: 3 characters
- Alphanumeric + underscore only

**Email:**
- Pattern: `/\S+@\S+\.\S+/`
- Standard email format

**Password:**
- Min length: 6 characters
- Should include special characters for production

### D. Protected Routes Pattern

```tsx
<AuthGuard onShowLogin={() => setShowLoginModal(true)}>
  <ProtectedContent />
</AuthGuard>
```

**Features:**
- Loading state while checking auth
- Custom fallback component
- Redirect to login if not authenticated

### E. AuthContext API Methods

```tsx
const { user, isAuthenticated, login, signup, logout, updateUser } = useAuth();

// Login
const result = await login(email, password);
// Returns: { success: boolean, error?: string }

// Signup
const result = await signup(email, password, username);
// Returns: { success: boolean, error?: string }

// Logout
logout(); // Clears session

// Update Profile
updateUser({ bio: 'New bio', avatar: '/avatar.jpg' });

// Complete Onboarding
completeOnboarding({ topics: ['coding'], models: ['chatgpt'] });
```

### F. Security Limitations (MVP Demo)

⚠️ **CRITICAL WARNINGS:**
- Passwords stored in PLAIN TEXT in localStorage
- No server-side validation
- No rate limiting
- No CSRF protection
- localStorage accessible by anyone with browser access
- NO encryption of sensitive data

**This is for DEMO/MVP purposes ONLY!**

### G. Production Migration Path

**When ready for production:**

1. **Migrate to Supabase Auth or Firebase Auth**
2. **Implement proper password hashing** (bcrypt)
3. **Add JWT tokens** with expiration
4. **Server-side session validation**
5. **HTTPS only**
6. **OAuth with real providers** (Google, GitHub)
7. **Email verification**
8. **Two-factor authentication (2FA)**
9. **Rate limiting on auth endpoints**
10. **Audit logging for security events**

**Migration Example (Supabase):**
```typescript
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

const login = async (email, password) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  return { success: !error, error: error?.message };
};
```

### H. Onboarding Flow

**3-Step Wizard:**

**Step 1 - Topics Selection:**
- Multi-select from 8 categories
- Visual cards with icons
- Progress tracking

**Step 2 - AI Models:**
- Select preferred AI tools
- ChatGPT, Claude, Gemini, Copilot, etc.

**Step 3 - Profile Setup:**
- Optional bio (200 chars max)
- Summary of selected preferences
- Skip option available

**Navigation:**
- Back/Next buttons with validation
- Progress bar indicator
- Can skip entire flow

### I. Demo Users for Testing

Pre-seeded users available:

| Email | Username | Level | Points | Password |
|-------|----------|-------|--------|----------|
| demo@promptlibrary.com | DemoUser | Expert | 850 | Any password works |
| sarah@example.com | SarahChen | Master | 2450 | Any password works |
| mike@example.com | MikeRodriguez | Apprentice | 380 | Any password works |

**Note:** In demo mode, any password is accepted!

### J. Integration with Components

**Header Integration:**
```tsx
const { user, isAuthenticated, logout } = useAuth();

{isAuthenticated ? (
  <UserMenu user={user} onLogout={logout} />
) : (
  <Button onClick={onShowAuth}>Sign In</Button>
)}
```

**Protected Actions:**
```tsx
const handleCreatePrompt = () => {
  if (!isAuthenticated) {
    setShowAuthModal(true);
    return;
  }
  // Proceed with creation
};
```

### K. Troubleshooting Common Issues

**Issue: User not auto-logging in after refresh**
```javascript
// Check localStorage in DevTools Console
localStorage.getItem('prompt_library_current_user')
```

**Issue: Onboarding loops infinitely**
```javascript
// Complete onboarding manually
const user = JSON.parse(localStorage.getItem('prompt_library_current_user'));
user.interests = { topics: ['coding'], models: ['chatgpt'] };
localStorage.setItem('prompt_library_current_user', JSON.stringify(user));
```

**Issue: Demo credentials not working**
```javascript
// Re-seed users
localStorage.removeItem('prompt_library_users');
location.reload(); // Will auto-seed on load
```
