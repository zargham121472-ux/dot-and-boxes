import React from 'react';
import Svg, { Circle, Defs, Ellipse, LinearGradient, Path, Rect, Stop } from 'react-native-svg';

/** White two-person silhouette — Figma Play Local icon */
export function KidsIcon({ size = 40 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 48 40">
      <Circle cx="16" cy="11" r="7" fill="#FFFFFF" />
      <Path d="M4 34c1.2-9 6.8-14 12-14s10.8 5 12 14v2H4v-2z" fill="#FFFFFF" />
      <Circle cx="33" cy="12" r="6.2" fill="#FFFFFF" />
      <Path d="M22.5 34c1-8 5.8-12.5 10.5-12.5S43.5 26 44.5 34v2h-22v-2z" fill="#FFFFFF" />
    </Svg>
  );
}

/** White wireframe globe — Figma Play Online icon */
export function GlobeIcon({ size = 34 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32">
      <Circle cx="16" cy="16" r="11" stroke="#FFFFFF" strokeWidth="2.2" fill="none" />
      <Ellipse cx="16" cy="16" rx="5" ry="11" stroke="#FFFFFF" strokeWidth="1.8" fill="none" />
      <Path
        d="M5.2 16h21.6M6.6 10.8h18.8M6.6 21.2h18.8"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </Svg>
  );
}

/** White gear — Figma Setting icon */
export function GearIcon({ size = 32 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32">
      <Path
        d="M13.1 3.4h5.8l.7 2.9 2.6 1.1 2.8-1.2 2.7 4.6-2.1 2.1.2 2.8 2.1 2.1-2.7 4.6-2.8-1.2-2.6 1.1-.7 2.9h-5.8l-.7-2.9-2.6-1.1-2.8 1.2-2.7-4.6 2.1-2.1-.2-2.8-2.1-2.1 2.7-4.6 2.8 1.2 2.6-1.1.7-2.9z"
        fill="#FFFFFF"
      />
      <Circle cx="16" cy="16" r="4.2" fill="#7A3FE0" />
      <Circle cx="16" cy="16" r="2.6" fill="#FFFFFF" />
    </Svg>
  );
}

/** Back chevron for candy purple button */
export function BackArrowIcon({ size = 22 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        d="M14.5 5.2 7.4 12l7.1 6.8"
        stroke="#FFFFFF"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </Svg>
  );
}

export function LockGlyph({ size = 18 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Defs>
        <LinearGradient id="lockBody" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#FFE08A" />
          <Stop offset="0.4" stopColor="#E8A63A" />
          <Stop offset="1" stopColor="#B87412" />
        </LinearGradient>
        <LinearGradient id="shackle" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#A86A18" />
          <Stop offset="0.5" stopColor="#F6D48A" />
          <Stop offset="1" stopColor="#A86A18" />
        </LinearGradient>
      </Defs>
      <Path
        d="M8 10.2V8a4 4 0 0 1 8 0v2.2"
        stroke="url(#shackle)"
        strokeWidth="2.3"
        fill="none"
        strokeLinecap="round"
      />
      <Rect x="5" y="10" width="14" height="11" rx="2.6" fill="url(#lockBody)" />
      <Rect x="6.2" y="11" width="11.6" height="3" rx="1.4" fill="rgba(255,255,255,0.4)" />
      <Circle cx="12" cy="15.4" r="1.5" fill="#FFF6DE" />
      <Rect x="11.3" y="15.6" width="1.4" height="2.4" rx="0.6" fill="#FFF6DE" />
    </Svg>
  );
}
