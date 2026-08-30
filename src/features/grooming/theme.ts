/**
 * Visual system for the grooming booking flow, lifted directly from the
 * "Grooming Flow.dc.html" lo-fi wireframe handoff. Deliberately not the
 * branded `src/theme/tokens.ts` palette — the source design is an explicit
 * greyscale wireframe pass that hasn't been through a hi-fi/brand pass yet
 * (unlike the home screen). Recolor this file, not the screens, if/when
 * the flow gets a brand treatment.
 */

export const groomingColors = {
  bg: '#ffffff',
  text: '#211f1c',
  textSecondary: '#6f6a63',
  textTertiary: '#8b857d',
  textMuted: '#a09a92',
  textDisabled: '#c3bdb4',

  border: '#e5e1db',
  borderStrong: '#e0dbd4',
  borderFaint: '#ebe7e1',
  divider: '#efebe5',
  footerBorder: '#f0ece7',

  cardBg: '#fbf9f6',
  imgPlaceholderBg: '#e7e2da',
  imgPlaceholderText: '#a8a29a',

  accent: '#3f5f6f',
  accentBg: '#f1f6f8',
  accentBorder: '#dfe8ec',
  tagBg: '#e9f0f3',

  ink: '#211f1c',
  overlay: 'rgba(33,31,28,0.34)',
} as const;

export const groomingSpacing = {
  gutter: 20,
  xs: 6,
  sm: 8,
  md: 12,
  lg: 14,
  xl: 16,
  '2xl': 18,
  '3xl': 20,
  '4xl': 22,
} as const;

export const groomingRadii = {
  card: 16,
  thumbSm: 12,
  thumbLg: 12,
  pill: 999,
  slot: 11,
  day: 12,
  cta: 14,
  sheetTop: 22,
  sheetBottom: 34,
} as const;

export const groomingType = {
  h1: {
    fontFamily: 'InstrumentSans_700Bold',
    fontSize: 26,
    lineHeight: 31,
    letterSpacing: -0.4,
    color: groomingColors.text,
  },
  h2: {
    fontFamily: 'InstrumentSans_700Bold',
    fontSize: 19,
    lineHeight: 24,
    letterSpacing: -0.19,
    color: groomingColors.text,
  },
  title: {
    fontFamily: 'InstrumentSans_600SemiBold',
    fontSize: 15.5,
    lineHeight: 20,
    color: groomingColors.text,
  },
  body: {
    fontFamily: 'InstrumentSans_400Regular',
    fontSize: 13.5,
    lineHeight: 20,
    color: groomingColors.textSecondary,
  },
  small: {
    fontFamily: 'InstrumentSans_400Regular',
    fontSize: 12,
    lineHeight: 17,
    color: groomingColors.textTertiary,
  },
  price: {
    fontFamily: 'InstrumentSans_600SemiBold',
    fontSize: 15,
    color: groomingColors.text,
    fontVariant: ['tabular-nums'] as const,
  },
  label: {
    fontFamily: 'InstrumentSans_700Bold',
    fontSize: 11,
    letterSpacing: 0.9,
    color: groomingColors.textMuted,
  },
  tag: {
    fontFamily: 'InstrumentSans_600SemiBold',
    fontSize: 11,
    color: groomingColors.accent,
  },
} as const;
