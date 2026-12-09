import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { BackArrowIcon } from './MenuIcons';
import { colors, fontFamily } from '../theme';

interface BackButtonProps {
  onPress: () => void;
  label?: string;
}

export function BackButton({ onPress, label }: BackButtonProps) {
  return (
    <Pressable
      style={({ pressed }) => [styles.shadow, label ? styles.wide : null, pressed && styles.pressed]}
      onPress={onPress}
      hitSlop={8}
      accessibilityLabel="Go back"
    >
      <View style={[styles.disc, label ? styles.discWide : null]}>
        <View pointerEvents="none" style={styles.gloss} />
        <BackArrowIcon />
        {label ? <Text style={styles.label}>{label}</Text> : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  shadow: {
    width: 54,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.purpleDeep,
    paddingBottom: 5,
  },
  wide: { width: 88 },
  disc: {
    flex: 1,
    borderRadius: 24,
    backgroundColor: colors.purple,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.45)',
    flexDirection: 'row',
    gap: 4,
  },
  discWide: { paddingHorizontal: 10 },
  gloss: {
    position: 'absolute',
    top: 4,
    left: 10,
    right: 10,
    height: 6,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.35)',
  },
  label: {
    color: colors.white,
    fontFamily: fontFamily.bold,
    fontSize: 13,
  },
  pressed: { opacity: 0.92, transform: [{ translateY: 2 }] },
});
