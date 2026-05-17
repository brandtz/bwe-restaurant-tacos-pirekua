import { restaurantConfig } from '@/config/restaurant.config'

/**
 * Theme bridge. Read these constants from components instead of hard-coding
 * hex values, so a single config swap re-themes the entire app for a new tenant.
 *
 * For Tailwind/NativeWind class-based styling we still rely on
 * tailwind.config.js, but anything dynamic (inline styles, RN StyleSheet,
 * SVG fills, etc.) imports from here.
 */
export const theme = {
  colors: {
    primary: restaurantConfig.theme.primary,
    secondary: restaurantConfig.theme.secondary,
    accent: restaurantConfig.theme.accent,
    background: restaurantConfig.theme.background,
    surface: restaurantConfig.theme.surface,
    surfaceAlt: restaurantConfig.theme.surfaceAlt,
    border: restaurantConfig.theme.border,
    success: restaurantConfig.theme.success,
    error: restaurantConfig.theme.error,
    warning: restaurantConfig.theme.warning,
    text: { ...restaurantConfig.theme.text },
  },
  fonts: restaurantConfig.theme.fonts,
  decorative: restaurantConfig.theme.decorative,
  radius: {
    sm: 8,
    md: 14,
    lg: 20,
    pill: 999,
  },
}

export type Theme = typeof theme
