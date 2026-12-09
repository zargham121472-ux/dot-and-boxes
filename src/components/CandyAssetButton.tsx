import React, { useRef } from 'react';
import {
  Animated,
  Image,
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  View,
  type ImageSourcePropType,
  type ViewStyle,
} from 'react-native';
import { fontFamily } from '../theme';

interface CandyAssetButtonProps {
  label: string;
  source: ImageSourcePropType;
  icon?: React.ReactNode;
  onPress: () => void;
  style?: ViewStyle;
  height?: number;
}

/** Pill button using glossy candy PNG assets from the Figma pack. */
export function CandyAssetButton({
  label,
  source,
  icon,
  onPress,
  style,
  height = 68,
}: CandyAssetButtonProps) {
  const sink = useRef(new Animated.Value(0)).current;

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
    outputRange: [0, 4],
  });

  return (
    <Pressable
      style={[styles.wrap, style]}
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      onPressIn={() => animateTo(1)}
      onPressOut={() => animateTo(0)}
    >
      <Animated.View style={{ transform: [{ translateY }] }}>
        <ImageBackground
          source={source}
          style={[styles.face, { height }]}
          imageStyle={styles.faceImg}
          resizeMode="stretch"
        >
          <View style={styles.row}>
            {icon ? <View style={styles.icon}>{icon}</View> : null}
            <Text style={styles.label}>{label}</Text>
          </View>
        </ImageBackground>
      </Animated.View>
    </Pressable>
  );
}

export function CandyIcon({
  source,
  size = 44,
  style,
}: {
  source: ImageSourcePropType;
  size?: number;
  style?: ViewStyle;
}) {
  return (
    <Image
      source={source}
      style={[{ width: size, height: size }, style]}
      resizeMode="contain"
    />
  );
}

const styles = StyleSheet.create({
  wrap: { alignSelf: 'stretch' },
  face: {
    borderRadius: 34,
    overflow: 'hidden',
    justifyContent: 'center',
    paddingHorizontal: 18,
    minHeight: 66,
  },
  faceImg: {
    borderRadius: 34,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  icon: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    color: '#FFFFFF',
    fontSize: 22,
    fontFamily: fontFamily.bold,
    letterSpacing: 0.3,
    textShadowColor: 'rgba(40,20,80,0.45)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 2,
  },
});
