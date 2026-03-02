# Coding Standards

## General Principles

1. **Write for clarity first** - Code should be understandable without extensive comments
2. **Follow DRY** - Don't Repeat Yourself; extract common patterns
3. **Keep functions focused** - Single responsibility principle
4. **Name things meaningfully** - Variable, function, and file names should be descriptive
5. **Error handling** - Always handle errors gracefully, never silently fail

## File Naming

| File Type | Convention | Example |
|-----------|-----------|---------|
| Components | PascalCase | `UserProfile.tsx` |
| Hooks | camelCase with `use` prefix | `useAuthState.ts` |
| Utilities | camelCase | `urlValidator.ts` |
| Constants | UPPER_SNAKE_CASE | `API_ENDPOINTS.ts` |
| Tests | `{name}.test.ts` | `urlValidator.test.ts` |
| Pages | lowercase/kebab-case in routes | `app/dashboard/page.tsx` |

## Code Organization

### Imports
Group imports in this order:
```typescript
// React/Next.js
import { useState } from 'react';
import { useRouter } from 'next/navigation';

// Third-party libraries
import { useAuth } from '@clerk/nextjs';

// Project imports
import { db } from '@/db';
import { UserCard } from '@/components/UserCard';

// Utility imports
import { formatDate } from '@/utils/date';
```

### Function/Component Declarations
Keep declarations at the top level except for small utility functions. Export named exports for easier testing and refactoring:

```typescript
// Good
export function calculateHash(url: string): string {
  return hash(url);
}

// Avoid default exports for utilities
const calculateHash = (url: string): string => hash(url);
export default calculateHash;
```

## Variable Declarations

```typescript
// Use const by default
const userName = 'John';

// Use let only when reassignment is necessary
let retryCount = 0;
retryCount++;

// Never use var
// Bad: var count = 0;
```

## Comments and Documentation

```typescript
// Good - explains why, not what
// We cache the user data for 5 minutes to reduce database load
const CACHE_DURATION = 5 * 60 * 1000;

// Avoid - restates obvious code
// Increment the counter
counter++;

// Use JSDoc for exported functions
/**
 * Validates a URL for proper format and protocol
 * @param url - The URL string to validate
 * @returns true if valid, false otherwise
 * @throws Error if URL is malformed beyond recovery
 */
export function validateUrl(url: string): boolean {
  // implementation
}
```

## Error Handling

```typescript
// Always handle errors explicitly
try {
  await saveData(data);
} catch (error) {
  if (error instanceof ValidationError) {
    console.error('Validation failed:', error.message);
    // Handle gracefully
  } else {
    console.error('Unexpected error:', error);
    // Rethrow or handle
    throw error;
  }
}

// API routes must not crash the server
export async function GET(request: Request) {
  try {
    // Implementation
  } catch (error) {
    console.error('GET handler error:', error);
    return Response.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
```

## String Handling

```typescript
// Use template literals
const message = `User ${name} created at ${timestamp}`;

// Use string constants for repeated values
const ERROR_MESSAGES = {
  INVALID_URL: 'The provided URL is invalid',
  DUPLICATE_LINK: 'A shortened link for this URL already exists',
};
```

## Collections and Iteration

```typescript
// Prefer higher-order functions
const activeUsers = users.filter(u => u.isActive).map(u => u.name);

// For complex logic, use explicit loops
for (const item of items) {
  // Only use when simpler alternatives don't apply
}

// Avoid forEach for side effects that need early exit
// Good: use for to break early
for (const item of items) {
  if (shouldStop(item)) break;
}
```

## Magic Numbers and Constants

```typescript
// Define constants at module level
const MAX_URL_LENGTH = 2048;
const MIN_SLUG_LENGTH = 4;
const DEFAULT_EXPIRATION_DAYS = 30;

// Use them instead of inline values
if (url.length > MAX_URL_LENGTH) {
  throw new Error(`URL exceeds maximum length of ${MAX_URL_LENGTH}`);
}
```

## Code Formatting

- **Indentation**: 2 spaces
- **Line length**: Max 100 characters (soft limit, 120 hard limit)
- **Semicolons**: Required for statements
- **Quotes**: Double quotes for strings (configured in ESLint)
- **Trailing commas**: Use in multiline structures

```typescript
// Good
const config = {
  apiUrl: "https://api.example.com",
  timeout: 5000,
  retries: 3,
};

// Use ESLint to enforce formatting
```

## Null/Undefined Handling

```typescript
// Use optional chaining
const name = user?.profile?.name;

// Use nullish coalescing for defaults
const color = userColor ?? 'blue';

// Explicit null checks when needed
if (value === null) {
  // handle null specifically
}

// Check for both null and undefined
if (value == null) {
  // handles null and undefined
}
```

## Performance Considerations

```typescript
// Avoid creating functions in render/event loops
// Bad: function created on every render
<button onClick={() => dispatch(action())}>Click</button>

// Good: use useCallback or define outside
const handleClick = useCallback(() => {
  dispatch(action());
}, [dispatch]);

// Avoid expensive operations in render
// Bad: complex calculations on every render
const result = expensiveComputation(data);

// Good: use useMemo
const result = useMemo(() => expensiveComputation(data), [data]);
```
