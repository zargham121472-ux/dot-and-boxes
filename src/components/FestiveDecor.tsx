import React from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Svg, { Circle, Ellipse, Polygon, Rect } from 'react-native-svg';

const STAR = '12,1.2 14.9,8 22.2,8.6 16.7,13.4 18.6,20.8 12,16.8 5.4,20.8 7.3,13.4 1.8,8.6 9.1,8';

function shade(hex: string): string {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.max(0, ((n >> 16) & 255) - 55);
  const g = Math.max(0, ((n >> 8) & 255) - 55);
  const b = Math.max(0, (n & 255) - 55);
  return `rgb(${r},${g},${b})`;
}

function Star({
  size,
  color,
  style,
}: {
  size: number;
  color: string;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View style={[styles.star, style]}>
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Polygon points={STAR} fill={shade(color)} transform="translate(0,1.5)" />
        <Polygon points={STAR} fill={color} />
        <Polygon
          points="12,4.2 13.6,8.4 18,8.8 14.7,11.6 15.8,16 12,13.6 8.2,16 9.3,11.6 6,8.8 10.4,8.4"
          fill="rgba(255,255,255,0.55)"
        />
      </Svg>
    </View>
  );
}

const STARS: { top?: string; bottom?: string; left?: string; right?: string; size: number; color: string; rotate: string }[] = [
  { top: '6%', left: '5%', size: 30, color: '#D45386', rotate: '12deg' },
  { top: '11%', right: '7%', size: 36, color: '#4AAA38', rotate: '-16deg' },
  { top: '20%', left: '3%', size: 20, color: '#D4B000', rotate: '20deg' },
  { top: '16%', right: '16%', size: 18, color: '#5A78C4', rotate: '8deg' },
  { top: '3%', left: '36%', size: 16, color: '#9478C8', rotate: '-10deg' },
  { bottom: '16%', left: '6%', size: 26, color: '#D45386', rotate: '-12deg' },
  { bottom: '20%', right: '8%', size: 22, color: '#D4B000', rotate: '18deg' },
  { bottom: '7%', left: '20%', size: 18, color: '#4AAA38', rotate: '24deg' },
  { bottom: '5%', right: '16%', size: 20, color: '#6A52C4', rotate: '-8deg' },
];

const HALFTONE = [
  { top: 18, left: 16, size: 7 },
  { top: 18, left: 36, size: 5 },
  { top: 18, left: 54, size: 7 },
  { top: 36, left: 16, size: 5 },
  { top: 36, left: 36, size: 7 },
  { top: 36, left: 54, size: 5 },
  { top: 54, left: 16, size: 7 },
  { top: 54, left: 36, size: 5 },
  { top: 54, left: 54, size: 6 },
  { top: 72, left: 26, size: 5 },
  { top: 72, left: 46, size: 7 },
];

const CONFETTI: { top?: string; bottom?: string; left?: string; right?: string; color: string; rotate: string; w: number; h: number }[] = [
  { top: '9%', left: '22%', color: '#D45386', rotate: '28deg', w: 8, h: 14 },
  { top: '6%', right: '28%', color: '#5A78C4', rotate: '-20deg', w: 7, h: 12 },
  { top: '28%', right: '6%', color: '#D4B000', rotate: '40deg', w: 8, h: 13 },
  { bottom: '28%', left: '14%', color: '#4AAA38', rotate: '-32deg', w: 7, h: 12 },
  { bottom: '14%', right: '6%', color: '#D45386', rotate: '18deg', w: 8, h: 14 },
  { bottom: '12%', left: '46%', color: '#5A78C4', rotate: '50deg', w: 6, h: 11 },
];

export function FestiveDecor() {
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {STARS.map((star, i) => (
        <Star
          key={`star-${i}`}
          size={star.size}
          color={star.color}
          style={{
            top: star.top,
            bottom: star.bottom,
            left: star.left,
            right: star.right,
            transform: [{ rotate: star.rotate }],
          }}
        />
      ))}
      {CONFETTI.map((bit, i) => (
        <View
          key={`confetti-${i}`}
          style={{
            position: 'absolute',
            top: bit.top,
            bottom: bit.bottom,
            left: bit.left,
            right: bit.right,
            width: bit.w,
            height: bit.h,
            borderRadius: 2,
            backgroundColor: bit.color,
            transform: [{ rotate: bit.rotate }],
          }}
        />
      ))}
      {HALFTONE.map((dot, i) => (
        <View
          key={`halftone-${i}`}
          style={[
            styles.halftone,
            { top: dot.top, left: dot.left, width: dot.size, height: dot.size, borderRadius: dot.size / 2 },
          ]}
        />
      ))}
    </View>
  );
}

/** Candy loading bar from the reference home screen. */
export function LoadingBarDecor() {
  return (
    <View style={styles.barWrap} pointerEvents="none">
      <Svg width="100%" height="100%" viewBox="0 0 340 100" preserveAspectRatio="xMidYMid meet">
        <Circle cx="112" cy="16" r="7" fill="#3ECFB4" />
        <Polygon points="168,4 172,13 182,15 172,18 168,28 164,18 154,15 164,13" fill="#FFF4C8" />
        <Polygon points="268,2 275,16 290,20 275,25 268,40 261,25 246,20 261,16" fill="#4ECB45" />

        <Rect x="48" y="38" width="246" height="34" rx="10" fill="#E4E4E4" />
        <Rect x="48" y="34" width="246" height="32" rx="10" fill="#FFFFFF" />
        <Rect x="176" y="40" width="108" height="20" rx="10" fill="#49B4EE" />
        <Rect x="58" y="38" width="156" height="24" rx="12" fill="#F0B400" />
        <Rect x="70" y="41" width="128" height="7" rx="3.5" fill="rgba(255,255,255,0.55)" />

        <Ellipse cx="34" cy="70" rx="18" ry="6" fill="rgba(120,50,0,0.2)" />
        <Polygon points="14,46 42,30 40,62" fill="#FFE14A" />
        <Circle cx="36" cy="60" r="12" fill="#FF7A32" />
        <Circle cx="20" cy="68" r="11" fill="#3D78F0" />
        <Ellipse cx="32" cy="55" rx="4" ry="2.4" fill="rgba(255,255,255,0.5)" />

        <Polygon
          points="292,36 300,50 316,52 302,62 306,78 292,68 278,78 282,62 268,52 284,50"
          fill="#FF4E92"
        />
        <Polygon
          points="292,42 296,50 306,51 298,57 300,66 292,60 284,66 286,57 278,51 288,50"
          fill="rgba(255,255,255,0.35)"
        />

        <Circle cx="148" cy="88" r="5.5" fill="#F08A48" />
        <Polygon points="228,78 233,88 244,90 233,93 228,104 223,93 212,90 223,88" fill="#FFF6D2" />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  star: { position: 'absolute' },
  halftone: {
    position: 'absolute',
    backgroundColor: 'rgba(255,255,255,0.22)',
  },
  barWrap: {
    alignSelf: 'stretch',
    height: 86,
    marginTop: 8,
  },
});
