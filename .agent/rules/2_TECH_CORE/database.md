# 🗄️ DATABASE & SCHEMA ENGINEERING

Context: PostgreSQL (Supabase/Neon), Prisma/Drizzle ORM.

---

## 1. 📐 SCHEMA DESIGN RULES

### Naming:

- **Tables:** `plural_snake_case` (e.g., `users`, `order_items`).
- **Columns:** `snake_case` (e.g., `created_at`, `is_active`).

### Primary Keys:

- Use `UUID` or `CUID` for IDs.
- Avoid auto-increment Integer (security risk via enumeration).

### Timestamps:

- EVERY table must have `created_at` (default now) and `updated_at`.

---

## 2. ⚡ INDEXING STRATEGY

| Scenario      | Action                                      |
| ------------- | ------------------------------------------- |
| Foreign Keys  | MUST be indexed (Prisma doesn't auto-index) |
| Search Fields | Add `GIN` index for Full Text Search        |
| Filter Fields | If you filter by `status` often, add index  |
| Composite     | Add for commonly combined queries           |

---

## 3. 🛡️ DATA INTEGRITY

- **Soft Delete:** Prefer adding `deleted_at` column over physical deletion for critical data (Orders, Users).
- **Enums:** Use Database Enums for fixed states (e.g., `ORDER_STATUS`: PENDING, PAID, SHIPPED).
- **Transactions:** Any logic modifying > 1 table MUST be wrapped in a Transaction.

---

## 4. 🔄 MIGRATION WORKFLOW

1. NEVER edit database schema manually via Dashboard/GUI.
2. ALWAYS write a migration file (SQL or Prisma Schema).

### Process:

```
Change Schema → Generate Migration → Apply → Commit
```

### Commands:

```bash
# Prisma
npx prisma migrate dev --name add_user_status

# Drizzle
npx drizzle-kit generate:pg
npx drizzle-kit push:pg
```

---

## 5. 🔐 SECURITY

- **Row Level Security (RLS):** Enable on Supabase for multi-tenant data.
- **Avoid N+1:** Use `include` / `with` for related data.
- **Sensitive Fields:** Hash passwords with `bcrypt`, encrypt PII.

---

## 6. 📝 AUDIT LOGGING PATTERN

### Audit Columns (Mọi table quan trọng)

```sql
-- Required columns
created_at      TIMESTAMP NOT NULL DEFAULT NOW(),
created_by      UUID REFERENCES users(id),
updated_at      TIMESTAMP,
updated_by      UUID REFERENCES users(id),

-- For soft delete
deleted_at      TIMESTAMP,
deleted_by      UUID REFERENCES users(id)
```

### Prisma Schema

```prisma
model Order {
  id          String   @id @default(cuid())

  // Audit fields
  createdAt   DateTime @default(now())
  createdBy   String?
  updatedAt   DateTime @updatedAt
  updatedBy   String?
  deletedAt   DateTime?
  deletedBy   String?

  @@map("orders")
}
```

---

## 7. 🗑️ SOFT DELETE PATTERN

### When to use:

- ✅ User data (GDPR compliance)
- ✅ Orders, Transactions (audit trail)
- ✅ Content (drafts, posts)
- ❌ Cache, Temporary data
- ❌ Logs (use retention policy)

### Implementation (Prisma)

```typescript
// Middleware for auto-filtering deleted
prisma.$use(async (params, next) => {
  if (params.model === "User") {
    if (params.action === "findMany" || params.action === "findFirst") {
      params.args.where = {
        ...params.args.where,
        deletedAt: null,
      };
    }
  }
  return next(params);
});

// Soft delete function
async function softDelete(id: string, deletedBy: string) {
  return prisma.user.update({
    where: { id },
    data: {
      deletedAt: new Date(),
      deletedBy,
    },
  });
}
```

---

## 8. 🔄 MIGRATION BEST PRACTICES

### Naming Convention

```
YYYYMMDDHHMMSS_action_description.sql

Examples:
20260115120000_create_users_table.sql
20260116090000_add_users_phone_column.sql
20260117100000_create_index_users_email.sql
```

### Safe Migration Checklist

- [ ] Có thể rollback không?
- [ ] Có ảnh hưởng data hiện tại không?
- [ ] Cần chạy data migration script không?
- [ ] Đã test trên staging chưa?
- [ ] Thời gian lock table dưới 30s?

### Dangerous Operations

```sql
-- ❌ DANGEROUS: Locks entire table
ALTER TABLE users ADD COLUMN phone VARCHAR(20) NOT NULL;

-- ✅ SAFE: Add nullable first, then update
ALTER TABLE users ADD COLUMN phone VARCHAR(20);
UPDATE users SET phone = 'unknown' WHERE phone IS NULL;
ALTER TABLE users ALTER COLUMN phone SET NOT NULL;
```
