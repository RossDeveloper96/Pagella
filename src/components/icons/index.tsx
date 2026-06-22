import Svg, { Path, Circle, Rect } from 'react-native-svg';
import { Colors } from '@/constants/Colors';

type IconProps = { size?: number; color?: string };

export function BrandMark({ size = 34 }: { size?: number }) {
  return (
    <Svg viewBox="0 0 24 24" width={size * 0.59} height={size * 0.59} fill="none">
      <Path d="M12 2 4.5 7v10L12 22l7.5-5V7L12 2Z" stroke="#04140d" strokeWidth={2} strokeLinejoin="round" />
      <Circle cx={12} cy={12} r={2.4} fill="#04140d" />
    </Svg>
  );
}

export function CalendarIcon({ size = 23, color = 'currentColor' }: IconProps) {
  return (
    <Svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth={2}>
      <Rect x={3} y={4.5} width={18} height={16} rx={3} />
      <Path d="M3 9h18M8 2.5v4M16 2.5v4" />
    </Svg>
  );
}

export function TrophyIcon({ size = 13, color = 'currentColor' }: IconProps) {
  return (
    <Svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth={2} strokeLinejoin="round">
      <Path d="M7 4h10v4a5 5 0 0 1-10 0V4Z" />
      <Path d="M7 5H4.4v1A3 3 0 0 0 7 9M17 5h2.6v1A3 3 0 0 1 17 9M9.6 15h4.8L14 19h-4l-.4-4Z" />
      <Path d="M8.5 19h7" />
    </Svg>
  );
}

export function TrophyNavIcon({ size = 23, color = 'currentColor' }: IconProps) {
  return (
    <Svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth={2}>
      <Path d="M6 4h12v3a6 6 0 0 1-12 0V4Z" />
      <Path d="M6 6H3.5v1A3.5 3.5 0 0 0 6 10M18 6h2.5v1A3.5 3.5 0 0 1 18 10M9.5 14.5h5L14 20h-4l-.5-5.5Z" />
      <Path d="M8 20h8" />
    </Svg>
  );
}

export function UserIcon({ size = 23, color = 'currentColor' }: IconProps) {
  return (
    <Svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth={2}>
      <Circle cx={12} cy={8} r={4} />
      <Path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
    </Svg>
  );
}

export function PlusIcon({ size = 28, color = 'currentColor' }: IconProps) {
  return (
    <Svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth={2.4} strokeLinecap="round">
      <Path d="M12 5v14M5 12h14" />
    </Svg>
  );
}

export function PinIcon({ size = 13, color = 'currentColor' }: IconProps) {
  return (
    <Svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth={2} strokeLinejoin="round">
      <Path d="M12 21s7-6.3 7-11a7 7 0 1 0-14 0c0 4.7 7 11 7 11Z" />
      <Circle cx={12} cy={10} r={2.4} />
    </Svg>
  );
}

export function ShuffleIcon({ size = 16, color = 'currentColor' }: IconProps) {
  return (
    <Svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <Path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5" />
    </Svg>
  );
}

export function BarsIcon({ size = 11, color = 'currentColor' }: IconProps) {
  return (
    <Svg viewBox="0 0 24 24" width={size} height={size} fill={color}>
      <Rect x={3} y={13} width={4} height={7} rx={1} />
      <Rect x={10} y={9} width={4} height={11} rx={1} />
      <Rect x={17} y={4} width={4} height={16} rx={1} />
    </Svg>
  );
}

export function ShieldIcon({ size = 12, color = 'currentColor' }: IconProps) {
  return (
    <Svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth={2} strokeLinejoin="round">
      <Path d="M12 2.5 5 5v6c0 4.2 3 7.5 7 8.5 4-1 7-4.3 7-8.5V5l-7-2.5Z" />
      <Path d="m9 11 2 2 4-4" />
    </Svg>
  );
}

export function WhatsAppIcon({ size = 17 }: { size?: number }) {
  return (
    <Svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor">
      <Path d="M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.5A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1 1 12 20Zm4.6-5.9c-.3-.1-1.5-.7-1.7-.8s-.4-.1-.5.1-.6.8-.8 1-.3.1-.5 0a6.5 6.5 0 0 1-3.2-2.8c-.2-.4.2-.4.6-1.2.1-.2 0-.3 0-.5l-.7-1.6c-.2-.5-.4-.4-.6-.4h-.4a1 1 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11 11 0 0 0 4.3 3.8c1.6.7 1.9.6 2.3.5a2.4 2.4 0 0 0 1.5-1.1 2 2 0 0 0 .1-1.1c0-.1-.2-.2-.5-.3Z" />
    </Svg>
  );
}

export function BackIcon({ size = 20, color = 'currentColor' }: IconProps) {
  return (
    <Svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <Path d="M15 18l-6-6 6-6" />
    </Svg>
  );
}
