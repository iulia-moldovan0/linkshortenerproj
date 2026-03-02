# Developer Workflow

## Development Setup

### Prerequisites
- Node.js 18+ with npm or yarn
- PostgreSQL database (Neon account)
- Clerk account for authentication

### Initial Setup

```bash
# Clone repository
git clone <repo-url>
cd linkshortenerproj

# Install dependencies
npm install

# Create environment file
cp .env.example .env.local

# Fill in your environment variables
# NEON_DATABASE_URL=postgresql://...
# NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
# CLERK_SECRET_KEY=sk_test_...

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## Running the Application

### Development Mode

```bash
npm run dev
```

- Hot-reload enabled
- TypeScript checking in watch mode
- Dev server at http://localhost:3000
- Can open multiple terminals without conflicts

### Production Build

```bash
npm run build
npm start
```

Generates optimized production build in `.next/` directory.

## Code Quality

### Linting

```bash
npm run lint
```

Runs ESLint on all TypeScript and JavaScript files. Uses ESLint 9 with Next.js config.

#### Common Issues and Fixes

```bash
# Most ESLint issues can auto-fix:
npx eslint . --fix

# Check specific file:
npm run lint -- src/file.ts
```

**ESLint Rules**:
- No `any` types without explanation
- No unused variables
- No console.log in production (warnings)
- Required semicolons
- Proper import/export usage

### Code Formatting

While ESLint handles formatting, keep these guidelines:
- 2 spaces for indentation (not tabs)
- 100 character soft line limit
- Double quotes for strings

## Database Management

### Schema Changes

Schema is defined in `/db/schema.ts`. To modify:

1. Update schema in `/db/schema.ts`
2. Run Drizzle Kit to generate migrations:

```bash
npx drizzle-kit generate
```

This creates migration files in `/db/migrations/`.

3. Apply migrations:

```bash
npx drizzle-kit migrate
```

### Database Queries

Import database client:

```typescript
import { db } from "@/db";
import { users, links } from "@/db/schema";

// Query in API routes or server components
const allUsers = await db.select().from(users);
```

### Debugging Database

```typescript
// Enable query logging
const db = drizzle(sql, { logger: true });

// Or in development, inspect queries
console.log(sql.toQuery());
```

## Testing

### Running Tests

```bash
# Unit tests (when added)
npm test

# Watch mode
npm test -- --watch

# Coverage
npm test -- --coverage
```

### Creating Tests

Create test files alongside components:

```
components/
├── Button.tsx
└── Button.test.ts
```

Test template:

```typescript
// components/Button.test.ts
import { render, screen } from "@testing-library/react";
import { Button } from "./Button";

describe("Button", () => {
  it("renders with label", () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText("Click me")).toBeInTheDocument();
  });

  it("calls onClick handler", () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click me</Button>);
    screen.getByText("Click me").click();
    expect(handleClick).toHaveBeenCalled();
  });
});
```

## Git Workflow

### Branch Naming

```
feature/add-link-analytics
fix/url-validation-bug
docs/update-readme
refactor/extract-hook
```

### Commit Messages

```
Clear, descriptive commit messages

✅ Good:
- feat: Add link analytics dashboard
- fix: Resolve URL validation edge case
- docs: Update authentication guide
- refactor: Extract useLinks hook
- test: Add Button component tests

❌ Bad:
- Update stuff
- Fix bug
- WIP
- asdfg
```

### Pull Request Checklist

Before merging:
- [ ] Code follows project standards
- [ ] TypeScript compiles with no errors
- [ ] Linting passes (`npm run lint`)
- [ ] Tests pass (if applicable)
- [ ] Database migrations applied (if needed)
- [ ] Environment variables documented
- [ ] Related documentation updated

## Deployment

### Build Process

1. Ensure all tests pass
2. Run linter: `npm run lint`
3. Build: `npm run build`
4. Verify build succeeds with no errors

### Environment Variables for Production

Update in your hosting platform:
```
NEON_DATABASE_URL=postgresql://production-url
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_live_...
CLERK_SECRET_KEY=sk_live_...
```

### Deploying on Vercel (Recommended)

```bash
# Connect repository
vercel --link

# Deploy
vercel

# Deploy to production
vercel --prod
```

Vercel automatically:
- Builds your Next.js app
- Optimizes images
- Handles environment variables
- Provides edge functions
- Auto-scales for traffic

## Common Development Tasks

### Adding a New Page

```bash
# Create directory structure
mkdir -p app/dashboard/settings

# Create page file
touch app/dashboard/settings/page.tsx

# Add component
cat > app/dashboard/settings/page.tsx << 'EOF'
import { auth } from "@clerk/nextjs/server";

export default async function SettingsPage() {
  const { userId } = await auth();
  
  if (!userId) {
    return <div>Not authenticated</div>;
  }

  return (
    <div>
      <h1>Settings</h1>
    </div>
  );
}
EOF
```

### Adding a New API Endpoint

```bash
# Create API route
mkdir -p app/api/users
touch app/api/users/route.ts

# Implement route
```

### Adding Database Table

1. Define in `/db/schema.ts`
2. Run `npx drizzle-kit generate`
3. Apply migration: `npx drizzle-kit migrate`
4. Use in queries

### Debugging

Use VS Code debugger with Next.js:

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Next.js",
      "type": "node",
      "request": "launch",
      "program": "${workspaceFolder}/node_modules/.bin/next",
      "args": ["dev"],
      "cwd": "${workspaceFolder}",
      "protocol": "inspector"
    }
  ]
}
```

Or use browser DevTools with:
- Inspect elements
- Network tab for API calls
- Console for errors
- Sources for breakpoints

## Environment Checklist

Development environment should have:

- [ ] Node.js 18+
- [ ] npm/yarn latest
- [ ] Git configured
- [ ] Neon database URL
- [ ] Clerk keys
- [ ] `.env.local` created
- [ ] Dependencies installed
- [ ] Dev server running

## Troubleshooting

### Port 3000 Already in Use

```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:3000 | xargs kill -9
```

### Node Modules Issues

```bash
# Clear and reinstall
rm -rf node_modules package-lock.json
npm install
```

### TypeScript Errors

```bash
# Rebuild TypeScript
npx tsc --noEmit

# Check specific file
npx tsc src/file.ts --noEmit
```

### Database Connection Issues

```bash
# Test connection
psql $NEON_DATABASE_URL

# Check migrations applied
npx drizzle-kit status
```

### ESLint Cache Issues

```bash
# Clear ESLint cache
npx eslint --cache --cache-location=.eslintcache --fix
```
