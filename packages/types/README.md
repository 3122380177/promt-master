# Shared Types

Shared TypeScript types and interfaces used across the monorepo.

## Usage

```typescript
import { User } from '@packages/types';
```

## Structure

```
types/
├── user.ts         ← User-related types
├── api.ts          ← API response types
└── index.ts        ← Export all types
```

## Adding New Types

1. Create a new file for your domain (e.g., `product.ts`)
2. Define your types/interfaces
3. Export from `index.ts`

Example:

```typescript
// product.ts
export interface Product {
  id: string;
  name: string;
  price: number;
}

// index.ts
export * from './product';
```
