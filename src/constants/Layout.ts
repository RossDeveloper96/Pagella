export const Radius = {
  sm: 8,
  md: 12,
  r: 14,
  lg: 16,
  xl: 18,
  xxl: 24,
  pill: 30,
  sheet: 26,
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
} as const;

export const Shadow = {
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.65,
    shadowRadius: 15,
    elevation: 12,
  },
  green: {
    shadowColor: '#19D08B',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 10,
  },
} as const;

export const Breakpoints = {
  tablet: 560,
  desktop: 980,
} as const;
