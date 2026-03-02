# Database Schema and Drizzle ORM

## Overview

The project uses Drizzle ORM with PostgreSQL (Neon) for type-safe database access. The schema is defined in `/db/schema.ts` and the database client is initialized in `/db/index.ts`.

## Database Connection

### Setup (`/db/index.ts`)

```typescript
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";

if (!process.env.NEON_DATABASE_URL) {
  throw new Error("NEON_DATABASE_URL environment variable is required");
}

const sql = neon(process.env.NEON_DATABASE_URL);
export const db = drizzle(sql);
```

### Configuration (`app/drizzle.config.ts`)

```typescript
import type { Config } from "drizzle-kit";

export default {
  schema: "./db/schema.ts",
  out: "./db/migrations",
  driver: "pg",
  dbCredentials: {
    connectionString: process.env.NEON_DATABASE_URL!,
  },
} satisfies Config;
```

## Defining Tables

### Basic Table Definition

```typescript
import { pgTable, uuid, varchar, timestamp, boolean, index } from "drizzle-orm/pg-core";
import { createId } from "@paralleldrive/cuid2";

export const users = pgTable(
  "users",
  {
    id: uuid().primaryKey().defaultValue(sql`gen_random_uuid()`),
    clerkId: varchar({ length: 255 }).notNull().unique(),
    email: varchar({ length: 255 }).notNull().unique(),
    name: varchar({ length: 255}),
    createdAt: timestamp().defaultNow().notNull(),
    updatedAt: timestamp().defaultNow().notNull(),
  },
  (table) => [
    index("users_clerk_id_idx").on(table.clerkId),
    index("users_email_idx").on(table.email),
  ]
);
```

### Relationships

```typescript
import { pgTable, uuid, varchar, text, timestamp, foreignKey } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

export const links = pgTable(
  "links",
  {
    id: uuid().primaryKey().defaultValue(sql`gen_random_uuid()`),
    userId: uuid().notNull(),
    slug: varchar({ length: 255 }).notNull().unique(),
    originalUrl: text().notNull(),
    title: varchar({ length: 255 }),
    description: text(),
    expiresAt: timestamp(),
    clickCount: integer().default(0).notNull(),
    createdAt: timestamp().defaultNow().notNull(),
    updatedAt: timestamp().defaultNow().notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.userId],
      foreignColumns: [users.id],
      name: "links_user_id_fk",
    }).onDelete("cascade"),
    index("links_user_id_idx").on(table.userId),
    index("links_slug_idx").on(table.slug),
  ]
);

// Define relationships
export const usersRelations = relations(users, ({ many }) => ({
  links: many(links),
}));

export const linksRelations = relations(links, ({ one }) => ({
  user: one(users, {
    fields: [links.userId],
    references: [users.id],
  }),
}));
```

## Column Types

| Type | Drizzle | Use Case |
|------|---------|----------|
| Auto-increment ID | `serial().primaryKey()` | Simple numeric IDs |
| UUID | `uuid().defaultValue(sql\`gen_random_uuid()\``) | Primary keys |
| String | `varchar({ length: 255 })` | Limited-length text |
| Text | `text()` | Unlimited text |
| Integer | `integer()` | Numbers |
| Numeric | `numeric({ precision: 10, scale: 2 })` | Decimal values |
| Boolean | `boolean().default(false)` | True/false |
| Timestamp | `timestamp().defaultNow()` | Dates with time |
| Date | `date()` | Dates only |
| JSON | `json()` | JSON objects |
| Enum | `pgEnum("status", ["active", "inactive"])` | Fixed values |

## Constraints

```typescript
export const users = pgTable("users", {
  id: uuid().primaryKey(),
  email: varchar({ length: 255 }).notNull().unique(), // Unique constraint
  status: varchar({ length: 20 }).default("active").notNull(),
  age: integer().check(sql`age >= 18`), // Check constraint
});
```

## Querying Data

### Basic Queries

```typescript
import { db } from "@/db";
import { users, links } from "@/db/schema";
import { eq } from "drizzle-orm";

// Select all
const allUsers = await db.select().from(users);

// Select with where
const activeLinks = await db
  .select()
  .from(links)
  .where(eq(links.userId, userId));

// Select specific columns
const userEmails = await db
  .select({ email: users.email })
  .from(users);

// Limit and offset
const page1 = await db
  .select()
  .from(users)
  .limit(10)
  .offset(0);

// Order by
const recentLinks = await db
  .select()
  .from(links)
  .orderBy((table) => desc(table.createdAt))
  .limit(5);
```

### Aggregates

```typescript
import { count, sum, avg, max, min } from "drizzle-orm";

// Count
const linkCount = await db
  .select({ count: count() })
  .from(links)
  .where(eq(links.userId, userId));

// Count with SQL result type
const [result] = await db
  .select({ count: count() })
  .from(links);
const totalLinks: number = result.count;

// Sum/Avg
const stats = await db
  .select({
    totalClicks: sum(links.clickCount),
    avgClicks: avg(links.clickCount),
  })
  .from(links)
  .where(eq(links.userId, userId));
```

### Joins

```typescript
// Inner join
const userLinks = await db
  .select()
  .from(users)
  .innerJoin(links, eq(users.id, links.userId))
  .where(eq(users.id, userId));

// Left join
const allUsersWithLinks = await db
  .select()
  .from(users)
  .leftJoin(links, eq(users.id, links.userId));
```

### With Relations (Recommended)

```typescript
// Define relations in schema (see above)
// Then query with relations
const user = await db.query.users.findFirst({
  where: eq(users.id, userId),
  with: {
    links: true,
  },
});

// Nested relations
const userWithDetails = await db.query.users.findFirst({
  where: eq(users.id, userId),
  with: {
    links: {
      limit: 10,
      orderBy: desc(links.createdAt),
    },
  },
});
```

## Mutations

### Insert

```typescript
// Single insert
const newUser = await db
  .insert(users)
  .values({
    clerkId: clerkUserId,
    email: userEmail,
    name: userName,
  })
  .returning();

// Multiple inserts
await db.insert(links).values([
  { userId, slug: "link1", originalUrl: "https://..." },
  { userId, slug: "link2", originalUrl: "https://..." },
]);
```

### Update

```typescript
import { eq } from "drizzle-orm";

// Update with returning
const updated = await db
  .update(links)
  .set({
    title: newTitle,
    updatedAt: new Date(),
  })
  .where(eq(links.id, linkId))
  .returning();

// Update multiple
await db
  .update(links)
  .set({ clickCount: sql`click_count + 1` })
  .where(eq(links.userId, userId));
```

### Delete

```typescript
// Delete single
await db.delete(links).where(eq(links.id, linkId));

// Delete multiple
await db.delete(links).where(eq(links.userId, userId));
```

## Operators

```typescript
import { eq, ne, gt, gte, lt, lte, like, ilike, inArray, between, isNull, isNotNull, and, or } from "drizzle-orm";

// Comparison
where(eq(users.id, userId)) // =
where(ne(users.status, "inactive")) // !=
where(gt(links.clickCount, 100)) // >
where(gte(links.clickCount, 100)) // >=
where(lt(links.clickCount, 100)) // <
where(lte(links.clickCount, 100)) // <=

// Pattern matching
where(like(users.email, "%@gmail.com")) // Case sensitive
where(ilike(users.email, "%@GMAIL.COM")) // Case insensitive

// In array
where(inArray(users.status, ["active", "pending"]))

// Between
where(between(links.clickCount, 10, 100))

// Null checks
where(isNull(links.expiresAt))
where(isNotNull(users.name))

// Logical operators
where(and(
  eq(links.userId, userId),
  gt(links.clickCount, 0)
))

where(or(
  eq(links.status, "active"),
  isNull(links.expiresAt)
))
```

## Best Practices

1. **Always use typed queries** - Let TypeScript catch errors
2. **Use returning()** - Verify operations succeeded
3. **Define relations** - Use with relations for clean code
4. **Foreign keys** - Use CASCADE for linked data
5. **Indexes** - Add on frequently queried columns
6. **Default values** - Use for timestamps and IDs
7. **Transactions** - Group related operations
8. **Error handling** - Catch database errors in API routes

### Transaction Example

```typescript
import { db } from "@/db";

const result = await db.transaction(async (tx) => {
  // All operations here are in a transaction
  const user = await tx.insert(users).values({...}).returning();
  await tx.insert(userPreferences).values({
    userId: user[0].id,
  }).returning();
  return user[0];
});
```
