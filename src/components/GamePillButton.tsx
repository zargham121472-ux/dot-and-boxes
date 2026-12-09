import React, { useRef } from 'react';
import {
  Animated,
  Pressable,
  Text,
  StyleSheet,
  type ViewStyle,
  type StyleProp,
} from 'react-native';
import { colors, fontFamily, radii } from '../theme';

export const gamePillButtonStyles = StyleSheet.create({
  outer: {
    borderRadius: radii.pill,
    backgroundColor: colors.cream,
    borderWidth: 3,
    borderColor: colors.pillBorder,
    shadowColor: '#8A3A08',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.18,
    shadowRadius: 2,
    elevation: 3,
  },
  outerPressed: {
    opacity: 0.92,
    transform: [{ translateY: 1 }],
  },
  outerDisabled: { opacity: 0.5 },
  outerSelected: {
    borderColor: colors.blueDark,
    backgroundColor: '#FFEFC8',
  },
  inner: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  innerCompact: {
    paddingVertical: 11,
    paddingHorizontal: 10,
  },
  label: {
    color: colors.serifAccent,
    fontSize: 17,
    fontFamily: fontFamily.bold,
    letterSpacing: 0.3,
  },
  labelCompact: {
    fontSize: 14,
    fontFamily: fontFamily.bold,
  },
  labelSelected: {
    color: colors.ink,
  },
});

interface GamePillButtonProps {
  label: string;
  onPress: () => void;
  selected?: boolean;
  disabled?: boolean;
  compact?: boolean;
  style?: StyleProp<ViewStyle>;
}

export function GamePillButton({
  label,
  onPress,
  selected,
  disabled,
  compact,
  style,
}: GamePillButtonProps) {
  const scale = useRef(new Animated.Value(1)).current;
  const animateTo = (to: number) => {
    Animated.spring(scale, {
      toValue: to,
      useNativeDriver: true,
      friction: 6,
      tension: 400,
    }).start();
  };

  return (
    <Pressable
      style={({ pressed }) => [
        gamePillButtonStyles.outer,
        selected && gamePillButtonStyles.outerSelected,
        disabled && gamePillButtonStyles.outerDisabled,
        pressed && !disabled && gamePillButtonStyles.outerPressed,
        style,
      ]}
      onPress={onPress}
      onPressIn={() => {
        if (!disabled) animateTo(0.96);
      }}
      onPressOut={() => animateTo(1)}
      disabled={disabled}
    >
      <Animated.View
        style={[
          gamePillButtonStyles.inner,
          compact && gamePillButtonStyles.innerCompact,
          { transform: [{ scale }] },
        ]}
      >
        <Text
          style={[
            gamePillButtonStyles.label,
            compact && gamePillButtonStyles.labelCompact,
            selected && gamePillButtonStyles.labelSelected,
          ]}
        >
          {label}
        </Text>
      </Animated.View>
    </Pressable>
  );
}
