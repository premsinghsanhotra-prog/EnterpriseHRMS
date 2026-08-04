/**
 * ==========================================================
 * Enterprise HRMS Theme Configuration
 * ==========================================================
 * Centralized design system for the entire application.
 *
 * Change values here and the whole application updates.
 * ==========================================================
 */

export const dashboardTheme = {
  /**
   * Dashboard Layout
   */
  layout: {
    background:
      "bg-gradient-to-br from-slate-50 via-white to-violet-50",

    container: "max-w-[1800px]",

    pagePadding: "p-6 lg:p-8",

    patternOpacity: "opacity-40",
  },

  /**
   * Border Radius
   */
  radius: {
    sm: "rounded-lg",
    md: "rounded-xl",
    lg: "rounded-2xl",
    xl: "rounded-3xl",
    full: "rounded-full",
  },

  /**
   * Shadows
   */
  shadow: {
    sm: "shadow-sm",
    md: "shadow-md",
    lg: "shadow-lg",
    xl: "shadow-xl",

    hover:
      "transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl",
  },

  /**
   * Card Styling
   */
  card: {
    base: "border-0 bg-white",

    hover:
      "transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl",
  },

  /**
   * Header
   */
  header: {
    height: "h-20",
  },

  /**
   * Sidebar
   */
  sidebar: {
    width: "w-72",
  },

  /**
   * Animation
   */
  animation: {
    default: "transition-all duration-300",
    fast: "transition-all duration-200",
  },
} as const;

export type DashboardTheme = typeof dashboardTheme;