import React from 'react';
import { ImageBackground, View, StyleSheet, type ViewProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const parchment = require('../../assets/parchment.png');

interface ParchmentScreenProps extends ViewProps {
  children: React.ReactNode;
  edges?: ('top' | 'bottom' | 'left' | 'right')[];
}

export function ParchmentScreen({
  children,
  style,
  edges = ['top', 'bottom'],
  ...rest
}: ParchmentScreenProps) {
  const insets = useSafeAreaInsets();
  const padding = {
    paddingTop: edges.includes('top') ? insets.top : 0,
    paddingBottom: edges.includes('bottom') ? Math.max(insets.bottom, 16) : 0,
    paddingLeft: edges.includes('left') ? insets.left : 0,
    paddingRight: edges.includes('right') ? insets.right : 0,
  };

  return (
    <ImageBackground source={parchment} style={styles.bg} resizeMode="cover">
      <View style={[styles.inner, padding, style]} {...rest}>
        {children}
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1 },
  inner: { flex: 1 },
});
