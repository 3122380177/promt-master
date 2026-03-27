# Authentication System Documentation

## Overview

Hệ thống Authentication cho PromptHub được xây dựng với **frontend-only approach**, sử dụng React Context API và localStorage để quản lý user sessions. Đây là giải pháp tạm thời cho MVP, có thể dễ dàng chuyển sang Supabase Auth sau này.

## Architecture

```
┌─────────────────────────────────────────────┐
│           AuthContext (Global State)         │
│  - User state management                     │
│  - Login/Signup/Logout functions            │
│  - LocalStorage persistence                  │
└─────────────────────────────────────────────┘
                    │
        ┌───────────┴───────────┐
        │                       │
┌───────▼──────┐       ┌───────▼──────┐
│  Auth Pages  │       │ Auth Guards  │
│  - Login     │       │  - Protected │
│  - Signup    │       │    routes    │
│  - Onboarding│       │  - Modals    │
└──────────────┘       └──────────────┘
```

## Components

### 1. AuthContext (`/contexts/AuthContext.tsx`)

**Purpose**: Global state management cho authentication

**Key Features**:
- User state với TypeScript types
- Login/Signup với validation
- Auto-save to localStorage
- Onboarding completion tracking

**Usage**:
```tsx
import { useAuth } from './contexts/AuthContext';

function MyComponent() {
  const { user, isAuthenticated, login, logout } = useAuth();
  
  if (!isAuthenticated) {
    return <LoginPrompt />;
  }
  
  return <div>Welcome, {user?.username}!</div>;
}
```

**API Methods**:
- `login(email, password)` - Returns `{ success, error? }`
- `signup(email, password, username)` - Returns `{ success, error? }`
- `logout()` - Clears session
- `updateUser(updates)` - Update user profile
- `completeOnboarding(data)` - Save interests

### 2. LoginPage (`/pages/auth/LoginPage.tsx`)

**Features**:
- Email/password form với validation
- OAuth buttons (UI only - mock)
- Demo credentials helper
- Password strength indicator
- Error handling với Alert component
- Responsive design

**Demo Credentials**:
- Email: `demo@promptlibrary.com`
- Password: `demo123` (hoặc bất kỳ password nào)

### 3. SignUpPage (`/pages/auth/SignUpPage.tsx`)

**Features**:
- Username validation (min 3 chars, alphanumeric + underscore)
- Email validation
- Password strength meter
- Confirm password matching
- Terms & conditions checkbox
- Real-time validation feedback

**Validation Rules**:
```typescript
Username: /^[a-zA-Z0-9_]+$/ (min 3 chars)
Email: /\S+@\S+\.\S+/
Password: min 6 characters
```

### 4. OnboardingPage (`/pages/auth/OnboardingPage.tsx`)

**3-Step Wizard**:

**Step 1 - Topics Selection**:
- Multi-select từ 8 categories
- Visual cards với icons
- Progress tracking

**Step 2 - AI Models**:
- Select preferred AI tools
- ChatGPT, Claude, Gemini, Copilot, etc.

**Step 3 - Profile Setup**:
- Optional bio (200 chars max)
- Summary of selected preferences
- Skip option

**Navigation**:
- Back/Next buttons với validation
- Progress bar
- Can skip entire flow

### 5. AuthGuard (`/components/auth/AuthGuard.tsx`)

**Purpose**: Protect routes requiring authentication

**Usage**:
```tsx
<AuthGuard onShowLogin={() => setShowLoginModal(true)}>
  <ProtectedContent />
</AuthGuard>
```

**Features**:
- Loading state
- Custom fallback component
- Redirect to login

### 6. AuthModal (`/components/auth/AuthModal.tsx`)

**Purpose**: Quick login/signup overlay modal

**Features**:
- Tabs: Login ↔ Signup
- Same functionality như full pages
- Compact design
- Auto-close on success
- Callback support

**Usage**:
```tsx
const [showAuth, setShowAuth] = useState(false);

<AuthModal
  isOpen={showAuth}
  onClose={() => setShowAuth(false)}
  defaultTab="login"
  onSuccess={() => {
    // Handle post-auth action
  }}
/>
```

## User Data Model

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

## LocalStorage Keys

```
prompt_library_users        → Array<User> (all registered users)
prompt_library_current_user → User (currently logged in user)
```

## Authentication Flow

### New User Registration

```
1. User visits site (not authenticated)
2. Clicks "Get Started" → Shows AuthModal
3. Switches to "Sign Up" tab
4. Fills form + validates
5. Submits → Creates user in localStorage
6. Auto-login → Triggers onboarding check
7. Shows OnboardingPage (3 steps)
8. Completes → Redirects to HomePage
```

### Returning User Login

```
1. User clicks "Sign In"
2. Enters credentials
3. Validates against localStorage users
4. Success → Sets current user
5. Checks if onboarding completed
   - No → Show OnboardingPage
   - Yes → Redirect to HomePage
```

### Auto-Login (Persistent Session)

```
1. App loads → AuthContext checks localStorage
2. If current_user exists → Auto-restore session
3. User stays logged in across page refreshes
```

## Integration with App

### App.tsx Setup

```tsx
import { useAuth } from './contexts/AuthContext';

export default function App() {
  const { isAuthenticated, user } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);
  
  // Protected route example
  const navigateToCreate = () => {
    if (!isAuthenticated) {
      setShowAuthModal(true);
      return;
    }
    setCurrentPage('create');
  };
  
  return (
    <>
      {/* Pages */}
      <AuthModal isOpen={showAuthModal} onClose={...} />
    </>
  );
}
```

### Header Integration

```tsx
// Header.tsx
const { user, isAuthenticated, logout } = useAuth();

{isAuthenticated ? (
  <UserMenu user={user} onLogout={logout} />
) : (
  <Button onClick={onShowAuth}>Sign In</Button>
)}
```

## Demo Users

Pre-seeded users for testing (`/utils/seedDemoUsers.ts`):

| Email | Username | Level | Points |
|-------|----------|-------|--------|
| demo@promptlibrary.com | DemoUser | Expert | 850 |
| sarah@example.com | SarahChen | Master | 2450 |
| mike@example.com | MikeRodriguez | Apprentice | 380 |

**Note**: Any password works in demo mode!

## Design System Integration

Auth components sử dụng full Design System:

- **Layout**: `Container`, `VStack`, `HStack`, `Card`
- **Forms**: `Input`, `Label`, `Checkbox`, `Textarea`
- **Feedback**: `Alert`, `LoadingSpinner`, `ProgressBar`
- **Interactive**: `Button`, `Badge`, `Menu`, `Tabs`
- **Display**: `UserAvatar`, `Divider`

## Security Notes

⚠️ **Important**: Đây là frontend-only implementation for MVP demo purposes only!

**Limitations**:
- Passwords are NOT hashed (stored in plain text in localStorage)
- No server-side validation
- No rate limiting
- No CSRF protection
- localStorage can be accessed by anyone with browser access

**Production Recommendations**:
- Migrate to Supabase Auth hoặc Firebase Auth
- Implement proper password hashing (bcrypt)
- Add JWT tokens với expiration
- Server-side session validation
- HTTPS only
- OAuth với real providers
- Email verification
- Two-factor authentication (2FA)

## Migration Path to Supabase

Khi ready để migrate:

1. **Setup Supabase Project**
   ```bash
   npm install @supabase/supabase-js
   ```

2. **Update AuthContext**
   ```typescript
   import { createClient } from '@supabase/supabase-js';
   
   const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
   
   const login = async (email, password) => {
     const { data, error } = await supabase.auth.signInWithPassword({
       email,
       password,
     });
     // Handle response
   };
   ```

3. **Database Schema**
   ```sql
   create table profiles (
     id uuid references auth.users primary key,
     username text unique,
     avatar_url text,
     bio text,
     level text,
     points integer,
     badges text[],
     topics text[],
     models text[],
     created_at timestamp
   );
   ```

4. **Keep UI Components** - Chỉ thay đổi backend logic trong AuthContext!

## Testing

### Manual Testing Checklist

- [ ] Sign up với new user
- [ ] Login với existing user
- [ ] Onboarding flow (3 steps)
- [ ] Skip onboarding
- [ ] Protected routes (create prompt)
- [ ] Logout
- [ ] Auto-login (refresh page)
- [ ] Form validation errors
- [ ] Password strength meter
- [ ] Auth modal vs full page

### Demo Scenarios

**Scenario 1: First-time User**
1. Visit app → Not logged in
2. Click "Get Started" → AuthModal opens
3. Switch to "Sign Up"
4. Create account → Auto-login
5. Complete onboarding → Home with personalized feed

**Scenario 2: Power User**
1. Login as demo@promptlibrary.com
2. Header shows UserAvatar với Expert badge
3. Click avatar → User menu
4. Access profile, bookmarks, settings
5. Create new prompt (authenticated)
6. Logout → Returns to guest view

## Troubleshooting

### Issue: User not auto-logging in after refresh

**Solution**: Check localStorage in DevTools
```javascript
// Console
localStorage.getItem('prompt_library_current_user')
```

### Issue: Onboarding loops infinitely

**Solution**: Clear onboarding data
```javascript
// Complete onboarding manually
const user = JSON.parse(localStorage.getItem('prompt_library_current_user'));
user.interests = { topics: ['coding'], models: ['chatgpt'] };
localStorage.setItem('prompt_library_current_user', JSON.stringify(user));
```

### Issue: Demo credentials not working

**Solution**: Re-seed users
```javascript
localStorage.removeItem('prompt_library_users');
location.reload(); // Will auto-seed on load
```

## Future Enhancements

- [ ] Email verification flow
- [ ] Password reset functionality
- [ ] Social OAuth (Google, GitHub)
- [ ] Profile picture upload
- [ ] Account settings page
- [ ] Delete account
- [ ] Privacy controls
- [ ] Session timeout
- [ ] Multi-device sessions
- [ ] Activity log

## Resources

- **Design**: `/guidelines/DesignSystem.md`
- **Components**: `/components/ds/`
- **Types**: `/types/index.ts`
- **Mock Data**: `/data/mockData.ts`
