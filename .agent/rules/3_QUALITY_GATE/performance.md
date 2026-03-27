# ⚡ PERFORMANCE & OPTIMIZATION GUIDELINES

Context: Core Web Vitals (Web) & 60 FPS (Mobile).

---

## 1. ⚛️ REACT RENDERING OPTIMIZATION

- **Stable Props:** Wrap objects/arrays passed to child components in `useMemo`.
- **Callback Stability:** Wrap functions passed to memoized children in `useCallback`.
- **Context Splitting:** Do not put EVERYTHING in one Context. Split into `AuthContext`, `ThemeContext`, `DataContext` to prevent unnecessary re-renders.

---

## 2. 🖼️ ASSET OPTIMIZATION

- **Images (Web):** ALWAYS use `next/image`. Define `sizes` prop.
- **Images (Mobile):** Use `expo-image` (it handles caching better than standard `<Image />`).
- **Fonts:** Use `next/font` (self-hosted) to avoid Layout Shift (CLS).
- **SVG:** Clean up SVGs using SVGO. Remove strict `width/height`, use `currentColor`.

---

## 3. 📦 BUNDLE SIZE CONTROL

### Imports:

- Use Named Imports. Avoid `import * as _`.

### Lazy Loading:

- **Web:** Use `dynamic()` for heavy components (Charts, Maps, Editors).
- **Mobile:** Defers loading of non-critical screens.

### Heavy Libs:

| ❌ Don't Use        | ✅ Use Instead               |
| ------------------- | ---------------------------- |
| `moment.js`         | `date-fns` or `dayjs`        |
| `lodash` (entirely) | `lodash/debounce` (specific) |

---

## 4. 📱 MOBILE LIST PERFORMANCE

### FlatList:

- ALWAYS set `getItemLayout` if item height is fixed.
- ALWAYS set `initialNumToRender` to match screen size.
- NEVER put inline arrow functions in `renderItem` (Extract to component).

### FlashList:

- Prefer Shopify's `FlashList` for lists > 100 items.

---

## 5. 🌐 CORE WEB VITALS TARGETS

| Metric | Target  | Description              |
| ------ | ------- | ------------------------ |
| LCP    | < 2.5s  | Largest Contentful Paint |
| FID    | < 100ms | First Input Delay        |
| CLS    | < 0.1   | Cumulative Layout Shift  |

---

## 6. 🔦 LIGHTHOUSE AUDITS

### Target Scores (Desktop)

| Category       | Minimum | Target |
| -------------- | ------- | ------ |
| Performance    | 80      | 90+    |
| Accessibility  | 90      | 100    |
| Best Practices | 90      | 100    |
| SEO            | 90      | 100    |

### Mobile Adjustments

- Performance target: 70+ (networks are slower)
- First Contentful Paint: < 3s
- Time to Interactive: < 5s

### Automated CI Check

```bash
# package.json
"scripts": {
  "lighthouse": "lhci autorun"
}
```

```javascript
// lighthouserc.js
module.exports = {
  ci: {
    assert: {
      assertions: {
        "categories:performance": ["error", { minScore: 0.8 }],
        "categories:accessibility": ["error", { minScore: 0.9 }],
      },
    },
  },
};
```

---

## 7. ⚛️ REACT DEVTOOLS PROFILING

### When to Profile

- Component re-renders unexpectedly
- List scrolling is laggy
- Animations stutter
- Memory increases over time

### Optimize Checklist

```typescript
// 1. Memoize expensive calculations
const expensiveValue = useMemo(() => computeExpensive(data), [data]);

// 2. Memoize callbacks
const handleClick = useCallback(() => {
  doSomething(id);
}, [id]);

// 3. Memoize components
const MemoizedChild = React.memo(Child);

// 4. Split context
const AuthContext = createContext(null); // Auth state only
const ThemeContext = createContext(null); // Theme only
// NOT: AppContext with everything
```

---

## 8. 🌐 NETWORK OPTIMIZATION

### Request Strategies

| Strategy     | When              | Example                |
| ------------ | ----------------- | ---------------------- |
| **Debounce** | Search input      | 300ms delay            |
| **Throttle** | Scroll events     | Max 1 per 100ms        |
| **Dedupe**   | Same request      | TanStack Query default |
| **Batch**    | Multiple requests | DataLoader pattern     |

### Caching Strategy

```typescript
// TanStack Query defaults
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      gcTime: 30 * 60 * 1000, // 30 minutes (was cacheTime)
      refetchOnWindowFocus: false,
    },
  },
});
```

### Image Optimization

```tsx
// Next.js
import Image from "next/image";

<Image
  src="/hero.jpg"
  width={1200}
  height={600}
  priority // LCP image
  placeholder="blur" // Avoid CLS
  sizes="(max-width: 768px) 100vw, 50vw"
/>;
```
