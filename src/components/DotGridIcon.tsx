import React from 'react';
import { View, StyleSheet } from 'react-native';

interface DotGridIconProps {
  rows: number;
  cols: number;
  color: string;
  dotSize?: number;
  gap?: number;
}

export function DotGridIcon({
  rows,
  cols,
  color,
  dotSize = 5,
  gap = 4,
}: DotGridIconProps) {
  return (
    <View style={styles.wrap}>
      {Array.from({ length: rows }).map((_, r) => (
        <View key={r} style={[styles.row, { marginBottom: r < rows - 1 ? gap : 0 }]}>
          {Array.from({ length: cols }).map((_, c) => (
            <View
              key={c}
              style={[
                styles.dot,
                {
                  width: dotSize,
                  height: dotSize,
                  borderRadius: dotSize / 2,
                  backgroundColor: color,
                  marginRight: c < cols - 1 ? gap : 0,
                },
              ]}
            />
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', justifyContent: 'center' },
  row: { flexDirection: 'row' },
  dot: {},
});
