# Shared Utils

Shared utility functions used across the monorepo.

## Usage

```typescript
import { formatDate } from '@packages/utils';
```

## Structure

```
utils/
├── date.ts         ← Date utilities
├── string.ts       ← String utilities
├── validation.ts   ← Validation helpers
└── index.ts        ← Export all utils
```

## Adding New Utils

1. Create a new file for your utility category
2. Define your functions
3. Export from `index.ts`

Example:

```typescript
// date.ts
export function formatDate(date: Date): string {
  return date.toISOString();
}

// index.ts
export * from './date';
```
