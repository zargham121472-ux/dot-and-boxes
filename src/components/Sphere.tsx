import React from 'react';
import Svg, { Circle, Defs, Ellipse, RadialGradient, Stop } from 'react-native-svg';

interface SphereProps {
  size: number;
  id: string;
  light?: string;
  mid?: string;
  dark?: string;
}

/** Glossy ball: light from the upper left, shade at the lower right. */
export function Sphere({
  size,
  id,
  light = '#FFFFFF',
  mid = '#F3F3F3',
  dark = '#B9B9B9',
}: SphereProps) {
  const r = size / 2;
  return (
    <Svg width={size} height={size}>
      <Defs>
        <RadialGradient id={id} cx="32%" cy="28%" r="72%">
          <Stop offset="0" stopColor={light} />
          <Stop offset="0.46" stopColor={mid} />
          <Stop offset="1" stopColor={dark} />
        </RadialGradient>
      </Defs>
      <Circle cx={r} cy={r} r={r - 0.4} fill={`url(#${id})`} />
      <Ellipse
        cx={size * 0.38}
        cy={size * 0.3}
        rx={size * 0.2}
        ry={size * 0.12}
        fill="rgba(255,255,255,0.8)"
      />
    </Svg>
  );
}
