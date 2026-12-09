import React from 'react';
import { Pressable, View, Text, StyleSheet } from 'react-native';
import { colors, fonts, radii, shadows } from '../theme';

interface MenuCardProps {
  title: string;
  description: string;
  borderColor: string;
  icon: React.ReactNode;
  onPress: () => void;
}

export function MenuCard({
  title,
  description,
  borderColor,
  icon,
  onPress,
}: MenuCardProps) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        { borderColor },
        shadows.card,
        pressed && styles.pressed,
      ]}
      onPress={onPress}
    >
      <View style={[styles.iconCircle, { backgroundColor: borderColor }]}>{icon}</View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.desc}>{description}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.cream,
    borderRadius: radii.card,
    borderWidth: 3,
    paddingVertical: 22,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  pressed: { opacity: 0.92 },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: fonts.display,
    color: colors.ink,
    marginBottom: 6,
  },
  desc: {
    fontSize: 14,
    fontWeight: fonts.body,
    color: colors.inkMuted,
    textAlign: 'center',
    lineHeight: 20,
  },
});
