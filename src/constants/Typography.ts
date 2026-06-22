import { TextStyle } from 'react-native';

export const FontFamily = {
  display: 'BarlowCondensed_700Bold',
  displayMedium: 'BarlowCondensed_500Medium',
  displaySemiBold: 'BarlowCondensed_600SemiBold',
  displayBold: 'BarlowCondensed_700Bold',
  displayExtraBold: 'BarlowCondensed_800ExtraBold',
  body: 'PlusJakartaSans_400Regular',
  bodyMedium: 'PlusJakartaSans_500Medium',
  bodySemiBold: 'PlusJakartaSans_600SemiBold',
  bodyBold: 'PlusJakartaSans_700Bold',
  bodyExtraBold: 'PlusJakartaSans_800ExtraBold',
} as const;

export const Type: Record<string, TextStyle> = {
  h1: { fontFamily: FontFamily.displayExtraBold, fontSize: 24, letterSpacing: 0.5, lineHeight: 28 },
  h2: { fontFamily: FontFamily.displayExtraBold, fontSize: 30, letterSpacing: 0.5, lineHeight: 34 },
  score: { fontFamily: FontFamily.displayExtraBold, fontSize: 54, letterSpacing: 1, lineHeight: 52 },
  scoreSm: { fontFamily: FontFamily.displayExtraBold, fontSize: 24, letterSpacing: 1, lineHeight: 28 },
  when: { fontFamily: FontFamily.displayBold, fontSize: 21, letterSpacing: 0.4, lineHeight: 24 },
  podiumNum: { fontFamily: FontFamily.displayExtraBold, fontSize: 26, lineHeight: 28 },
  voteNum: { fontFamily: FontFamily.displayExtraBold, fontSize: 40, lineHeight: 40 },
  votePill: { fontFamily: FontFamily.displayBold, fontSize: 18 },
  rank: { fontFamily: FontFamily.displayExtraBold, fontSize: 17 },
  stat: { fontFamily: FontFamily.displayExtraBold, fontSize: 30, lineHeight: 30 },
  eyebrow: {
    fontFamily: FontFamily.displaySemiBold, fontSize: 12, letterSpacing: 2,
    textTransform: 'uppercase',
  },
  tag: { fontFamily: FontFamily.displayBold, fontSize: 12, letterSpacing: 0.6 },
  body: { fontFamily: FontFamily.body, fontSize: 14, lineHeight: 20 },
  bodySmall: { fontFamily: FontFamily.body, fontSize: 13, lineHeight: 18 },
  bodySm: { fontFamily: FontFamily.bodyMedium, fontSize: 12.5, lineHeight: 17 },
  label: {
    fontFamily: FontFamily.bodySemiBold, fontSize: 11, letterSpacing: 1,
    textTransform: 'uppercase',
  },
  button: { fontFamily: FontFamily.bodyBold, fontSize: 15, letterSpacing: 0.2 },
  buttonSm: { fontFamily: FontFamily.bodyBold, fontSize: 13 },
  navLabel: { fontFamily: FontFamily.bodySemiBold, fontSize: 10, letterSpacing: 0.3 },
  sidebarLink: { fontFamily: FontFamily.bodySemiBold, fontSize: 15 },
  nick: { fontFamily: FontFamily.bodyBold, fontSize: 13 },
  name: { fontFamily: FontFamily.bodyBold, fontSize: 14.5 },
};
