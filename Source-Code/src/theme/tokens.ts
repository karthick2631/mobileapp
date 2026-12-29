export const colors = {
  primary: '#4F46E5',
  primaryPressed: '#3730A3',
  primarySoft: '#EEF2FF',
  background: '#F8FAFC',
  surface: '#FFFFFF',
  text: '#172033',
  textMuted: '#64748B',
  border: '#CBD5E1',
  success: '#166534',
  successSoft: '#DCFCE7',
  warning: '#92400E',
  warningSoft: '#FEF3C7',
  danger: '#B91C1C',
  dangerSoft: '#FEE2E2',
  white: '#FFFFFF',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 999,
} as const;

export const typography = {
  heading: {
    fontSize: 28,
    lineHeight: 36,
    fontWeight: '700' as const,
  },
  title: {
    fontSize: 20,
    lineHeight: 28,
    fontWeight: '700' as const,
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '400' as const,
  },
  label: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '600' as const,
  },
  caption: {
    fontSize: 12,
    lineHeight: 18,
    fontWeight: '400' as const,
  },
} as const;
