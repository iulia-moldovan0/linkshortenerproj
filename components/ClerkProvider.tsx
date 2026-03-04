"use client";

import { useEffect, useState } from "react";
import { ClerkProvider as ClerkProviderComponent } from "@clerk/nextjs";
import React from "react";

export function ClerkProvider({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Check if dark mode is enabled
    const darkMode = document.documentElement.classList.contains("dark");
    setIsDark(darkMode);

    // Listen for dark mode changes
    const observer = new MutationObserver(() => {
      const isDarkMode = document.documentElement.classList.contains("dark");
      setIsDark(isDarkMode);
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  if (!mounted) {
    return <>{children}</>;
  }

  const clerkAppearance = {
    elements: {
      // Card styling
      card: `bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700`,

      // Form elements
      formFieldInput:
        "bg-white dark:bg-slate-900 border border-gray-300 dark:border-slate-600 text-gray-900 dark:text-white rounded-md focus:ring-2 focus:ring-blue-500",
      formFieldLabel: "text-gray-700 dark:text-gray-300 text-sm font-medium",

      // Buttons
      button:
        "bg-white dark:bg-slate-700 border border-gray-300 dark:border-slate-600 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-slate-600",
      buttonPrimary:
        "bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-600 dark:hover:bg-blue-700",

      // Links and text
      textLink:
        "text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300",

      // Headers and text
      headerTitle: "text-gray-900 dark:text-white",
      headerSubtitle: "text-gray-600 dark:text-gray-400",

      // Divider
      dividerLine: "bg-gray-200 dark:bg-slate-700",
      dividerText: "text-gray-600 dark:text-gray-400",

      // Social buttons
      socialButtonsBlockButton:
        "bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-600 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-slate-700",

      // Identity preview
      identityPreview: "bg-gray-50 dark:bg-slate-900",
      identityPreviewText: "text-gray-900 dark:text-white",

      // Footer
      footer: "text-gray-600 dark:text-gray-400",
      footerActionLink:
        "text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300",

      // User button
      userButtonPopoverCard:
        "bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 shadow-lg",
      userButtonPopoverActionButton:
        "hover:bg-gray-100 dark:hover:bg-slate-700 text-gray-900 dark:text-white",
      userPreviewMainIdentifier: "text-gray-900 dark:text-white",
      userPreviewSecondaryIdentifier: "text-gray-600 dark:text-gray-400",
    },
    variables: {
      colorPrimary: "#2563eb",
      colorDanger: "#dc2626",
      colorSuccess: "#16a34a",
      colorWarning: "#ea580c",
      colorNeutral: "#6b7280",
    },
  };

  return (
    <ClerkProviderComponent appearance={clerkAppearance}>
      {children}
    </ClerkProviderComponent>
  );
}
