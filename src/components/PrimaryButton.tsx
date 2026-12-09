import React from 'react';
import { Pressable, Text, StyleSheet, type ViewStyle } from 'react-native';
import { colors, fonts, radii } from '../theme';

interface PrimaryButtonProps {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  variant?: 'coral' | 'orange';
  style?: ViewStyle;
}

export function PrimaryButton({
  label,
  onPress,
  disabled,
  variant = 'coral',
  style,
}: PrimaryButtonProps) {
  const bg = variant === 'orange' ? colors.orange : colors.coral;
  const border = variant === 'orange' ? colors.orangeBorder : colors.border;

  return (
    <Pressable
      style={({ pressed }) => [
        styles.btn,
        { backgroundColor: bg, borderColor: border },
        disabled && styles.disabled,
        pressed && !disabled && styles.pressed,
        style,
      ]}
      onPress={onPress}
      disabled={disabled}
    >
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: radii.lg,
    borderWidth: 2.5,
    alignItems: 'center',
    alignSelf: 'stretch',
  },
  pressed: { opacity: 0.9, transform: [{ scale: 0.99 }] },
  disabled: { opacity: 0.55 },
  label: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: fonts.display,
    letterSpacing: 0.8,
  },
});
