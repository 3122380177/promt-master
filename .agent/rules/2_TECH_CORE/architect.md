# 🏗️ ENTERPRISE ARCHITECTURE & CODE STANDARDS

Context: Large-scale Web (Next.js) & Mobile (React Native).
Philosophy: Modular Monolith / Domain-Driven Design (DDD) / Clean Code.

## 1. 🏢 HIGH-LEVEL DIRECTORY STRUCTURE

We strictly separate **App Layer**, **Domain Layer (Features)**, and **Core Layer**.

```text
src/
├── app/                    <-- APPLICATION LAYER (Routing Only)
│   ├── (auth)/             <-- Route Groups
│   ├── dashboard/
│   └── layout.tsx          <-- Global Providers
│
├── features/               <-- DOMAIN LAYER (The Business Logic)
│   ├── auth/
│   ├── cart/
│   └── products/
│       ├── api/            <-- Endpoints & DTOs
│       ├── components/     <-- Smart Components
│       ├── hooks/          <-- Logic Controllers
│       ├── types/          <-- Domain Interfaces
│       └── index.ts        <-- PUBLIC API (Only export what is needed)
│
├── components/             <-- PRESENTATION LAYER (Dumb/UI Components)
│   ├── ui/                 <-- Shadcn/Base primitives
│   └── shared/             <-- Reusable business-agnostic composites
│
├── lib/                    <-- INFRASTRUCTURE (Axios, Firebase, Utils)
├── stores/                 <-- GLOBAL STATE (Zustand)
└── types/                  <-- SHARED TYPES
```

---

## 2. 📝 CODING STANDARDS (Strict Enforcement)

### A. Naming Conventions

| Type             | Format                   | Example                                  |
| ---------------- | ------------------------ | ---------------------------------------- |
| Components       | PascalCase               | `UserProfile.tsx`, `SubmitButton.tsx`    |
| Functions        | camelCase                | `getUserData()`, `handleSubmit()`        |
| Variables        | camelCase                | `isLoading`, `userList`                  |
| Constants        | UPPER_SNAKE              | `MAX_RETRY_COUNT`, `API_URL`             |
| Types/Interfaces | PascalCase               | `UserResponse`, `ProductItem`            |
| Booleans         | Prefix (is, has, should) | `isVisible`, `hasError`, `shouldRefetch` |

### B. Clean Code Principles

**Early Return (Guard Clauses):** Avoid deep `else if` nesting.

```typescript
// ❌ Bad
if (user) {
  if (isAdmin) { ... }
}

// ✅ Good
if (!user) return;
if (!isAdmin) return;
// ...logic
```

**Single Responsibility:**

- A function should do ONE thing
- A component should render ONE main part of UI

**Magic Numbers:** No hardcoded numbers/strings. Extract to `constants.ts`.

**DRY (Don't Repeat Yourself):** If logic repeats 3 times → Extract to a Hook or Util.

### C. TypeScript Rules

- **No `any`:** Strictly forbidden. Use `unknown` if unsure, then validate.
- **Strict Return Types:** All functions/hooks must explicitly declare return types.

```typescript
// ✅ Good
const useAuth = (): AuthState => { ... }
```

---

## 3. 🚧 ARCHITECTURAL BOUNDARIES

### Rule A: Feature Isolation

Features must **NOT** depend on each other directly.

- ❌ Import Cart inside Auth
- ✅ Use Shared Event Bus or Global Store (Zustand) for inter-feature communication

### Rule B: The "Controller" Pattern (Hook-based)

**Logic Separation:** UI Components must NOT contain business logic (API calls, heavy calculations).

**Pattern:**

- `Hook (useProductList.ts)`: Handles API, Loading, Error, Data Transformation
- `Component (ProductList.tsx)`: Calls the hook and renders UI only

---

## 4. 🔌 API & DATA LAYER (DTO Pattern)

For scalability, decouple Backend Response from Frontend UI.

- **DTO (Data Transfer Object):** The exact shape from API (often `snake_case`)
- **Domain Model:** The clean shape UI needs (`camelCase`)
- **Transformer:** Function to convert DTO → Model

```typescript
// Example: features/products/api/get-products.ts
export const getProducts = async (): Promise<Product[]> => {
  const { data } = await axios.get<ProductDTO[]>("/products");
  return data.map((productDTO) => ({
    id: productDTO.product_id, // Transform snake_case
    name: productDTO.title, // Rename for clarity
    price: formatCurrency(productDTO.cost), // Format immediately
  }));
};
```

---

## 5. 🧩 STATE MANAGEMENT

| Scope       | Tool            | Rule                                           |
| ----------- | --------------- | ---------------------------------------------- |
| Server Data | TanStack Query  | CACHE EVERYTHING. This is the source of truth. |
| Global UI   | Zustand         | Only for Sidebar, Theme, Auth Token.           |
| Form        | React Hook Form | Keep form state local.                         |
| URL         | Query Params    | Store filters, search, pagination in URL.      |

---

## 6. 📱 WEB & MOBILE SHARING STRATEGY

**100% Shared:**

- `types/`, `lib/`, `utils/`
- `features/*/api`, `features/*/hooks`

**Platform Specific:**

- `features/*/components`
- Use extension `Component.web.tsx` (Next.js)
- Use extension `Component.native.tsx` (Expo)

**Design System:**

- Build a "Universal UI" in `components/ui` using libraries like NativeWind
- Minimize code divergence between platforms
