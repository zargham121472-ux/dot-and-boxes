import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { fontFamily } from '../theme';

interface CandyLogoProps {
  size?: 'hero' | 'header';
}

/** Glossy candy logo matching Figma: pink Dot, purple &, cyan Box */
export function CandyLogo({ size = 'hero' }: CandyLogoProps) {
  const hero = size === 'hero';
  return (
    <View style={styles.wrap}>
      <View style={styles.titleBlock}>
        <Text style={[styles.wordShadow, hero ? styles.hero : styles.header]}>Dot</Text>
        <Text style={[styles.word, hero ? styles.hero : styles.header, styles.dot]}>Dot</Text>
      </View>
      <View style={styles.titleBlock}>
        <Text style={[styles.ampShadow, hero ? styles.ampHero : styles.ampHeader]}>&</Text>
        <Text style={[styles.amp, hero ? styles.ampHero : styles.ampHeader]}>&</Text>
      </View>
      <View style={styles.titleBlock}>
        <Text style={[styles.wordShadow, hero ? styles.hero : styles.header]}>Box</Text>
        <Text style={[styles.word, hero ? styles.hero : styles.header, styles.box]}>Box</Text>
      </View>
      {hero ? (
        <View style={styles.ribbon}>
          <Text style={styles.ribbonText}>Color Match - Merge & Connect</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center' },
  titleBlock: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  word: {
    fontFamily: fontFamily.bold,
    textAlign: 'center',
  },
  wordShadow: {
    position: 'absolute',
    fontFamily: fontFamily.bold,
    textAlign: 'center',
    color: '#2B4A9B',
    transform: [{ translateX: 3 }, { translateY: 4 }],
  },
  hero: {
    fontSize: 78,
    lineHeight: 82,
  },
  header: {
    fontSize: 26,
    lineHeight: 28,
  },
  dot: {
    color: '#FF5FB2',
    textShadowColor: '#FFFFFF',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 3,
  },
  box: {
    color: '#3EC7FF',
    textShadowColor: '#FFFFFF',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 3,
  },
  amp: {
    fontFamily: fontFamily.bold,
    color: '#9B59F6',
    textShadowColor: '#FFFFFF',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 2,
  },
  ampShadow: {
    position: 'absolute',
    fontFamily: fontFamily.bold,
    color: '#2B4A9B',
    transform: [{ translateX: 2 }, { translateY: 3 }],
  },
  ampHero: { fontSize: 42, marginTop: -16, marginBottom: -10 },
  ampHeader: { fontSize: 16, marginTop: -4, marginBottom: 0 },
  ribbon: {
    marginTop: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderWidth: 0,
  },
  ribbonText: {
    fontFamily: fontFamily.bold,
    fontSize: 13,
    color: '#5A4A6A',
  },
});
