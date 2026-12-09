import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { colors, fontFamily, radii } from '../theme';

interface ScoreBarProps {
  youScore?: number;
  friendScore?: number;
  activeSide?: 'you' | 'friend';
  /** Legacy multiplayer chips */
  scores?: { label: string; value: number; color: string }[];
}

function CloudBadge({
  emoji,
  label,
  score,
  accent,
  active,
}: {
  emoji: string;
  label: string;
  score: number;
  accent: string;
  active?: boolean;
}) {
  const scale = useRef(new Animated.Value(1)).current;
  const last = useRef(score);

  useEffect(() => {
    if (last.current === score) return;
    last.current = score;
    scale.setValue(0.82);
    Animated.spring(scale, {
      toValue: 1,
      friction: 4,
      tension: 180,
      useNativeDriver: true,
    }).start();
  }, [scale, score]);

  return (
    <Animated.View
      style={[
        styles.cloud,
        { borderColor: accent, transform: [{ scale }], opacity: active === false ? 0.75 : 1 },
      ]}
    >
      <View style={[styles.face, { backgroundColor: accent }]}>
        <Text style={styles.emoji}>{emoji}</Text>
      </View>
      <Text style={[styles.label, { color: accent }]}>{label}</Text>
      <Text style={styles.score}>Score: {score}</Text>
    </Animated.View>
  );
}

function LegacyChip({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <View style={[styles.legacyCard, { borderColor: color }]}>
      <View style={[styles.legacyAvatar, { backgroundColor: color }]}>
        <Text style={styles.legacyAvatarText}>{label.replace('P', '')}</Text>
      </View>
      <Text style={styles.legacyText}>
        {label}: {value}
      </Text>
    </View>
  );
}

export function ScoreBar({ youScore, friendScore, activeSide, scores }: ScoreBarProps) {
  if (scores && scores.length > 0 && youScore == null) {
    return (
      <View style={styles.legacyRow}>
        {scores.map((s) => (
          <LegacyChip key={s.label} label={s.label} value={s.value} color={s.color} />
        ))}
      </View>
    );
  }

  return (
    <View style={styles.row}>
      <CloudBadge
        emoji="😊"
        label="YOU"
        score={youScore ?? 0}
        accent="#FF5A5A"
        active={activeSide !== 'friend'}
      />
      <Text style={styles.sun}>☀️</Text>
      <CloudBadge
        emoji="😎"
        label="Friend"
        score={friendScore ?? 0}
        accent="#3DA9FC"
        active={activeSide !== 'you'}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 8,
    paddingHorizontal: 2,
  },
  sun: { fontSize: 28, marginHorizontal: 4 },
  cloud: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: 28,
    borderWidth: 3,
    paddingTop: 18,
    paddingBottom: 10,
    paddingHorizontal: 10,
    maxWidth: '42%',
  },
  face: {
    position: 'absolute',
    top: -18,
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  emoji: { fontSize: 22 },
  label: {
    fontFamily: fontFamily.bold,
    fontSize: 16,
    marginTop: 4,
  },
  score: {
    fontFamily: fontFamily.semibold,
    fontSize: 13,
    color: '#3A5A8C',
    marginTop: 2,
  },
  legacyRow: {
    flexDirection: 'row',
    gap: 12,
    marginVertical: 10,
    paddingHorizontal: 4,
  },
  legacyCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderRadius: radii.pill,
    borderWidth: 3,
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  legacyAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.white,
  },
  legacyAvatarText: {
    color: colors.white,
    fontFamily: fontFamily.bold,
    fontSize: 12,
  },
  legacyText: {
    fontSize: 17,
    fontFamily: fontFamily.bold,
    color: colors.ink,
  },
});
