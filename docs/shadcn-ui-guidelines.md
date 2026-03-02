# shadcn/ui Component Guidelines

## Overview

All UI elements in this project use **shadcn/ui** components. No custom components should be created. shadcn/ui provides a collection of accessible, well-designed components built on Radix UI and styled with Tailwind CSS.

## Installation & Setup

### Adding Components

Use the shadcn/ui CLI to add components to the project:

```bash
npx shadcn-ui@latest add [component-name]
```

This copies the component source to your `components/ui/` directory for full control and customization.

### Import Paths

All shadcn/ui components are located in the `components/ui/` directory:

```typescript
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
```

## Common Components

### Buttons

```typescript
import { Button } from "@/components/ui/button";

export function MyComponent() {
  return (
    <>
      <Button>Default</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="destructive">Delete</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button size="sm">Small</Button>
      <Button size="lg">Large</Button>
      <Button disabled>Disabled</Button>
    </>
  );
}
```

### Forms

```typescript
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export function MyForm() {
  return (
    <form className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" placeholder="Enter your email" />
      </div>
      <Button type="submit">Submit</Button>
    </form>
  );
}
```

### Cards

```typescript
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export function MyCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Card Title</CardTitle>
        <CardDescription>Card description goes here</CardDescription>
      </CardHeader>
      <CardContent>
        {/* Content */}
      </CardContent>
    </Card>
  );
}
```

### Dialogs & Modals

```typescript
import { Dialog, DialogContent, DialogTrigger, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export function MyDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open Dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Dialog Title</DialogTitle>
        </DialogHeader>
        {/* Content */}
      </DialogContent>
    </Dialog>
  );
}
```

## Best Practices

### 1. Using `asChild` Prop

When you need to pass a custom trigger component, use the `asChild` prop:

```typescript
// Good - uses asChild to avoid extra wrapper
<DialogTrigger asChild>
  <a href="/link">Custom Link Trigger</a>
</DialogTrigger>

// Avoid - creates wrapper div
<DialogTrigger>
  <a href="/link">Custom Link Trigger</a>
</DialogTrigger>
```

### 2. Composition Over Props

Compose components using shadcn/ui primitives rather than adding extensive custom props:

```typescript
// Good - compose with shadcn components
import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";

export function ErrorButton() {
  return (
    <Button variant="destructive">
      <AlertCircle className="mr-2 h-4 w-4" />
      Error Action
    </Button>
  );
}

// Avoid - creating custom variants not in shadcn
<CustomButton customVariant="error-with-icon">
```

### 3. Icons with Lucide React

Use Lucide React (included with shadcn/ui) for icons:

```typescript
import { ChevronRight, Search, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function MyComponent() {
  return (
    <>
      <Button>
        <Search className="mr-2 h-4 w-4" />
        Search
      </Button>
      <ChevronRight className="h-6 w-6" />
      <AlertCircle className="text-destructive" />
    </>
  );
}
```

### 4. Styling & Customization

Customize components using Tailwind CSS classes and the `className` prop:

```typescript
import { Button } from "@/components/ui/button";

export function MyComponent() {
  return (
    <Button className="w-full h-12 text-lg rounded-xl">
      Custom Styled Button
    </Button>
  );
}
```

### 5. Accessible Components

shadcn/ui components are built on accessible primitives. Always:

- Use proper semantic HTML (labels with inputs, etc.)
- Ensure keyboard navigation works
- Include ARIA attributes when necessary
- Test with screen readers

```typescript
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function AccessibleForm() {
  return (
    <div className="space-y-2">
      <Label htmlFor="name">Full Name</Label>
      <Input id="name" placeholder="Your name" />
    </div>
  );
}
```

## Antipatterns to Avoid

### ❌ Don't Create Custom Components

Instead of building your own, use and compose shadcn/ui components:

```typescript
// Bad - custom component
function MyCustomButton({ children }) {
  return (
    <button className="bg-blue px-4 py-2 rounded">
      {children}
    </button>
  );
}

// Good - use shadcn/ui
import { Button } from "@/components/ui/button";

<Button>Your content</Button>
```

### ❌ Don't Over-Style

Keep customization minimal. If you need extensive custom styling, the component may not be suitable:

```typescript
// Bad - too much custom styling
<Button className="custom-gradient custom-animation custom-border custom-shadow">
  
// Good - use component variants or simple Tailwind classes
<Button variant="secondary" className="w-full h-12">
```

### ❌ Don't Ignore Component Props

Use component props before adding classes:

```typescript
// Bad - size via className
<Button className="px-8 py-4 text-xl">
  
// Good - use size prop
<Button size="lg">
```

## Common Issues & Solutions

### Issue: Component Not Available

If a component isn't available, add it via CLI:

```bash
npx shadcn-ui@latest add [component-name]
```

Check the [shadcn/ui docs](https://ui.shadcn.com/) for available components.

### Issue: Styling Conflicts

If styles aren't applying, ensure:
1. You're importing from `@/components/ui/`
2. Tailwind CSS is properly configured
3. Component className is using Tailwind utilities

### Issue: Wrapper Elements

If you have extra wrapper divs, check if you should use `asChild`:

```typescript
// Ensure asChild is used when needed
<Trigger asChild>
  <CustomElement />
</Trigger>
```

## Resources

- [shadcn/ui Documentation](https://ui.shadcn.com/)
- [Radix UI Primitives](https://www.radix-ui.com/)
- [Lucide React Icons](https://lucide.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
