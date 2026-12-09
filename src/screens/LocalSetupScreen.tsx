import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  Image,
  type ImageSourcePropType,
} from 'react-native';
import { GameBackground } from '../components/GameBackground';
import { BackButton } from '../components/BackButton';
import type { GridSize } from '../types';
import { GRID_SIZES } from '../types';
import { colors, fontFamily, radii } from '../theme';

const candyGreen = require('../../assets/ui/candy/pack/candy-green.png');
const candyPink = require('../../assets/ui/candy/pack/candy-pink.png');
const lollipop = require('../../assets/ui/candy/pack/lollipop-pink.png');
const btnGreen = require('../../assets/ui/candy/pack/btn-green.png');
const btnGold = require('../../assets/ui/candy/pack/btn-gold.png');
const btnPurple = require('../../assets/ui/candy/pack/btn-purple.png');

interface LocalSetupScreenProps {
  onSelectSize: (size: GridSize) => void;
  onBack: () => void;
}

const OPTIONS: {
  size: GridSize;
  difficulty: string;
  candy: ImageSourcePropType;
  face: ImageSourcePropType;
}[] = [
  { size: 'small', difficulty: 'Easy', candy: candyGreen, face: btnGreen },
  { size: 'medium', difficulty: 'Medium', candy: lollipop, face: btnGold },
  { size: 'large', difficulty: 'Hard', candy: candyPink, face: btnPurple },
];

function MiniGrid({ rows, cols }: { rows: number; cols: number }) {
  const dots = Math.min(rows, 4);
  const colsN = Math.min(cols, 4);
  return (
    <View style={mini.grid}>
      {Array.from({ length: dots }).map((_, r) => (
        <View key={r} style={mini.row}>
          {Array.from({ length: colsN }).map((__, c) => (
            <View key={c} style={mini.dot} />
          ))}
        </View>
      ))}
    </View>
  );
}

const mini = StyleSheet.create({
  grid: { gap: 2, alignItems: 'center' },
  row: { flexDirection: 'row', gap: 2 },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.95)',
  },
});

export function LocalSetupScreen({ onSelectSize, onBack }: LocalSetupScreenProps) {
  return (
    <GameBackground style={styles.container}>
      <View style={styles.topRow}>
        <BackButton onPress={onBack} label="Back" />
        <Text style={styles.title}>Select Board Size</Text>
        <View style={styles.spacer} />
      </View>

      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {OPTIONS.map(({ size, difficulty, candy, face }) => {
          const { label, dims, rows, cols } = GRID_SIZES[size];
          return (
            <Pressable
              key={size}
              style={({ pressed }) => [styles.cardWrap, pressed && styles.pressed]}
              onPress={() => onSelectSize(size)}
            >
              <Image source={face} style={styles.cardFace} resizeMode="stretch" />
              <View style={styles.card}>
                <Image source={candy} style={styles.candyImg} resizeMode="contain" />
                <View style={styles.mid}>
                  <Text style={styles.cardLabel} numberOfLines={1}>
                    {label}
                  </Text>
                  <Text style={styles.cardDims}>{difficulty}</Text>
                </View>
                <View style={styles.right}>
                  <Text style={styles.dimsBig}>{dims}</Text>
                  <MiniGrid rows={rows} cols={cols} />
                </View>
              </View>
            </Pressable>
          );
        })}
      </ScrollView>
    </GameBackground>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 20 },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },
  title: {
    flex: 1,
    textAlign: 'center',
    fontFamily: fontFamily.bold,
    fontSize: 24,
    color: colors.white,
    textShadowColor: '#7A3FE0',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 0,
  },
  spacer: { width: 72 },
  list: { gap: 16, paddingBottom: 24, paddingTop: 8 },
  cardWrap: {
    borderRadius: radii.pill,
    overflow: 'hidden',
    minHeight: 108,
    justifyContent: 'center',
  },
  cardFace: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  pressed: { opacity: 0.92, transform: [{ translateY: 2 }] },
  card: {
    paddingVertical: 10,
    paddingLeft: 14,
    paddingRight: 28,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    minHeight: 108,
  },
  candyImg: { width: 78, height: 78, flexShrink: 0 },
  mid: {
    flex: 1,
    minWidth: 0,
    justifyContent: 'center',
  },
  cardLabel: {
    fontFamily: fontFamily.bold,
    fontSize: 17,
    color: colors.white,
    textShadowColor: 'rgba(40,20,80,0.4)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 2,
  },
  cardDims: {
    marginTop: 2,
    fontFamily: fontFamily.semibold,
    fontSize: 11,
    color: 'rgba(255,255,255,0.92)',
  },
  right: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
    flexShrink: 0,
    minWidth: 44,
    marginRight: 4,
  },
  dimsBig: {
    fontFamily: fontFamily.bold,
    fontSize: 14,
    color: colors.white,
  },
});
