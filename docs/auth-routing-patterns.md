# Authentication & Routing Patterns

## Core Rules

1. **Clerk is the ONLY authentication method** - No alternative auth implementations
2. **All sign in/sign out flows launch as modals** - Never full-page redirects
3. **/dashboard is protected** - Requires authentication to access
4. **Login redirect strategy** - Authenticated users accessing homepage redirect to /dashboard

## Homepage (`/`) Behavior

The homepage acts as a gatekeeper that routes users based on auth state:

```typescript
// app/page.tsx
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export const metadata = {
  title: "Link Shortener",
};

export default async function Home() {
  const { userId } = await auth();

  // Redirect authenticated users to dashboard
  if (userId) {
    redirect("/dashboard");
  }

  // Public landing page for unauthenticated users
  return (
    <main>
      <h1>Link Shortener</h1>
      <p>Shorten, track, and manage your URLs</p>
      {/* Public content and call-to-action */}
    </main>
  );
}
```

## Protected Dashboard Route

The dashboard requires authentication. Use middleware for protection:

```typescript
// app/dashboard/page.tsx
import { auth } from "@clerk/nextjs/server";

export const metadata = {
  title: "Dashboard - Link Shortener",
};

export default async function Dashboard() {
  const { userId } = await auth();

  // User is automatically protected by middleware
  // This page will never render if userId is null

  return (
    <div>
      <h1>Dashboard</h1>
      {/* Authenticated user content */}
    </div>
  );
}
```

## Middleware Setup

Protect routes with Clerk middleware:

```typescript
// middleware.ts (at project root)
import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const publicRoutes = createRouteMatcher([
  "/",
  "/sign-in(.*)",
  "/sign-up(.*)",
  "/api/webhooks(.*)",
]);

export default clerkMiddleware(async (auth, request) => {
  // Protect all non-public routes
  if (!publicRoutes(request)) {
    await auth.protect();
  }
});

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest))(?:.*)|api|trpc)(.*)",
  ],
};
```

## Clerk Modal Sign In/Sign Out

### Sign In Button (Modal)

```typescript
"use client";

import { SignInButton, useAuth } from "@clerk/nextjs";
import { Button } from "@/components/common/Button";

export function AuthButtons() {
  const { isSignedIn } = useAuth();

  if (isSignedIn) {
    return <SignOutButton />;
  }

  return (
    <SignInButton mode="modal">
      <Button variant="primary">Sign In</Button>
    </SignInButton>
  );
}
```

### Sign Out Button (Modal)

```typescript
"use client";

import { SignOutButton } from "@clerk/nextjs";
import { Button } from "@/components/common/Button";

function SignOutButton() {
  return (
    <SignOutButton redirectUrl="/">
      <Button variant="secondary">Sign Out</Button>
    </SignOutButton>
  );
}
```

### Navigation Header with Auth Buttons

```typescript
"use client";

import { useAuth } from "@clerk/nextjs";
import { SignInButton } from "@clerk/nextjs";
import { SignOutButton } from "./SignOutButton";

export function Header() {
  const { isSignedIn, isLoaded, user } = useAuth();

  if (!isLoaded) return null;

  return (
    <header className="flex justify-between items-center p-4 bg-white shadow">
      <h1>Link Shortener</h1>
      <div className="flex items-center gap-4">
        {isSignedIn ? (
          <>
            <span>Welcome, {user?.firstName}</span>
            <SignOutButton />
          </>
        ) : (
          <SignInButton mode="modal">
            <button className="btn-primary">Sign In</button>
          </SignInButton>
        )}
      </div>
    </header>
  );
}
```

## API Route Protection

All API routes that require authentication should check for user:

```typescript
// app/api/links/route.ts
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function GET() {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  // Protected endpoint - fetch user's links
  // userId is guaranteed to exist here
  
  return NextResponse.json({ links: [] });
}
```

## Key Patterns Summary

| Scenario | Implementation |
|----------|----------------|
| Protect page/route | Use middleware + `await auth.protect()` |
| Check if logged in (component) | Use `useAuth()` hook in client component |
| Check if logged in (server) | Use `await auth()` in server component/route |
| Sign in modal | `<SignInButton mode="modal">` |
| Sign out modal | `<SignOutButton>` (redirects to `/`) |
| Redirect to dashboard | Use `redirect("/dashboard")` in server component |
| Get user data | Use `await currentUser()` in server component |

## Environment Variables

Required in `.env.local`:

```bash
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard
```

## Common Mistakes to Avoid

❌ **Don't mix auth methods** - Clerk only  
❌ **Don't forget middleware** - Always protect routes  
❌ **Don't use full-page `/sign-in` route** - Always modal  
❌ **Don't skip userId check in API routes** - Always validate auth  
❌ **Don't redirect from modal pages** - Let users see public content first  

## Troubleshooting

**Sign in modal not appearing**: Ensure `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` is set and `ClerkProvider` wraps app

**Redirect loops**: Check middleware configuration and public route matchers

**API returning 401**: Verify `CLERK_SECRET_KEY` is set server-side

**User can access /dashboard without login**: Ensure middleware is deployed and matches non-public route
