# Agent Instructions

This file provides instructions and guidelines for AI agents and assistants working on the Link Shortener project.

## ⚠️ CRITICAL: READ DOCUMENTATION FIRST

**BEFORE generating ANY code, you MUST read the relevant individual instruction files from the `/docs/` directory.** This is non-negotiable and applies to every single task.

### Why This Matters
- Each document contains specific patterns, conventions, and requirements
- Skipping documentation leads to code that violates project standards
- Documentation ensures consistency across the codebase
- Understanding the patterns first prevents rework and technical debt

### Required Reading Before Any Task
- **Always** start by reading the relevant documentation files
- Do not assume you know the patterns—verify in the docsa
- Reference the table in the ["Documentation References"](#documentation-references) section
- Use the ["Quick Start for New Tasks"](#quick-start-for-new-tasks) section to identify which docs to read

## Core Rules

### UI Components
- **ALL UI elements use shadcn/ui** - Do NOT create custom components
- **Reference**: [shadcn/ui Guidelines](../docs/shadcn-ui-guidelines.md)

### Code Quality
- Follow established coding standards and conventions
- Always use TypeScript with strict mode
- Write clear, self-documenting code with meaningful names
- **Reference**: [Coding Standards](../docs/coding-standards.md)

### Architecture
- Adhere to Next.js App Router conventions
- Use Drizzle ORM for database operations
- Implement proper authentication with Clerk
- **References**: 
  - [Next.js Conventions](../docs/nextjs-conventions.md)
  - [Database Schema](../docs/database-schema.md)
  - [Authentication](../docs/authentication.md)

## Documentation References

Complete documentation is available in `/docs/`:

| Document | Purpose |
|----------|---------|
| [Project Overview](../docs/project-overview.md) | Architecture, tech stack, and project structure |
| [Coding Standards](../docs/coding-standards.md) | Code organization, naming, and quality principles |
| [TypeScript Guidelines](../docs/typescript-guidelines.md) | Type safety and TypeScript patterns |
| [Next.js Conventions](../docs/nextjs-conventions.md) | App Router, API routes, and framework best practices |
| [Database Schema](../docs/database-schema.md) | Drizzle ORM and database design |
| [Authentication](../docs/authentication.md) | Clerk setup and auth implementation |
| [Auth & Routing Patterns](../docs/auth-routing-patterns.md) | Protected routes, redirects, and auth flows |
| [UI & Components](../docs/ui-components.md) | Component structure and styling conventions |
| [shadcn/ui Guidelines](../docs/shadcn-ui-guidelines.md) | **← START HERE for UI work** - shadcn/ui components and usage |
| [Error Handling](../docs/error-handling.md) | Error patterns and handling strategies |
| [Developer Workflow](../docs/developer-workflow.md) | Testing, linting, building, and deployment |

## Quick Start for New Tasks

1. **New Feature**: Read [Project Overview](../docs/project-overview.md) and relevant domain docs
2. **UI Work**: Review [shadcn/ui Guidelines](../docs/shadcn-ui-guidelines.md) first
3. **Database Work**: Check [Database Schema](../docs/database-schema.md)
4. **Authentication**: Consult [Authentication](../docs/authentication.md)
5. **API/Routes**: Follow [Next.js Conventions](../docs/nextjs-conventions.md)
6. **Code Style**: Reference [Coding Standards](../docs/coding-standards.md)

## Key Principles

1. **Type Safety First** - Always use TypeScript with strict mode
2. **Use shadcn/ui** - Never create custom components
3. **Consistency** - Follow established patterns in the codebase
4. **Readability** - Code should be understandable without extensive comments
5. **Security** - Implement proper auth, validation, and error handling
6. **Performance** - Leverage Next.js optimization features

## When in Doubt

**READ THE DOCUMENTATION FIRST.** Do not start coding without consulting the relevant `/docs/` files:
- Check the relevant document in `/docs/`
- Follow patterns established in the existing codebase
- Prioritize type safety and readability
- Use shadcn/ui components for all UI elements

No exceptions—documentation first, code second.
