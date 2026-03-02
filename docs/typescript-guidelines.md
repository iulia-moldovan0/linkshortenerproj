# TypeScript Guidelines

## Configuration

The project uses strict TypeScript mode. Key settings:
- `strict: true` - Enables all strict type checking options
- `noEmit: true` - Only type checks, doesn't emit files
- `esModuleInterop: true` - Allows CommonJS/ES6 module interop
- `moduleResolution: "bundler"` - Uses bundler resolution strategy

## Type Annotations

### Always annotate function parameters and returns

```typescript
// Good
export function generateSlug(url: string): string {
  return slug(url);
}

// Bad - implicit any
export function generateSlug(url) {
  return slug(url);
}

// Bad - implicit any return
export function generateSlug(url: string) {
  return slug(url);
}
```

### Use explicit types for variables (when not obvious)

```typescript
// Good - type is obvious
const count = 0; // inferred as number

// Good - explicit for clarity
const users: User[] = [];

// Good - type parameter for generic
const cache = new Map<string, CachedData>();

// Avoid - unnecessary explicit annotation
const name: string = "John"; // obvious from assignment
```

## Interfaces vs Types

```typescript
// Use interface for object shapes
interface User {
  id: string;
  email: string;
  createdAt: Date;
}

// Use type for unions, tuples, primitives
type Status = "active" | "pending" | "inactive";
type Coordinates = [number, number];

// Use interface for component props
interface ButtonProps {
  onClick: () => void;
  label: string;
  disabled?: boolean;
}

// Extend interfaces, compose types
interface Admin extends User {
  permissions: string[];
}

type ApiResponse<T> = {
  data: T;
  status: number;
};
```

## Strict Null Checks

Always account for null/undefined:

```typescript
// Good - handle both cases
function getUserName(user: User | null): string {
  if (!user) {
    return "Unknown";
  }
  return user.name;
}

// Bad - doesn't handle null
function getUserName(user: User): string {
  return user.name; // TypeScript error if User | null
}

// Use optional properties
interface User {
  id: string;
  nickname?: string; // Can be undefined
}

// Use non-null assertion sparingly (only when certain)
const value = data!.critical.property; // Assert data is not null
```

## Generics

```typescript
// Generic functions
function getFirstItem<T>(items: T[]): T | undefined {
  return items[0];
}

// Generic interfaces
interface ApiResponse<T> {
  data: T;
  status: number;
  errors?: string[];
}

// Constrained generics
function processUser<T extends User>(user: T): void {
  // T must be assignable to User
}

// Multiple type parameters
function mapData<K extends string | number, V>(
  keys: K[],
  transform: (key: K) => V
): Record<K, V> {
  // ...
}
```

## Common Patterns

### API Response Handling

```typescript
// Define response types
interface ApiSuccess<T> {
  success: true;
  data: T;
}

interface ApiError {
  success: false;
  error: string;
  code: number;
}

type ApiResponse<T> = ApiSuccess<T> | ApiError;

// Use discriminated unions
async function fetchUser(id: string): Promise<ApiResponse<User>> {
  try {
    const res = await fetch(`/api/users/${id}`);
    const data = await res.json();
    return { success: true, data };
  } catch (error) {
    return {
      success: false,
      error: error.message,
      code: 500,
    };
  }
}

// Consume with type narrowing
const response = await fetchUser("123");
if (response.success) {
  console.log(response.data.email); // Type is User
} else {
  console.error(response.error); // Type is string
}
```

### Database Query Results

```typescript
// Define result types
interface QueryResult<T> {
  rows: T[];
  rowCount: number;
}

// Use with generics
async function queryUsers(): Promise<QueryResult<User>> {
  // ...
}
```

### React Component Props

```typescript
// Define prop types with interface
interface CardProps {
  title: string;
  description?: string;
  onClick?: () => void;
  children?: React.ReactNode;
}

export function Card({ title, description, onClick, children }: CardProps) {
  return (
    <div onClick={onClick}>
      <h3>{title}</h3>
      {description && <p>{description}</p>}
      {children}
    </div>
  );
}

// Use React types correctly
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
}

export function Button({ variant = "primary", ...props }: ButtonProps) {
  return <button {...props} className={`btn-${variant}`} />;
}
```

### Enums (Use Sparingly)

```typescript
// Prefer string unions for better tree-shaking
type Priority = "low" | "medium" | "high";

// Use enum only for numeric values or when needed
enum HttpStatus {
  OK = 200,
  CREATED = 201,
  BAD_REQUEST = 400,
  UNAUTHORIZED = 401,
  NOT_FOUND = 404,
}
```

### Utility Types

```typescript
// Pick - select specific properties
type UserPreview = Pick<User, "id" | "email">;

// Omit - exclude specific properties
type UserInput = Omit<User, "id" | "createdAt">;

// Partial - make all properties optional
type PartialUser = Partial<User>;

// Required - make all properties required
type CompleteUser = Required<User>;

// Readonly - make all properties readonly
type ReadonlyUser = Readonly<User>;

// Record - object with specific key-value types
type UserRoles = Record<"admin" | "user" | "guest", Permission[]>;
```

## Module Imports

```typescript
// Use path aliases from tsconfig
import { db } from "@/db";
import { Button } from "@/components/Button";

// Import types with 'type' keyword
import type { User, ApiResponse } from "@/types";

// Re-export types from modules
export type { User, ApiResponse } from "@/types";
```

## Error Types

```typescript
// Define custom error types
interface ValidationError {
  code: "VALIDATION_ERROR";
  message: string;
  field: string;
}

interface DatabaseError {
  code: "DATABASE_ERROR";
  message: string;
}

type AppError = ValidationError | DatabaseError;

// Use in try-catch
try {
  // ...
} catch (error) {
  if (isValidationError(error)) {
    // Handle validation
  } else if (isDatabaseError(error)) {
    // Handle database error
  }
}
```

## Strict Compilation

- Enable `strict` mode in `tsconfig.json`
- All TypeScript errors must be fixed before committing
- Use `// @ts-expect-error` only with explanation comments for unavoidable issues
- Avoid `any` type - use `unknown` if type is truly unknown, then narrow it

```typescript
// Avoid
const data: any = jsonParse(input);

// Good - properly narrow unknown
const data: unknown = jsonParse(input);
if (typeof data === "object" && data !== null && "id" in data) {
  // Now TypeScript knows data has id property
}
```
