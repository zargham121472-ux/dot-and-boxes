import React from 'react';
import { StyleSheet, View, type ViewProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../theme';
import { CandyBackground } from './CandyBackground';

interface GameBackgroundProps extends ViewProps {
  children: React.ReactNode;
  festive?: boolean;
  variant?: string;
}

export function GameBackground({
  children,
  style,
  festive: _festive,
  variant = 'world',
  ...rest
}: GameBackgroundProps) {
  const insets = useSafeAreaInsets();
  const bgVariant =
    variant === 'purple' || variant === 'sky' || variant === 'world'
      ? variant
      : 'world';

  return (
    <View style={styles.root}>
      <CandyBackground variant={bgVariant} />
      <View
        style={[
          styles.content,
          {
            paddingTop: insets.top + 6,
            paddingBottom: Math.max(insets.bottom, 14),
          },
          style,
        ]}
        {...rest}
      >
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.skyMid },
  content: { flex: 1 },
});
