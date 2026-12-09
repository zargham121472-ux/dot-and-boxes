import React, { useState } from 'react';
import {
  ImageBackground,
  Pressable,
  StyleSheet,
  View,
  type ImageSourcePropType,
  type LayoutChangeEvent,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

export type HitZone = {
  top: number;
  left: number;
  width: number;
  height: number;
  onPress: () => void;
  label?: string;
};

interface FigmaScreenProps {
  source: ImageSourcePropType;
  hits?: HitZone[];
  children?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  resizeMode?: 'cover' | 'contain' | 'stretch';
}

/** Full-bleed Figma frame with percentage-based invisible tap zones. */
export function FigmaScreen({
  source,
  hits = [],
  children,
  style,
  resizeMode = 'cover',
}: FigmaScreenProps) {
  const [size, setSize] = useState({ w: 0, h: 0 });

  const onLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    setSize({ w: width, h: height });
  };

  return (
    <View style={styles.root} onLayout={onLayout}>
      <ImageBackground source={source} style={styles.bg} resizeMode={resizeMode}>
        <View style={[styles.content, style]} pointerEvents="box-none">
          {children}
          {size.w > 0 &&
            hits.map((h, i) => (
              <Pressable
                key={i}
                accessibilityRole="button"
                accessibilityLabel={h.label}
                onPress={h.onPress}
                style={[
                  styles.hit,
                  {
                    top: h.top * size.h,
                    left: h.left * size.w,
                    width: h.width * size.w,
                    height: h.height * size.h,
                  },
                ]}
              />
            ))}
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#6ECFFF' },
  bg: { flex: 1, width: '100%', height: '100%' },
  content: { flex: 1 },
  hit: {
    position: 'absolute',
    backgroundColor: 'transparent',
  },
});
