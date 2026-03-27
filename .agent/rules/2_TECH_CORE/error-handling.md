# 🚨 ERROR HANDLING PATTERNS

Context: Centralized error handling for Web + Mobile + API.

---

## 1. 🌐 FRONTEND ERROR BOUNDARIES (React)

### Basic Error Boundary

```tsx
class ErrorBoundary extends React.Component {
  state = { hasError: false, error: null };

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    // Log to Sentry/error tracking
    logError(error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return <ErrorFallback error={this.state.error} />;
    }
    return this.props.children;
  }
}
```

### Usage in Layout

```tsx
// app/layout.tsx (Next.js)
export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <ErrorBoundary fallback={<GlobalErrorFallback />}>
          <Providers>{children}</Providers>
        </ErrorBoundary>
      </body>
    </html>
  );
}
```

---

## 2. 📱 MOBILE ERROR HANDLING (React Native)

### Global JS Exception Handler

```typescript
// app/_layout.tsx (Expo Router)
import {
  setJSExceptionHandler,
  setNativeExceptionHandler,
} from "react-native-exception-handler";
import * as Sentry from "@sentry/react-native";

// JS exceptions
setJSExceptionHandler((error, isFatal) => {
  if (isFatal) {
    Sentry.captureException(error);
    Alert.alert(
      "Unexpected Error",
      "Ứng dụng gặp lỗi. Vui lòng khởi động lại.",
      [{ text: "OK", onPress: () => {} }]
    );
  }
}, true);

// Native exceptions
setNativeExceptionHandler((errorString) => {
  Sentry.captureMessage(errorString);
});
```

### React Query Error Handling

```typescript
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: (failureCount, error) => {
        // Don't retry on 4xx errors
        if (error.status >= 400 && error.status < 500) {
          return false;
        }
        return failureCount < 3;
      },
    },
    mutations: {
      onError: (error) => {
        Toast.show({
          type: "error",
          text1: "Error",
          text2: error.message,
        });
      },
    },
  },
});
```

---

## 3. 🔧 API ERROR HANDLING (NestJS)

### Global Exception Filter

```typescript
// filters/global-exception.filter.ts
import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from "@nestjs/common";
import { Response } from "express";

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest();

    const { status, error } = this.normalizeError(exception);

    // Log error
    console.error({
      timestamp: new Date().toISOString(),
      path: request.url,
      method: request.method,
      error,
    });

    response.status(status).json({ error });
  }

  private normalizeError(exception: unknown) {
    if (exception instanceof HttpException) {
      return {
        status: exception.getStatus(),
        error: {
          code: this.getErrorCode(exception),
          message: exception.message,
          details: exception.getResponse(),
        },
      };
    }

    // Unknown error
    return {
      status: HttpStatus.INTERNAL_SERVER_ERROR,
      error: {
        code: "INTERNAL_SERVER_ERROR",
        message: "An unexpected error occurred",
      },
    };
  }

  private getErrorCode(exception: HttpException): string {
    const response = exception.getResponse();
    if (typeof response === "object" && "code" in response) {
      return response.code as string;
    }
    return `ERROR_${exception.getStatus()}`;
  }
}
```

### Registration

```typescript
// main.ts
app.useGlobalFilters(new GlobalExceptionFilter());
```

---

## 4. 📡 NETWORK ERROR HANDLING

### Axios Interceptor

```typescript
// lib/axios.ts
import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 10000,
});

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Network error (no response)
    if (!error.response) {
      return Promise.reject({
        code: "NETWORK_ERROR",
        message: "Không thể kết nối đến server",
      });
    }

    // Token expired
    if (error.response.status === 401) {
      // Trigger refresh token or logout
      authStore.getState().logout();
    }

    // Rate limited
    if (error.response.status === 429) {
      return Promise.reject({
        code: "RATE_LIMITED",
        message: "Quá nhiều request. Vui lòng thử lại sau.",
      });
    }

    return Promise.reject(error.response.data.error);
  }
);

export default api;
```

---

## 5. 🔄 RETRY PATTERNS

### Exponential Backoff

```typescript
async function fetchWithRetry<T>(
  fn: () => Promise<T>,
  maxRetries = 3,
  baseDelay = 1000
): Promise<T> {
  let lastError: Error;

  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;

      // Don't retry on client errors
      if (error.status >= 400 && error.status < 500) {
        throw error;
      }

      // Wait with exponential backoff
      const delay = baseDelay * Math.pow(2, attempt);
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }

  throw lastError;
}

// Usage
const data = await fetchWithRetry(() => api.get("/users"), 3, 1000);
```

---

## 6. 📊 ERROR TRACKING (Sentry)

### Setup

```typescript
// Web (Next.js)
import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  tracesSampleRate: 0.1, // 10% of transactions
  environment: process.env.NODE_ENV,
});

// Mobile (Expo)
import * as Sentry from "@sentry/react-native";

Sentry.init({
  dsn: process.env.EXPO_PUBLIC_SENTRY_DSN,
});
```

### Manual Error Reporting

```typescript
try {
  await riskyOperation();
} catch (error) {
  Sentry.captureException(error, {
    tags: {
      feature: "checkout",
      userId: user.id,
    },
    extra: {
      cartItems: cart.items.length,
    },
  });
}
```

---

## 7. ✅ ERROR HANDLING CHECKLIST

### Frontend

- [ ] Error boundaries at layout level
- [ ] Global error handler for unhandled promises
- [ ] User-friendly error messages
- [ ] Retry buttons for recoverable errors
- [ ] Error tracking integrated (Sentry)

### Mobile

- [ ] JS exception handler configured
- [ ] Native exception handler configured
- [ ] Network error handling with offline UI
- [ ] Crash reporting active

### API

- [ ] Global exception filter
- [ ] Structured error response format
- [ ] Error logging with context
- [ ] Request tracing (traceId)
- [ ] Rate limiting with proper error codes

---

## 8. 🎨 ERROR UI PATTERNS

### Error Fallback Component

```tsx
function ErrorFallback({ error, resetErrorBoundary }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <AlertCircle className="w-16 h-16 text-destructive mb-4" />
      <h2 className="text-xl font-semibold mb-2">Đã xảy ra lỗi</h2>
      <p className="text-muted-foreground mb-4 text-center">
        {error.message || "Không thể tải trang này"}
      </p>
      <Button onClick={resetErrorBoundary}>Thử lại</Button>
    </div>
  );
}
```

### Offline Indicator

```tsx
function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 bg-yellow-500 text-white p-3 rounded-lg">
      ⚠️ Bạn đang offline. Một số tính năng có thể không hoạt động.
    </div>
  );
}
```
