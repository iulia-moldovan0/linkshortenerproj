# Next.js Conventions

## App Router

This project uses Next.js 16 App Router (not Pages Router). All routes are defined in `/app`.

### File-based Routing

```
app/
├── page.tsx              # GET / (root route)
├── layout.tsx            # Root layout
├── dashboard/
│   ├── page.tsx          # GET /dashboard
│   ├── layout.tsx        # /dashboard layout
│   └── settings/
│       └── page.tsx      # GET /dashboard/settings
└── api/
    ├── users/
    │   ├── route.ts      # GET/POST /api/users
    │   └── [id]/
    │       └── route.ts  # GET /api/users/123
```

### Page Components

```typescript
// app/page.tsx - Main page component
import { Button } from "@/components/Button";

export const metadata = {
  title: "Link Shortener",
  description: "Shorten your URLs",
};

export default function Home() {
  return (
    <main>
      <h1>Welcome to Link Shortener</h1>
      <Button>Get Started</Button>
    </main>
  );
}
```

### Layouts

```typescript
// app/layout.tsx - Root layout
import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";

export const metadata: Metadata = {
  title: "Link Shortener",
};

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

// Nested layout
// app/dashboard/layout.tsx
import { Sidebar } from "@/components/Sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1">{children}</main>
    </div>
  );
}
```

## API Routes

### Pattern Structure

```typescript
// app/api/users/route.ts - Handles GET and POST
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";

export async function GET(request: NextRequest) {
  try {
    const users = await db.query.users.findMany();
    return NextResponse.json(users);
  } catch (error) {
    console.error("GET /api/users error:", error);
    return NextResponse.json(
      { error: "Failed to fetch users" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate input
    if (!body.email || !body.name) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const user = await db.insert(users).values(body).returning();
    return NextResponse.json(user, { status: 201 });
  } catch (error) {
    console.error("POST /api/users error:", error);
    return NextResponse.json(
      { error: "Failed to create user" },
      { status: 500 }
    );
  }
}
```

### Dynamic Route Segments

```typescript
// app/api/users/[id]/route.ts
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  
  try {
    const user = await db.query.users.findFirst({
      where: (table) => eq(table.id, id),
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json(user);
  } catch (error) {
    console.error(`GET /api/users/${id} error:`, error);
    return NextResponse.json(
      { error: "Failed to fetch user" },
      { status: 500 }
    );
  }
}
```

### Request/Response Types

```typescript
import { NextRequest, NextResponse } from "next/server";

// Common patterns
export async function handler(request: NextRequest) {
  // Get query parameters
  const searchParams = request.nextUrl.searchParams;
  const query = searchParams.get("q");

  // Get request body
  const body = await request.json();

  // Get headers
  const contentType = request.headers.get("content-type");

  // Return JSON
  return NextResponse.json({ success: true });

  // Return with custom status
  return NextResponse.json({ data }, { status: 201 });

  // Return error
  return NextResponse.json(
    { error: "Bad request" },
    { status: 400 }
  );
}
```

## Server vs Client Components

### Server Components (Default)

Use for:
- Database queries
- API calls
- Secret data (API keys)
- Large dependencies

```typescript
// app/page.tsx - Server component by default
import { db } from "@/db";

export default async function Page() {
  // Can use async directly
  const users = await db.query.users.findMany();

  return (
    <div>
      {users.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
}
```

### Client Components

Use for:
- Interactive features (useState, useEffect, etc.)
- Event listeners
- Hooks

```typescript
"use client"; // Must be at top

import { useState } from "react";

interface UserCardProps {
  user: User;
}

export function UserCard({ user }: UserCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div onClick={() => setIsExpanded(!isExpanded)}>
      <h3>{user.name}</h3>
      {isExpanded && <p>{user.email}</p>}
    </div>
  );
}
```

## Authentication with Clerk

### Layout Setup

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

### Using Clerk in Server Components

```typescript
import { auth } from "@clerk/nextjs/server";

export default async function Dashboard() {
  const { userId } = await auth();

  if (!userId) {
    return <div>Please sign in</div>;
  }

  const userLinks = await db.query.links.findMany({
    where: (table) => eq(table.userId, userId),
  });

  return <LinksList links={userLinks} />;
}
```

### Using Clerk in Client Components

```typescript
"use client";

import { useAuth } from "@clerk/nextjs";

export function UserMenu() {
  const { isSignedIn, user } = useAuth();

  if (!isSignedIn) {
    return <SignInButton />;
  }

  return <div>Welcome, {user?.fullName}</div>;
}
```

## Middleware

```typescript
// middleware.ts - at root of project
import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const isPublicRoute = createRouteMatcher(["/", "/sign-in(.*)", "/sign-up(.*)"]);

export default clerkMiddleware(async (auth, request) => {
  if (!isPublicRoute(request)) {
    await auth.protect();
  }
});

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest))(?:.*)|api|trpc)(.*)",
  ],
};
```

## Metadata

```typescript
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Link Shortener",
  description: "Shorten and manage your URLs",
  keywords: ["url", "short", "links"],
  authors: [{ name: "Your Team" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://linkshortener.com",
    title: "Link Shortener",
    description: "Shorten and manage your URLs",
  },
};

// Dynamic metadata for pages
export async function generateMetadata(
  { params }: { params: Promise<{ id: string }> },
): Promise<Metadata> {
  const { id } = await params;
  const link = await db.query.links.findFirst({
    where: (table) => eq(table.id, id),
  });

  return {
    title: link?.title || "Link",
    description: link?.originalUrl,
  };
}
```

## Static and Dynamic Rendering

```typescript
// Force static
export const dynamic = "force-static";

// Force dynamic
export const dynamic = "force-dynamic";

// Opt-in to ISR
export const revalidate = 60; // revalidate every 60 seconds

// Dynamic segments
export async function generateStaticParams() {
  const links = await db.query.links.findMany();
  return links.map((link) => ({
    id: link.id,
  }));
}
```

## Best Practices

1. **Keep server components where possible** - Only use client components for interactivity
2. **Organize by feature** - Group related routes together
3. **Use layouts effectively** - Reduce redundant queries/rendering
4. **Error boundaries** - Wrap client components with error.tsx
5. **Loading states** - Create loading.tsx for better UX
6. **Environment variables** - Use `NEXT_PUBLIC_` prefix for client-accessible variables
