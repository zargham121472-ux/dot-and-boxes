import React from 'react';
import { Image, StyleSheet, type ImageStyle, type StyleProp } from 'react-native';

const logo = require('../../assets/ui/logo.png');

interface GameLogoProps {
  size?: 'hero' | 'header';
  style?: StyleProp<ImageStyle>;
}

export function GameLogo({ size = 'header', style }: GameLogoProps) {
  const dimensions = size === 'hero' ? styles.hero : styles.header;
  return (
    <Image
      source={logo}
      style={[dimensions, style]}
      resizeMode="contain"
      accessibilityLabel="Dot and Box"
    />
  );
}

const styles = StyleSheet.create({
  hero: {
    width: '92%',
    maxWidth: 380,
    height: 180,
    alignSelf: 'center',
  },
  header: {
    width: 210,
    height: 88,
    alignSelf: 'center',
  },
});
