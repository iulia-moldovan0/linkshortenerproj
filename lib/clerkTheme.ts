// Clerk appearance theme configuration
export const clerkTheme = {
  baseTheme: undefined, // Will be controlled by the document class
  appearance: {
    elements: {
      // Card styling
      card: "bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700",
      
      // Form elements
      formFieldInput: "bg-white dark:bg-slate-900 border border-gray-300 dark:border-slate-600 text-gray-900 dark:text-white",
      formFieldLabel: "text-gray-700 dark:text-gray-300",
      
      // Buttons
      button: "bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-600 dark:hover:bg-blue-700",
      buttonPrimary: "bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-600 dark:hover:bg-blue-700",
      
      // Links and text
      textLink: "text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300",
      
      // Headers and text
      headerTitle: "text-gray-900 dark:text-white",
      headerSubtitle: "text-gray-600 dark:text-gray-400",
      
      // Divider
      dividerLine: "bg-gray-200 dark:bg-slate-700",
      dividerText: "text-gray-600 dark:text-gray-400",
      
      // Social buttons
      socialButtonsBlockButton: "bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-600 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-slate-700",
      
      // Identity preview
      identityPreview: "bg-gray-50 dark:bg-slate-900",
      identityPreviewText: "text-gray-900 dark:text-white",
      
      // Footer
      footer: "text-gray-600 dark:text-gray-400",
      footerActionLink: "text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300",
      
      // User profile
      userButtonPopoverCard: "bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700",
      userButtonPopoverActionButton: "hover:bg-gray-100 dark:hover:bg-slate-700 text-gray-900 dark:text-white",
      userPreviewMainIdentifier: "text-gray-900 dark:text-white",
      userPreviewSecondaryIdentifier: "text-gray-600 dark:text-gray-400",
    },
    variables: {
      // Colors
      colorPrimary: "#2563eb", // blue-600
      colorDanger: "#dc2626", // red-600
      colorSuccess: "#16a34a", // green-600
      colorWarning: "#ea580c", // orange-600
      colorNeutral: "#6b7280", // gray-500
      
      // Backgrounds
      colorBackground: "light:white dark:rgb(15, 23, 42)", // white/slate-950
      colorInputBackground: "light:white dark:rgb(15, 23, 42)", // white/slate-900
      colorInputText: "light:rgb(17, 24, 39) dark:rgb(241, 245, 249)", // gray-900/slate-100
      
      // Borders
      colorInputBorder: "light:rgb(209, 213, 219) dark:rgb(71, 85, 105)", // gray-300/slate-600
      colorDividerPrimary: "light:rgb(229, 231, 235) dark:rgb(51, 65, 85)", // gray-200/slate-700
      
      // Text
      colorTextPrimary: "light:rgb(17, 24, 39) dark:rgb(241, 245, 249)", // gray-900/slate-100
      colorTextSecondary: "light:rgb(107, 114, 128) dark:rgb(148, 163, 184)", // gray-600/slate-400
      
      // Shadows
      shadowShimmer: "light:rgba(0, 0, 0, 0.1) dark:rgba(0, 0, 0, 0.5)",
    },
  },
};
