# Project Overview

## Project Purpose

Link Shortener is a Next.js application that provides URL shortening capabilities with user authentication and management features.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19, TypeScript, Tailwind CSS |
| **Framework** | Next.js 16.1.6 (App Router) |
| **Backend** | Next.js API Routes |
| **Database** | Neon (PostgreSQL), Drizzle ORM 0.45.1 |
| **Authentication** | Clerk 6.38.0 |
| **Build Tool** | TypeScript 5 |
| **Linting** | ESLint 9 |
| **Styling** | Tailwind CSS 4 |

## Project Structure

```
linkshortenerproj/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout wrapper
│   ├── page.tsx           # Home page
│   ├── globals.css        # Global styles
│   ├── agents.md          # Agent instructions (deprecated)
│   └── drizzle.config.ts  # Drizzle ORM configuration
├── db/
│   ├── index.ts           # Database client setup
│   └── schema.ts          # Table definitions
├── public/                # Static assets
├── docs/                  # Documentation for agents
├── package.json           # Dependencies and scripts
├── tsconfig.json          # TypeScript configuration
├── next.config.ts         # Next.js configuration
├── eslint.config.mjs      # ESLint configuration
└── README.md              # Project README
```

## Key Directories

### `/app`
Contains all Next.js App Router pages, layouts, and server components. Each directory can have:
- `page.tsx` - Route component
- `layout.tsx` - Shared layout
- `route.ts` - API route handler

### `/db`
Database layer with Drizzle ORM setup:
- `index.ts` - Database client initialization
- `schema.ts` - Table definitions and relationships

### `/docs`
Agent and developer documentation (this directory)

### `/public`
Static assets served directly

## Core Dependencies

### Runtime
- **@clerk/nextjs** (6.38.0) - Authentication management
- **drizzle-orm** (0.45.1) - Type-safe ORM
- **@neondatabase/serverless** (1.0.2) - Neon PostgreSQL driver
- **dotenv** (17.3.1) - Environment variables

### Development  
- **drizzle-kit** (0.31.9) - Database migrations and schema generation
- **@tailwindcss/postcss** (4) - Tailwind CSS processing
- **tsx** (4.21.0) - TypeScript executor
- **eslint** (9) - Code linting

## Important Configuration Files

### `tsconfig.json`
- **Target**: ES2017
- **Mode**: Strict mode enabled
- **Path alias**: `@/*` maps to workspace root
- **Module**: ESNext with bundler resolution

### `next.config.ts`
Located in root, currently minimal configuration. Extend here as needed for:
- Image optimization
- Custom webpack config
- Environment variables
- Runtime configuration

### Environment Variables
Store in `.env.local`:
```
NEON_DATABASE_URL=postgresql://...
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=...
CLERK_SECRET_KEY=...
```

## Building and Running

```bash
# Development
npm run dev          # Start dev server at localhost:3000

# Production
npm run build        # Build for production
npm start           # Start production server

# Linting
npm run lint        # Run ESLint
```

## Database Setup

Uses Drizzle ORM with Neon PostgreSQL:
1. Connection string in environment
2. Schema defined in `/db/schema.ts`
3. Migrations managed via `drizzle-kit`

Pull database client from `/db/index.ts` for use in API routes and server components.
