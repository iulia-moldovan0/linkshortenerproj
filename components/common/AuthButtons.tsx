"use client";

import { SignInButton as ClerkSignInButton, SignUpButton as ClerkSignUpButton } from "@clerk/nextjs";
import React from "react";

interface AuthButtonProps {
  variant?: "primary" | "secondary";
  size?: "sm" | "md" | "lg";
  children?: React.ReactNode;
}

const baseStyles = "font-semibold rounded-lg transition-colors inline-flex items-center justify-center";

const variantStyles = {
  primary: "bg-blue-600 hover:bg-blue-700 text-white",
  secondary: "bg-gray-200 hover:bg-gray-300 text-gray-900",
};

const sizeStyles = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2 text-base",
  lg: "px-6 py-3 text-lg",
};

/**
 * Styled Sign In Button wrapper for Clerk authentication
 */
export function SignInButton({
  variant = "primary",
  size = "md",
  children = "Sign In",
}: AuthButtonProps) {
  const className = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]}`;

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
 */
export function SignUpButton({
  variant = "secondary",
  size = "md",
  children = "Sign Up",
}: AuthButtonProps) {
  const className = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]}`;

  return (
    <ClerkSignUpButton mode="modal">
      <button className={className} aria-label="Open sign up dialog">
        {children}
      </button>
    </ClerkSignUpButton>
  );
}
