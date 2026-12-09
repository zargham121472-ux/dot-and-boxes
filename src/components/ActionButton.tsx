import React, { useRef } from 'react';
import { Animated, Pressable, Text, View, StyleSheet, type ViewStyle } from 'react-native';
import { colors, fontFamily } from '../theme';

type ActionVariant = 'blue' | 'sky' | 'yellow' | 'create' | 'green' | 'pink' | 'purple';

interface ActionButtonProps {
  label: string;
  onPress: () => void;
  variant?: ActionVariant;
  icon?: React.ReactNode;
  disabled?: boolean;
  style?: ViewStyle;
}

const FACES: Record<ActionVariant, { face: string; lip: string }> = {
  sky: { face: '#5EC8FF', lip: '#2B9FE0' },
  blue: { face: '#5B8DFF', lip: '#3A5FD6' },
  yellow: { face: '#FFB84D', lip: '#E67E00' },
  create: { face: '#4CD964', lip: '#2FB84A' },
  green: { face: '#4CD964', lip: '#2FB84A' },
  pink: { face: '#FF5FA8', lip: '#E83E8C' },
  purple: { face: '#9B59F6', lip: '#7A3FE0' },
};

export function ActionButton({
  label,
  onPress,
  variant = 'create',
  icon,
  disabled,
  style,
}: ActionButtonProps) {
  const sink = useRef(new Animated.Value(0)).current;
  const palette = FACES[variant];

  const animateTo = (to: number) => {
    Animated.spring(sink, {
      toValue: to,
      useNativeDriver: true,
      friction: 7,
      tension: 320,
    }).start();
  };

  const translateY = sink.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 5],
  });

  return (
    <Pressable
      style={[styles.fullWidth, disabled && styles.disabled, style]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      onPressIn={() => {
        if (!disabled) animateTo(1);
      }}
      onPressOut={() => animateTo(0)}
      disabled={disabled}
    >
      <View style={[styles.lip, { backgroundColor: palette.lip }]}>
        <Animated.View style={{ transform: [{ translateY }] }}>
          <View style={[styles.face, icon ? styles.row : null, { backgroundColor: palette.face }]}>
            <View pointerEvents="none" style={styles.shine} />
            {icon ? <View style={styles.iconWrap}>{icon}</View> : null}
            <Text style={styles.label}>{label}</Text>
          </View>
        </Animated.View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  fullWidth: { alignSelf: 'stretch' },
  disabled: { opacity: 0.5 },
  lip: {
    borderRadius: 36,
    paddingBottom: 8,
    shadowColor: '#7A3FE0',
    shadowOffset: { width: 0, height: 7 },
    shadowOpacity: 0.28,
    shadowRadius: 6,
    elevation: 8,
  },
  face: {
    borderRadius: 34,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 18,
    minHeight: 66,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.35)',
  },
  shine: {
    position: 'absolute',
    top: 5,
    left: 22,
    right: 22,
    height: 8,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.35)',
  },
  row: { flexDirection: 'row', gap: 12 },
  iconWrap: { width: 48, height: 44, alignItems: 'center', justifyContent: 'center' },
  label: {
    color: colors.white,
    fontSize: 22,
    fontFamily: fontFamily.bold,
    letterSpacing: 0.3,
    textShadowColor: 'rgba(60,20,100,0.35)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
});
