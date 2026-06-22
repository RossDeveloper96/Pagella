export const Colors = {
  ink: '#0C0F1A',
  ink2: '#141A2B',
  ink3: '#1C2540',
  line: '#283154',
  chalk: '#ECF0F8',
  muted: '#8B93AC',
  faint: '#586079',
  green: '#19D08B',
  greenPress: '#13B377',
  gold: '#F4B740',
  rosa: '#F6C9B6',
  red: '#FF5C66',
  background: '#05070D',
} as const;

export const AvatarGradients = [
  ['#19D08B', '#0E8F63'],
  ['#F4B740', '#C77D1E'],
  ['#6FA8FF', '#3257C9'],
  ['#FF7E9D', '#C53D6A'],
  ['#B98CFF', '#6D3FCB'],
  ['#FF9F6B', '#D85F2C'],
  ['#48D6D6', '#1F8F96'],
  ['#E0E6F0', '#9AA3BD'],
] as const;

export function voteColor(v: number | null): string {
  if (v === null) return Colors.faint;
  if (v >= 9) return Colors.gold;
  if (v >= 7) return Colors.green;
  if (v >= 6) return Colors.chalk;
  return Colors.red;
}
