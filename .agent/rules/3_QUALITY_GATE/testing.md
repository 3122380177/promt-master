# 🧪 TESTING STRATEGY & QUALITY GATES

Context: Vitest, React Testing Library, Playwright (Web), Maestro (Mobile).
Philosophy: "The Testing Trophy" (Focus on Integration Tests).

---

## 1. 🔍 WHAT TO TEST (Priorities)

1. **Critical User Flows:** Login, Checkout, Payment, Submit Form. (MUST HAVE)
2. **Utils/Helpers:** Date formatters, price calculators, regex validators. (Unit Test)
3. **Complex Hooks:** State logic with many `useEffect` or reducers.

### ❌ DO NOT TEST:

- Third-party UI libraries (Assume Button works).
- Implementation details (Don't test state variable names, test what user sees).

---

## 2. 📝 WRITING RULES (RTL Standard)

### Query Priority:

1. `getByRole` (Best for a11y): `getByRole('button', { name: /submit/i })`
2. `getByLabelText`: For form inputs.
3. `getByText`: For headings/messages.
4. `getByTestId`: **Last resort** only.

### User Events:

ALWAYS use `userEvent` instead of `fireEvent` to simulate real browser interactions.

---

## 3. 🚦 TEST STRUCTURE (AAA Pattern)

Every test case must follow this structure clearly:

```typescript
it("should submit the form successfully", async () => {
  // 1. ARRANGE (Setup)
  render(<LoginForm />);
  const user = userEvent.setup();

  // 2. ACT (Interaction)
  await user.type(screen.getByLabelText(/email/i), "user@example.com");
  await user.click(screen.getByRole("button", { name: /login/i }));

  // 3. ASSERT (Result)
  expect(await screen.findByText(/welcome back/i)).toBeInTheDocument();
});
```

---

## 4. 📱 MOBILE TESTING (Maestro / Detox)

- **Deep Links:** Test opening app via URL.
- **Offline Mode:** Test app behavior when Network is mocked to 'No Internet'.
- **Permissions:** Test flows that require Camera/Location permission denial.

---

## 5. 🎯 COVERAGE TARGETS

| Type        | Target         | Tool               |
| ----------- | -------------- | ------------------ |
| Unit Tests  | 80%+ for utils | Vitest             |
| Integration | Critical paths | RTL                |
| E2E         | Happy paths    | Playwright/Maestro |

---

## 6. 🎭 TEST DOUBLES

| Type     | Purpose                             | Example                         |
| -------- | ----------------------------------- | ------------------------------- |
| **Mock** | Verify behavior (calls, args)       | `vi.fn()`                       |
| **Stub** | Return fixed data                   | `vi.fn().mockReturnValue(data)` |
| **Spy**  | Wrap real function, track calls     | `vi.spyOn(obj, 'method')`       |
| **Fake** | Working implementation (simplified) | In-memory database              |

### Example Usage

```typescript
// Mock API
vi.mock("@/lib/api", () => ({
  fetchUser: vi.fn().mockResolvedValue({ id: "1", name: "Test" }),
}));

// Spy on console
const consoleSpy = vi.spyOn(console, "error");
expect(consoleSpy).toHaveBeenCalledWith("Error message");

// Stub date
vi.useFakeTimers();
vi.setSystemTime(new Date("2026-01-15"));
```

---

## 7. 🌐 API TESTING (Vitest + MSW)

### Setup MSW Handlers

```typescript
// mocks/handlers.ts
import { http, HttpResponse } from "msw";

export const handlers = [
  http.post("/api/auth/login", async ({ request }) => {
    const body = await request.json();

    if (body.email === "test@test.com") {
      return HttpResponse.json({
        token: "mock-token",
      });
    }

    return HttpResponse.json(
      { error: { code: "AUTH_INVALID_CREDENTIALS" } },
      { status: 401 }
    );
  }),
];
```

### Test Structure

```typescript
describe("Login API", () => {
  it("should return token on valid credentials", async () => {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email: "test@test.com", password: "pass" }),
    });

    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.token).toBeDefined();
  });
});
```

---

## 8. 📱 MOBILE E2E (Maestro)

### Test Flow Example

```yaml
# flows/login.yaml
appId: com.myapp
---
- launchApp
- tapOn: "Email"
- inputText: "user@test.com"
- tapOn: "Password"
- inputText: "password123"
- tapOn: "Login"
- assertVisible: "Welcome back"
```

### Run Tests

```bash
# Run single flow
maestro test flows/login.yaml

# Run all flows
maestro test flows/

# Record for debugging
maestro record flows/login.yaml
```
