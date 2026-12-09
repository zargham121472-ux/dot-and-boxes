import React, { useState } from 'react';
import { Modal, View, Text, Pressable, StyleSheet, ImageBackground } from 'react-native';
import { colors, fontFamily, radii } from '../theme';

const pauseBg = require('../../assets/ui/candy/screens/figma-pause.png');

interface PauseModalProps {
  visible: boolean;
  onResume: () => void;
  onRestart: () => void;
  onHome: () => void;
}

export function PauseModal({ visible, onResume, onRestart, onHome }: PauseModalProps) {
  const [music, setMusic] = useState(0.8);
  const [sfx, setSfx] = useState(0.7);

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onResume}>
      <ImageBackground source={pauseBg} style={styles.overlay} resizeMode="cover" blurRadius={2}>
        <View style={styles.dim}>
          <View style={styles.panel}>
            <View style={styles.header}>
              <Text style={styles.star}>⭐</Text>
              <Text style={styles.title}>Paused</Text>
              <Text style={styles.pauseIcon}>❚❚</Text>
            </View>

            <Pressable style={[styles.btn, styles.resume]} onPress={onResume}>
              <Text style={styles.btnIcon}>▶</Text>
              <Text style={styles.btnText}>Resume</Text>
            </Pressable>
            <Pressable style={[styles.btn, styles.restart]} onPress={onRestart}>
              <Text style={styles.btnIcon}>↻</Text>
              <Text style={styles.btnText}>Restart</Text>
            </Pressable>
            <Pressable style={[styles.btn, styles.home]} onPress={onHome}>
              <Text style={styles.btnIcon}>🏠</Text>
              <Text style={styles.btnText}>Home</Text>
            </Pressable>

            <View style={styles.sliderRow}>
              <Text style={styles.sliderLabel}>🎵 Music</Text>
              <Pressable style={styles.track} onPress={() => setMusic((m) => (m > 0.5 ? 0.2 : 0.9))}>
                <View style={[styles.fill, { width: `${music * 100}%`, backgroundColor: '#9B59F6' }]} />
                <View style={[styles.knob, { left: `${music * 88}%`, backgroundColor: '#9B59F6' }]} />
              </Pressable>
              <Text style={styles.speaker}>🔊</Text>
            </View>
            <View style={styles.sliderRow}>
              <Text style={styles.sliderLabel}>📢 SFX</Text>
              <Pressable style={styles.track} onPress={() => setSfx((s) => (s > 0.5 ? 0.2 : 0.9))}>
                <View style={[styles.fill, { width: `${sfx * 100}%`, backgroundColor: '#FF9F1A' }]} />
                <View style={[styles.knob, { left: `${sfx * 88}%`, backgroundColor: '#FF9F1A' }]} />
              </Pressable>
              <Text style={styles.speaker}>🔊</Text>
            </View>
          </View>
        </View>
      </ImageBackground>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1 },
  dim: {
    flex: 1,
    backgroundColor: 'rgba(40, 20, 80, 0.45)',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  panel: {
    backgroundColor: '#FFF4D6',
    borderRadius: 32,
    borderWidth: 5,
    borderColor: '#5B3A9E',
    padding: 20,
    gap: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    marginBottom: 4,
  },
  star: { fontSize: 22 },
  title: {
    fontFamily: fontFamily.bold,
    fontSize: 28,
    color: '#4A2F8C',
  },
  pauseIcon: {
    fontSize: 18,
    color: '#5B8DEF',
    fontFamily: fontFamily.bold,
  },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    borderRadius: radii.pill,
    paddingVertical: 14,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  resume: { backgroundColor: '#4CD964' },
  restart: { backgroundColor: '#FF9F1A' },
  home: { backgroundColor: '#9B59F6' },
  btnIcon: { color: colors.white, fontSize: 18, fontFamily: fontFamily.bold },
  btnText: {
    color: colors.white,
    fontFamily: fontFamily.bold,
    fontSize: 20,
  },
  sliderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
  sliderLabel: {
    width: 72,
    fontFamily: fontFamily.semibold,
    fontSize: 13,
    color: '#4A2F8C',
  },
  track: {
    flex: 1,
    height: 12,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.7)',
    justifyContent: 'center',
  },
  fill: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    borderRadius: 8,
  },
  knob: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    top: -4,
  },
  speaker: { fontSize: 16 },
});
