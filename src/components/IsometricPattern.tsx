import React, { useMemo } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Svg, { Circle, Line, Polygon } from 'react-native-svg';

/** Soft isometric cubes + dots matching the Figma orange playground. */
export function IsometricPattern() {
  const { width, height } = useWindowDimensions();

  const elements = useMemo(() => {
    const nodes: React.ReactNode[] = [];
    const cellW = 110;
    const cellH = 62;
    const cols = Math.ceil(width / cellW) + 1;
    const rows = Math.ceil(height / cellH) + 1;

    let key = 0;
    for (let r = -1; r < rows; r += 1) {
      for (let c = -1; c < cols; c += 1) {
        // Skip many cells to keep SVG light
        if ((c + r * 2) % 3 === 0) {
          key += 1;
          continue;
        }
        const ox = c * cellW + (r % 2 === 0 ? 0 : cellW / 2);
        const oy = r * cellH + 20;
        const s = 26;
        const opacity = 0.14 + (((c + r) % 3) * 0.04);

        nodes.push(
          <Polygon
            key={`t-${key}`}
            points={`${ox},${oy - s * 0.35} ${ox + s * 0.7},${oy} ${ox},${oy + s * 0.35} ${ox - s * 0.7},${oy}`}
            fill="rgba(255,255,255,0.04)"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth={1.4}
            opacity={opacity}
          />
        );
        nodes.push(
          <Polygon
            key={`l-${key}`}
            points={`${ox - s * 0.7},${oy} ${ox},${oy + s * 0.35} ${ox},${oy + s * 0.85} ${ox - s * 0.7},${oy + s * 0.5}`}
            fill="rgba(140,45,0,0.1)"
            stroke="rgba(255,220,180,0.14)"
            strokeWidth={1}
            opacity={opacity}
          />
        );
        nodes.push(
          <Polygon
            key={`r-${key}`}
            points={`${ox + s * 0.7},${oy} ${ox},${oy + s * 0.35} ${ox},${oy + s * 0.85} ${ox + s * 0.7},${oy + s * 0.5}`}
            fill="rgba(255,190,90,0.07)"
            stroke="rgba(255,230,200,0.14)"
            strokeWidth={1}
            opacity={opacity}
          />
        );

        if ((c + r) % 2 === 0) {
          const dx = ox + 36;
          const dy = oy + 34;
          nodes.push(
            <Line
              key={`ln-${key}`}
              x1={dx}
              y1={dy}
              x2={dx + 34}
              y2={dy + 20}
              stroke="rgba(255,255,255,0.12)"
              strokeWidth={1.5}
            />
          );
          nodes.push(
            <Circle key={`d1-${key}`} cx={dx} cy={dy} r={2.6} fill="rgba(255,255,255,0.26)" />
          );
          nodes.push(
            <Circle
              key={`d2-${key}`}
              cx={dx + 34}
              cy={dy + 20}
              r={2.6}
              fill="rgba(255,255,255,0.26)"
            />
          );
        }
        key += 1;
      }
    }
    return nodes;
  }, [width, height]);

  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <Svg width={width} height={height}>
        {elements}
      </Svg>
    </View>
  );
}
