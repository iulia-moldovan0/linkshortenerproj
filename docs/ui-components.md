# UI Components & Styling

## Component Structure

### File Organization

```
components/
├── common/
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── Badge.tsx
│   └── Input.tsx
├── layout/
│   ├── Header.tsx
│   ├── Sidebar.tsx
│   ├── Footer.tsx
│   └── Navigation.tsx
├── features/
│   ├── LinkForm.tsx
│   ├── LinkCard.tsx
│   └── LinkStats.tsx
└── index.ts              # Export all components
```

### Component Template

```typescript
// components/common/Button.tsx
"use client";

import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  children: React.ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  isLoading = false,
  disabled = false,
  className = "",
  children,
  ...props
}: ButtonProps) {
  const baseStyles = "font-semibold rounded-lg transition-colors";
  
  const variantStyles = {
    primary: "bg-blue-600 hover:bg-blue-700 text-white",
    secondary: "bg-gray-200 hover:bg-gray-300 text-gray-900",
    danger: "bg-red-600 hover:bg-red-700 text-white",
  };

  const sizeStyles = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg",
  };

  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className} ${
        disabled || isLoading ? "opacity-50 cursor-not-allowed" : ""
      }`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? <span>Loading...</span> : children}
    </button>
  );
}
```

## Tailwind CSS Styling

### Configuration

The project uses Tailwind CSS v4 with PostCSS. Styles are defined in `app/globals.css`.

### CSS Structure

```css
/* app/globals.css */
@import "tailwindcss";

@layer base {
  html {
    @apply scroll-smooth;
  }

  body {
    @apply bg-gray-50 text-gray-900;
  }
}

@layer components {
  .btn-primary {
    @apply px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors;
  }

  .card {
    @apply bg-white rounded-lg shadow-md p-4;
  }

  .input-base {
    @apply px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500;
  }
}

@layer utilities {
  .truncate-2 {
    @apply line-clamp-2;
  }
}
```

### Utility Classes to Avoid

Don't use inline Tailwind for complex styles. Use component classes instead:

```typescript
// Bad - too many utilities inline
<div className="bg-white rounded-lg shadow-md p-6 border border-gray-200 hover:shadow-lg transition-shadow">

// Good - use component class
<div className="card hover:shadow-lg">
```

### Responsive Design

```typescript
// Use Tailwind breakpoints
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  {/* Cards */}
</div>

// Mobile-first approach
export function ResponsiveGrid() {
  return (
    <div className="space-y-4 md:grid md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
      {/* Content */}
    </div>
  );
}
```

## React Component Patterns

### Presentational Components

Pure components that accept props, no side effects:

```typescript
interface CardProps {
  title: string;
  description?: string;
  children?: React.ReactNode;
}

export function Card({ title, description, children }: CardProps) {
  return (
    <div className="card">
      <h3 className="text-lg font-semibold">{title}</h3>
      {description && <p className="text-gray-600">{description}</p>}
      {children}
    </div>
  );
}
```

### Container/Smart Components

Components that manage state and fetch data:

```typescript
"use client";

import { useState, useEffect } from "react";
import { LinkCard } from "@/components/features/LinkCard";

export function LinksList({ userId }: { userId: string }) {
  const [links, setLinks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchUserLinks();
  }, [userId]);

  async function fetchUserLinks() {
    try {
      const res = await fetch(`/api/links?userId=${userId}`);
      const data = await res.json();
      setLinks(data);
    } catch (error) {
      console.error("Failed to fetch links:", error);
    } finally {
      setIsLoading(false);
    }
  }

  if (isLoading) return <div>Loading...</div>;

  return (
    <div className="space-y-4">
      {links.map((link) => (
        <LinkCard key={link.id} link={link} />
      ))}
    </div>
  );
}
```

### Controlled Components

Always use controlled inputs for forms:

```typescript
"use client";

import { useState } from "react";

export function UrlForm({ onSubmit }: { onSubmit: (url: string) => void }) {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!url.trim()) {
      setError("URL is required");
      return;
    }

    try {
      new URL(url);
      onSubmit(url);
      setUrl("");
    } catch {
      setError("Invalid URL format");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://example.com"
          className="input-base w-full"
        />
        {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
      </div>
      <button type="submit" className="btn-primary">
        Shorten URL
      </button>
    </form>
  );
}
```

## Commonly Used Components

### Loading Skeleton

```typescript
export function LoadingSkeleton() {
  return (
    <div className="animate-pulse space-y-4">
      <div className="h-12 bg-gray-200 rounded"></div>
      <div className="h-6 bg-gray-200 rounded w-3/4"></div>
      <div className="h-6 bg-gray-200 rounded w-1/2"></div>
    </div>
  );
}
```

### Toast Notifications

```typescript
interface ToastProps {
  message: string;
  type: "success" | "error" | "info";
  duration?: number;
}

"use client";

import { useEffect, useState } from "react";

export function Toast({ message, type, duration = 3000 }: ToastProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(false), duration);
    return () => clearTimeout(timer);
  }, [duration]);

  if (!isVisible) return null;

  const bgColor = {
    success: "bg-green-500",
    error: "bg-red-500",
    info: "bg-blue-500",
  }[type];

  return (
    <div className={`${bgColor} text-white px-4 py-2 rounded-lg`}>
      {message}
    </div>
  );
}
```

### Modal/Dialog

```typescript
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export function Modal({ isOpen, onClose, title, children }: ModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white rounded-lg p-6 max-w-md w-full">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">{title}</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
```

## Dark Mode (If Implementing)

Add to Tailwind config:

```javascript
// tailwind.config.js
module.exports = {
  darkMode: "class",
  // ... other config
};
```

Use in components:

```typescript
<div className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
  {/* Content */}
</div>
```

## Accessibility Best Practices

1. **Use semantic HTML**
```typescript
<button>Action</button>  // Good
<div onClick={...}>Click me</div>  // Bad
```

2. **Add ARIA labels**
```typescript
<button aria-label="Close menu" onClick={closeMenu}>×</button>
```

3. **Keyboard navigation**
```typescript
function handleKeyDown(e: React.KeyboardEvent) {
  if (e.key === "Escape") {
    closeModal();
  }
}
```

4. **Color contrast** - Use Tailwind's built-in accessible colors
5. **Focus states** - Always include visible focus indicators
6. **Images** - Always add alt text

## CSS-in-JS (Avoid)

Don't add inline styles. Use Tailwind utilities instead:

```typescript
// Bad
<div style={{ backgroundColor: "blue", padding: "16px" }}>

// Good
<div className="bg-blue-600 p-4">
```
