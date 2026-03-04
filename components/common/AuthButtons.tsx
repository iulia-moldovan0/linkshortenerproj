"use client";

import { SignInButton as ClerkSignInButton, SignUpButton as ClerkSignUpButton, useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import React from "react";

interface AuthButtonProps {
  variant?: "primary" | "secondary";
  size?: "sm" | "md" | "lg";
  children?: React.ReactNode;
}

const baseStyles = "font-semibold rounded-lg transition-colors inline-flex items-center justify-center";

const variantStyles = {
  primary: "bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-600 dark:hover:bg-blue-700",
  secondary: "bg-gray-200 hover:bg-gray-300 text-gray-900 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-100",
};

const sizeStyles = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2 text-base",
  lg: "px-6 py-3 text-lg",
};

/**
 * Styled Sign In Button wrapper for Clerk authentication
 * Redirects to dashboard if user is already signed in
 */
export function SignInButton({
  variant = "primary",
  size = "md",
  children = "Sign In",
}: AuthButtonProps) {
  const { isSignedIn } = useUser();
  const router = useRouter();
  const className = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]}`;

  // If user is already signed in, redirect to dashboard instead of showing modal
  if (isSignedIn) {
    return (
      <button
        className={className}
        aria-label="Go to dashboard"
        onClick={() => router.push("/dashboard")}
      >
        {children}
      </button>
    );
  }

  return (
    <ClerkSignInButton mode="modal">
      <button className={className} aria-label="Open sign in dialog">
        {children}
      </button>
    </ClerkSignInButton>
  );
}

/**
 * Styled Sign Up Button wrapper for Clerk authentication
 * Redirects to dashboard if user is already signed in
 */
export function SignUpButton({
  variant = "secondary",
  size = "md",
  children = "Sign Up",
}: AuthButtonProps) {
  const { isSignedIn } = useUser();
  const router = useRouter();
  const className = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]}`;

  // If user is already signed in, redirect to dashboard instead of showing modal
  if (isSignedIn) {
    return (
      <button
        className={className}
        aria-label="Go to dashboard"
        onClick={() => router.push("/dashboard")}
      >
        {children}
      </button>
    );
  }

  return (
    <ClerkSignUpButton mode="modal">
      <button className={className} aria-label="Open sign up dialog">
        {children}
      </button>
    </ClerkSignUpButton>
  );
}
