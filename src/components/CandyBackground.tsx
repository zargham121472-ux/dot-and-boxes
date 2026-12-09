import React from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Svg, {
  Circle,
  Defs,
  Ellipse,
  LinearGradient,
  Path,
  Rect,
  Stop,
  G,
} from 'react-native-svg';
import { colors } from '../theme';

/** Sky + hills + candy decorations from the Figma candy world. */
export function CandyBackground({ variant = 'world' }: { variant?: 'world' | 'sky' | 'purple' }) {
  const { width, height } = useWindowDimensions();
  const hillY = height * 0.68;

  if (variant === 'purple') {
    return (
      <View pointerEvents="none" style={StyleSheet.absoluteFill}>
        <Svg width={width} height={height}>
          <Defs>
            <LinearGradient id="purp" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor="#9B6BFF" />
              <Stop offset="1" stopColor="#6B3FCC" />
            </LinearGradient>
          </Defs>
          <Rect x={0} y={0} width={width} height={height} fill="url(#purp)" />
          <Ellipse cx={width * 0.2} cy={height * 0.18} rx={70} ry={28} fill="#FFD6F0" opacity={0.5} />
          <Ellipse cx={width * 0.75} cy={height * 0.25} rx={80} ry={30} fill="#D6F0FF" opacity={0.45} />
        </Svg>
      </View>
    );
  }

  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <Svg width={width} height={height}>
        <Defs>
          <LinearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#6ECFFF" />
            <Stop offset="0.5" stopColor="#7ED7FF" />
            <Stop offset="1" stopColor="#B8ECFF" />
          </LinearGradient>
          <LinearGradient id="hill" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#7AD645" />
            <Stop offset="1" stopColor="#4E9E2A" />
          </LinearGradient>
          <LinearGradient id="sunGrad" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#FFE566" />
            <Stop offset="1" stopColor="#FFB84D" />
          </LinearGradient>
        </Defs>

        <Rect x={0} y={0} width={width} height={height} fill="url(#sky)" />

        {/* Soft sun rays */}
        <G opacity={0.18}>
          {[0, 30, 60, 90, 120, 150].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const cx = width * 0.78;
            const cy = height * 0.12;
            const x2 = cx + Math.cos(rad) * width * 0.55;
            const y2 = cy + Math.sin(rad) * height * 0.4;
            return (
              <Path
                key={deg}
                d={`M ${cx} ${cy} L ${x2} ${y2}`}
                stroke="#FFE566"
                strokeWidth={28}
                strokeLinecap="round"
              />
            );
          })}
        </G>
        <Circle cx={width * 0.78} cy={height * 0.12} r={28} fill="url(#sunGrad)" />
        <Circle cx={width * 0.76} cy={height * 0.1} r={8} fill="rgba(255,255,255,0.55)" />

        {/* Soft clouds */}
        <Ellipse cx={width * 0.16} cy={height * 0.14} rx={72} ry={28} fill="#FFD6F0" opacity={0.92} />
        <Ellipse cx={width * 0.26} cy={height * 0.145} rx={50} ry={22} fill="#FFFFFF" opacity={0.88} />
        <Ellipse cx={width * 0.55} cy={height * 0.09} rx={55} ry={22} fill="#FFE0F2" opacity={0.7} />
        <Ellipse cx={width * 0.7} cy={height * 0.22} rx={78} ry={28} fill="#D6F0FF" opacity={0.9} />
        <Ellipse cx={width * 0.82} cy={height * 0.23} rx={48} ry={20} fill="#FFFFFF" opacity={0.85} />

        {/* Stars & hearts */}
        {[
          [0.08, 0.08, '#FFE566'],
          [0.35, 0.06, '#FFE566'],
          [0.62, 0.05, '#FF9BDE'],
          [0.92, 0.1, '#FFE566'],
          [0.45, 0.18, '#C9A0FF'],
          [0.15, 0.22, '#FF9BDE'],
        ].map(([x, y, fill], i) => (
          <Circle key={i} cx={width * (x as number)} cy={height * (y as number)} r={4} fill={fill as string} />
        ))}

        {/* Hills */}
        <Path
          d={`M0 ${hillY + 40}
              C ${width * 0.18} ${hillY - 55}, ${width * 0.38} ${hillY + 55}, ${width * 0.52} ${hillY - 5}
              C ${width * 0.7} ${hillY - 50}, ${width * 0.88} ${hillY + 25}, ${width} ${hillY - 15}
              L ${width} ${height} L 0 ${height} Z`}
          fill="url(#hill)"
        />
        <Path
          d={`M0 ${hillY + 95}
              C ${width * 0.25} ${hillY + 25}, ${width * 0.5} ${hillY + 115}, ${width * 0.75} ${hillY + 45}
              C ${width * 0.9} ${hillY + 15}, ${width} ${hillY + 75}, ${width} ${hillY + 75}
              L ${width} ${height} L 0 ${height} Z`}
          fill={colors.hillDark}
          opacity={0.55}
        />

        {/* Path */}
        <Path
          d={`M ${width * 0.32} ${height}
              C ${width * 0.38} ${height * 0.88}, ${width * 0.44} ${height * 0.8}, ${width * 0.5} ${height * 0.74}
              C ${width * 0.56} ${height * 0.8}, ${width * 0.62} ${height * 0.88}, ${width * 0.68} ${height}
              Z`}
          fill="#E8C48A"
          opacity={0.95}
        />
        <Path
          d={`M ${width * 0.4} ${height}
              C ${width * 0.44} ${height * 0.9}, ${width * 0.47} ${height * 0.82}, ${width * 0.5} ${height * 0.76}
              C ${width * 0.53} ${height * 0.82}, ${width * 0.56} ${height * 0.9}, ${width * 0.6} ${height}
              Z`}
          fill="#D4A86A"
          opacity={0.5}
        />

        {/* Soft candy bushes (pack PNGs handle castle/lollipop) */}
        <Ellipse cx={width * 0.12} cy={height * 0.9} rx={58} ry={34} fill="#FF9BDE" />
        <Ellipse cx={width * 0.22} cy={height * 0.92} rx={40} ry={26} fill="#C77DFF" />
        <Ellipse cx={width * 0.88} cy={height * 0.91} rx={62} ry={36} fill="#FF9BDE" />
        <Ellipse cx={width * 0.78} cy={height * 0.93} rx={42} ry={28} fill="#B57BFF" />
      </Svg>
    </View>
  );
}
