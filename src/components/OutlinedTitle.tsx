import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, fontFamily } from '../theme';

interface OutlinedTitleProps {
  line1: string;
  line1Color?: string;
  line2?: string;
  line2Color?: string;
  single?: string;
  singleColor?: string;
}

function OutlinedLine({ text, color }: { text: string; color: string }) {
  return (
    <View style={styles.lineWrap}>
      <Text style={styles.stroke} accessibilityElementsHidden>
        {text}
      </Text>
      <Text style={[styles.fill, { color }]}>{text}</Text>
    </View>
  );
}

/** Title with white outline — one line per row (no overlap) */
export function OutlinedTitle({
  line1,
  line1Color = colors.logoBlue,
  line2,
  line2Color = colors.logoYellow,
  single,
  singleColor = colors.white,
}: OutlinedTitleProps) {
  if (single) {
    return (
      <View style={styles.wrap}>
        <OutlinedLine text={single} color={singleColor} />
      </View>
    );
  }

  return (
    <View style={styles.wrap}>
      <OutlinedLine text={line1} color={line1Color} />
      {line2 ? <OutlinedLine text={line2} color={line2Color} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    gap: 0,
  },
  lineWrap: {
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'stretch',
  },
  stroke: {
    position: 'absolute',
    fontSize: 34,
    fontFamily: fontFamily.bold,
    color: colors.white,
    textAlign: 'center',
    width: '100%',
    textShadowColor: 'rgba(0,0,0,0.18)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 2,
  },
  fill: {
    fontSize: 34,
    fontFamily: fontFamily.bold,
    textAlign: 'center',
  },
});
