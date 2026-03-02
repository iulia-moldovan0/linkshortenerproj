# Authentication with Clerk

## Configuration

### Environment Variables

Create `.env.local` in the root directory:

```bash
# Clerk keys (get from Clerk dashboard)
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...

# For development with localhost
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/onboard
```

### Root Layout Setup

```typescript
// app/layout.tsx
import { ClerkProvider } from "@clerk/nextjs";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <ClerkProvider>
        <body>{children}</body>
      </ClerkProvider>
    </html>
  );
}
```

## Server-Side Usage

### Protecting Routes

```typescript
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function ProtectedPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  // Page content
  return <div>Protected content for user {userId}</div>;
}
```

### Using Middleware for Route Protection

```typescript
// middleware.ts (at project root)
import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const isPublicRoute = createRouteMatcher([
  "/",
  "/sign-in(.*)",
  "/sign-up(.*)",
  "/api/webhooks(.*)", // Clerk webhooks must be public
]);

export default clerkMiddleware(async (auth, request) => {
  if (!isPublicRoute(request)) {
    await auth.protect();
  }
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest))(?:.*)|api|trpc)(.*)",
  ],
};
```

### Get User Data in Server Components

```typescript
import { auth, currentUser } from "@clerk/nextjs/server";

// Get minimal user info (just ID and session ID)
export default async function Dashboard() {
  const { userId, sessionId } = await auth();

  if (!userId) {
    return <div>Not authenticated</div>;
  }

  return <div>Welcome, user {userId}</div>;
}

// Get full user object
export default async function Profile() {
  const user = await currentUser();

  if (!user) return <div>Not authenticated</div>;

  return (
    <div>
      <h1>{user.firstName} {user.lastName}</h1>
      <p>Email: {user.primaryEmailAddress?.emailAddress}</p>
    </div>
  );
}
```

### Linking User Data to Clerk ID

When creating app-specific user records, always store the Clerk ID:

```typescript
// app/api/auth/create-user/route.ts
import { auth, currentUser } from "@clerk/nextjs/server";
import { db } from "@/db";
import { users } from "@/db/schema";

export async function POST() {
  try {
    const { userId } = await auth();
    const user = await currentUser();

    if (!userId || !user) {
      return Response.json(
        { error: "Not authenticated" },
        { status: 401 }
      );
    }

    // Create user record linked to Clerk ID
    const appUser = await db
      .insert(users)
      .values({
        clerkId: userId,
        email: user.primaryEmailAddress?.emailAddress || "",
        name: `${user.firstName || ""} ${user.lastName || ""}`,
      })
      .onConflictDoNothing()
      .returning();

    return Response.json(appUser);
  } catch (error) {
    console.error("Create user error:", error);
    return Response.json(
      { error: "Failed to create user" },
      { status: 500 }
    );
  }
}
```

## Client-Side Usage

### Using useAuth Hook

```typescript
"use client";

import { useAuth } from "@clerk/nextjs";

export function UserProfile() {
  const { isLoaded, isSignedIn, user } = useAuth();

  if (!isLoaded) return <div>Loading...</div>;

  if (!isSignedIn) {
    return <div>Please sign in</div>;
  }

  return (
    <div>
      <h2>Hello, {user.firstName}</h2>
      <p>Email: {user.primaryEmailAddress?.emailAddress}</p>
    </div>
  );
}
```

### Using useUser Hook

```typescript
"use client";

import { useUser } from "@clerk/nextjs";

export function UserGreeting() {
  const { isLoaded, isSignedIn, user } = useUser();

  if (!isLoaded) return null;

  return (
    <div>
      {isSignedIn ? (
        <p>Welcome, {user?.firstName}</p>
      ) : (
        <p>Not signed in</p>
      )}
    </div>
  );
}
```

## Sign In / Sign Up Pages

### Create Sign-In Page

```typescript
// app/sign-in/[[...sign-in]]/page.tsx
import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <SignIn />
    </div>
  );
}
```

### Create Sign-Up Page

```typescript
// app/sign-up/[[...sign-up]]/page.tsx
import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <SignUp />
    </div>
  );
}
```

### Customize Auth Pages

```typescript
import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="auth-container">
      <h1>Sign In to Link Shortener</h1>
      <SignIn
        appearance={{
          elements: {
            rootBox: "auth-root",
            card: "auth-card",
            formButtonPrimary: "btn-primary",
          },
        }}
      />
    </div>
  );
}
```

## Webhooks

Clerk can send webhooks to sync user data:

```typescript
// app/api/webhooks/clerk/route.ts
import { Webhook } from "svix";
import { headers } from "next/headers";
import { WebhookEvent } from "@clerk/nextjs/server";
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function POST(req: Request) {
  const SIGNING_SECRET = process.env.CLERK_WEBHOOK_SECRET;

  if (!SIGNING_SECRET) {
    throw new Error("CLERK_WEBHOOK_SECRET not set");
  }

  // Get headers
  const headerPayload = await headers();
  const svix_id = headerPayload.get("svix-id");
  const svix_timestamp = headerPayload.get("svix-timestamp");
  const svix_signature = headerPayload.get("svix-signature");

  if (!svix_id || !svix_timestamp || !svix_signature) {
    return new Response("Error occured -- no svix headers", {
      status: 400,
    });
  }

  const body = await req.text();
  const wh = new Webhook(SIGNING_SECRET);

  let evt: WebhookEvent;

  try {
    evt = wh.verify(body, {
      "svix-id": svix_id,
      "svix-timestamp": svix_timestamp,
      "svix-signature": svix_signature,
    }) as WebhookEvent;
  } catch (err) {
    console.error("Error verifying webhook:", err);
    return new Response("Error occured", { status: 400 });
  }

  const eventType = evt.type;

  if (eventType === "user.created") {
    await db.insert(users).values({
      clerkId: evt.data.id,
      email: evt.data.email_addresses[0]?.email_address || "",
      name: `${evt.data.first_name || ""} ${evt.data.last_name || ""}`.trim(),
    }).onConflictDoNothing();
  }

  if (eventType === "user.updated") {
    await db
      .update(users)
      .set({
        email: evt.data.email_addresses[0]?.email_address || "",
        name: `${evt.data.first_name || ""} ${evt.data.last_name || ""}`.trim(),
      })
      .where(eq(users.clerkId, evt.data.id));
  }

  if (eventType === "user.deleted") {
    await db
      .delete(users)
      .where(eq(users.clerkId, evt.data.id || ""));
  }

  return new Response("Webhook processed", { status: 200 });
}
```

## Best Practices

1. **Always use `await auth()` in server components** - Not optional
2. **Protect API routes early** - Check auth before processing
3. **Store Clerk ID locally** - Link to app-specific user records
4. **Use TypeScript** - Let Clerk types guide you
5. **Handle loading states** - Always check `isLoaded` on client
6. **Sync with webhooks** - Keep local user data updated
7. **Use meaningful redirects** - Point users to appropriate pages
8. **Error messages** - Don't expose sensitive auth details
