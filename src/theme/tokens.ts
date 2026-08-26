/**
 * Dr. Paws design tokens.
 *
 * Derived from the Dr. Paws Brand Guide + app moodboard:
 * "premium hospitality meets modern healthcare" — elegant not clinical,
 * colourful not overstimulating, soft on the eyes, playful yet sophisticated.
 *
 * Roca One (brand display serif) is a commercial font not available as a
 * free/system font for React Native — Fraunces is used as the closest
 * warm, editorial-serif substitute. Open Sans matches the brand guide's
 * secondary/tertiary font exactly. "Open Sans Condensed" (brand eyebrow/
 * label style) has no free condensed-width equivalent, so labels use
 * Open Sans SemiBold + wide letter-spacing + a slight horizontal scale
 * (see `typography.condensedLabel` transform) to approximate it.
 */

// ---------------------------------------------------------------------------
// Color
// ---------------------------------------------------------------------------

const brand = {
  navy: '#364A5E', // Dark Slate Blue — primary
  amber: '#FEC877', // Amber Glow — primary
  cream: '#F4F1E0', // Sparkling — primary
  countryBlue: '#75A7B3', // secondary
  wedgewood: '#5381A2', // secondary
  greenSmoke: '#A3B267', // secondary
  fieryCoral: '#EC5F35', // secondary
  white: '#FFFFFF',
} as const;

export const colors = {
  brand,

  bg: {
    primary: brand.cream,
    secondary: brand.white,
    tertiary: 'rgba(54, 74, 94, 0.05)',
    inverse: brand.navy,
  },

  text: {
    primary: brand.navy,
    secondary: 'rgba(54, 74, 94, 0.7)',
    tertiary: 'rgba(54, 74, 94, 0.45)',
    inverse: brand.white,
    link: brand.wedgewood,
  },

  border: {
    primary: 'rgba(54, 74, 94, 0.1)',
    secondary: 'rgba(54, 74, 94, 0.06)',
    focus: brand.wedgewood,
  },

  accent: {
    primary: brand.navy,
    secondary: brand.amber,
    tertiary: brand.countryBlue,
  },

  status: {
    success: brand.greenSmoke,
    successBg: 'rgba(163, 178, 103, 0.25)',
    successText: '#5C6B30',
    warning: brand.amber,
    error: brand.fieryCoral,
    info: brand.wedgewood,
  },

  overlay: 'rgba(54, 74, 94, 0.4)',
} as const;

// ---------------------------------------------------------------------------
// Spacing — 4px base, generous multiples (moodboard calls for "airy" layout)
// ---------------------------------------------------------------------------

export const spacing = {
  none: 0,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
  '4xl': 48,
  '5xl': 64,
} as const;

// ---------------------------------------------------------------------------
// Typography
// ---------------------------------------------------------------------------

export const typography = {
  fontFamily: {
    display: 'Fraunces_600SemiBold',
    displayBold: 'Fraunces_700Bold',
    body: 'OpenSans_400Regular',
    bodyMedium: 'OpenSans_500Medium',
    bodySemiBold: 'OpenSans_600SemiBold',
    bodyBold: 'OpenSans_700Bold',
  },

  size: {
    xs: 11,
    sm: 12.5,
    base: 14,
    md: 15,
    lg: 17,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
  },

  lineHeight: {
    tight: 1.15,
    normal: 1.35,
    relaxed: 1.55,
  },

  /** Eyebrow / section-label style approximating "Open Sans Condensed". */
  condensedLabel: {
    fontFamily: 'OpenSans_600SemiBold',
    fontSize: 12,
    letterSpacing: 1.1,
    transform: [{ scaleX: 0.92 }] as const,
  },
} as const;

// ---------------------------------------------------------------------------
// Radii
// ---------------------------------------------------------------------------

export const radii = {
  sm: 8,
  md: 14,
  lg: 20,
  xl: 24,
  full: 999,
} as const;

// ---------------------------------------------------------------------------
// Shadows — soft only; brand guide forbids heavy drop shadows/gradients
// ---------------------------------------------------------------------------

export const shadows = {
  sm: {
    shadowColor: brand.navy,
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  md: {
    shadowColor: brand.navy,
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
} as const;

// ---------------------------------------------------------------------------
// Motion
// ---------------------------------------------------------------------------

export const motion = {
  duration: {
    fast: 150,
    normal: 250,
    slow: 400,
  },
} as const;

export const theme = { colors, spacing, typography, radii, shadows, motion } as const;

export type Theme = typeof theme;
export default theme;
