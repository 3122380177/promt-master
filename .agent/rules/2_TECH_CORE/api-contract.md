# 🤝 API CONTRACT RULES

Context: NestJS + OpenAPI + Backward Compatibility.

---

## 0. 📜 CONTRACT-FIRST PRINCIPLE

- The API Contract is the **Single Source of Truth** for Web + RN + Flutter.
- **Breaking Change Protocol:**
  1. Create RFC (`workflow.md`).
  2. Define Versioning Strategy.
  3. Plan Client Migration.
  4. Set Deprecation Window.

---

## 1. 🏷️ VERSIONING

- **Breaking:** MUST bump API version (URL or Header).
- **Non-Breaking (Additive):** Allowed (Add optional fields, new endpoints).
- **Enums:** Clients must handle "Unknown" enum values gracefully.

---

## 2. 📦 STANDARD RESPONSE SHAPES

### Success

- **List:** `{ "data": [], "meta": { "cursor": "..." } }`
- **Detail:** `{ "data": {} }`

### Error (Mandatory Structure)

```json
{
  "error": {
    "code": "AUTH_INVALID_TOKEN",  // Stable, Machine-readable
    "message": "Session expired",    // User-safe
    "details": { ... },              // Validation info
    "traceId": "..."                 // Debugging
  }
}
```

---

## 3. 📄 PAGINATION & FILTERING

- **Strategy:** Choose ONE per resource (Cursor for Feeds, Offset for Admin).
- **Explicit:** `sort="createdAt:desc"`, `filter[status]=active`.

---

## 4. 🔄 IDEMPOTENCY (Mobile Safe)

- Critical writes (Payment, Order) MUST support `Idempotency-Key` header to handle network retries safely.

---

## 5. 🛡️ AUTHENTICATION

- **Refresh Flow:** Must be documented and consistent across Web/Mobile.
- **RBAC:** Every endpoint must explicitly declare required Roles/Permissions.

---

## 6. 🔍 DTO & VALIDATION (NestJS)

- **Input:** ALL payloads must be validated (Zod/ClassValidator).
- **Output:** ALL responses must be serialized via DTOs.
- **Security:** NEVER expose DB Entities directly (Leaks `passwordHash`, internal flags).

---

## 7. 🤖 GENERATION & DEPRECATION

- **Gen:** Clients MUST use generated types (OpenAPI Generator). Manual duplication is forbidden.
- **Deprecated:** Mark fields explicitly. Keep until mobile N versions have migrated.

---

## 8. 🚨 STANDARD ERROR CODES

### Error Code Naming

```
[DOMAIN]_[ACTION]_[REASON]

Examples:
- AUTH_LOGIN_INVALID_CREDENTIALS
- AUTH_TOKEN_EXPIRED
- USER_CREATE_EMAIL_EXISTS
- ORDER_CHECKOUT_INSUFFICIENT_STOCK
- PAYMENT_CHARGE_DECLINED
```

### HTTP Status Mapping

| Status | Usage                | Error Code Pattern       |
| ------ | -------------------- | ------------------------ |
| 400    | Validation error     | `*_VALIDATION_*`         |
| 401    | Not authenticated    | `AUTH_*_UNAUTHORIZED`    |
| 403    | Not authorized       | `AUTH_*_FORBIDDEN`       |
| 404    | Resource not found   | `*_NOT_FOUND`            |
| 409    | Conflict             | `*_CONFLICT`, `*_EXISTS` |
| 422    | Business logic error | `*_INVALID_*`            |
| 429    | Rate limited         | `*_RATE_LIMITED`         |
| 500    | Server error         | `INTERNAL_*`             |

---

## 9. 📱 FRONTEND ERROR HANDLING

### TypeScript Type

```typescript
type ApiError = {
  code: string; // Machine-readable
  message: string; // User-safe message
  details?: Record<string, string[]>; // Field-level errors
  traceId?: string; // Debugging
};

type ApiResponse<T> =
  | { success: true; data: T }
  | { success: false; error: ApiError };
```

### React Query Error Handling

```typescript
const { mutate, error } = useMutation({
  mutationFn: loginApi,
  onError: (error: ApiError) => {
    switch (error.code) {
      case "AUTH_LOGIN_INVALID_CREDENTIALS":
        toast.error("Email hoặc mật khẩu không đúng");
        break;
      case "AUTH_ACCOUNT_LOCKED":
        toast.error("Tài khoản bị khóa. Liên hệ support.");
        break;
      default:
        toast.error(error.message || "Có lỗi xảy ra");
    }
  },
});
```

---

## 10. 📄 OPENAPI ANNOTATIONS (NestJS)

```typescript
@ApiOperation({ summary: 'Login user' })
@ApiBody({ type: LoginDto })
@ApiResponse({
  status: 200,
  description: 'Login successful',
  type: LoginResponseDto
})
@ApiResponse({
  status: 401,
  description: 'Invalid credentials',
  schema: {
    example: {
      error: {
        code: 'AUTH_LOGIN_INVALID_CREDENTIALS',
        message: 'Email or password is incorrect'
      }
    }
  }
})
@Post('login')
async login(@Body() dto: LoginDto) { ... }
```
