# 🧬 SHARED TYPES & MONOREPO RULES

Context: Web + RN + Flutter + NestJS.

---

## 0. 🎯 GOAL

Prevent type drift. Ensure Backend changes break Build, not Runtime.

---

## 1. 🏛️ SOURCE OF TRUTH LAYERS

- **Domain Types:** Backend Domain Layer (DDD).
- **Transport Types:** API Contract (OpenAPI DTOs).
- **UI Types:** Frontend/Mobile View Models.
- _Rule:_ Domain Model != DTO != View Model.

---

## 2. 🔄 SHARING STRATEGY

### TypeScript (Next.js + RN)

- Consume **Generated OpenAPI Types**.
- If UI needs extra fields, extend `DTO` or create a `ViewModel` mapped from `DTO`.

### Dart (Flutter)

- Consume **Generated Dart Models** OR maintain a strict Mapping Layer.
- Avoid manual field duplication.

---

## 3. 🗺️ MAPPING RULES

- **Location:** Map DTO → ViewModel in a dedicated Mapper Layer.
- **Purity:** Mappers must be pure functions and testable.
- **Usage:** Never pass raw DTOs deep into the Component Tree.

---

## 4. 🔠 NAMING CONVENTION

| Type      | Pattern            | Example                     |
| --------- | ------------------ | --------------------------- |
| Domain    | PascalCase         | `User`, `Order`             |
| DTO       | `*Dto` suffix      | `UserDto`, `CreateOrderDto` |
| ViewModel | `*Vm` suffix       | `UserVm`, `OrderVm`         |
| Response  | `*Response` suffix | `OrderListResponse`         |

---

## 5. ⚠️ ANTI-PATTERNS

- ❌ Sharing DB Schemas/Entities directly to Client.
- ❌ Manually duplicating interfaces in FE/Mobile.
- ❌ Overloading one type for Database + API + UI.
