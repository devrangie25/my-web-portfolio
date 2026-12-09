/**
 * Semantic theme tokens — values live in app/assets/css/main.css.
 * Use this file when documenting or building theme-aware features in TS.
 */
export const themePalettes = {
  light: {
    name: 'Light',
    description: 'Warm off-white surfaces with coral and sky accents.',
    tokens: [
      'background',
      'foreground',
      'card',
      'muted',
      'border',
      'primary',
      'secondary',
      'accent',
      'success',
    ],
  },
  dark: {
    name: 'Dark',
    description: 'Deep charcoal base with luminous coral and blue accents.',
    tokens: [
      'background',
      'foreground',
      'card',
      'muted',
      'border',
      'primary',
      'secondary',
      'accent',
      'success',
    ],
  },
} as const

export type ThemePreference = 'light' | 'dark' | 'system'