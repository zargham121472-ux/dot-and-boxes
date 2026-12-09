import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  Pressable,
  StyleSheet,
  Switch,
} from 'react-native';
import { colors, fontFamily, radii } from '../theme';

interface SettingsModalProps {
  visible: boolean;
  onClose: () => void;
}

const ROWS: { key: string; label: string; icon: string; color: string }[] = [
  { key: 'music', label: 'Music', icon: '🎵', color: '#FF5FA8' },
  { key: 'sfx', label: 'Sound', icon: '🔊', color: '#5B9DFF' },
  { key: 'vib', label: 'Vibration', icon: '📳', color: '#9B59F6' },
];

export function SettingsModal({ visible, onClose }: SettingsModalProps) {
  const [toggles, setToggles] = useState({ music: true, sfx: true, vib: false });

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.overlay} onPress={onClose}>
        <Pressable style={styles.panel} onPress={(e) => e.stopPropagation()}>
          <Text style={styles.title}>Settings</Text>
          <Text style={styles.sub}>Candy World</Text>
          <Pressable style={styles.closeBtn} onPress={onClose}>
            <Text style={styles.closeText}>×</Text>
          </Pressable>

          {ROWS.map((row) => (
            <View key={row.key} style={styles.row}>
              <View style={[styles.iconBubble, { backgroundColor: row.color }]}>
                <Text style={styles.icon}>{row.icon}</Text>
              </View>
              <Text style={styles.label}>{row.label}</Text>
              <Switch
                value={toggles[row.key as keyof typeof toggles]}
                onValueChange={(v) => setToggles((t) => ({ ...t, [row.key]: v }))}
                trackColor={{ false: colors.toggleOff, true: '#4CD964' }}
                thumbColor={colors.white}
              />
            </View>
          ))}

          <View style={styles.row}>
            <View style={[styles.iconBubble, { backgroundColor: '#FFB84D' }]}>
              <Text style={styles.icon}>🌐</Text>
            </View>
            <Text style={styles.label}>Language</Text>
            <View style={styles.langPill}>
              <Text style={styles.langText}>English ▾</Text>
            </View>
          </View>

          <Pressable style={styles.rateBtn}>
            <Text style={styles.rateText}>Rate Us</Text>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(60, 30, 100, 0.45)',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  panel: {
    backgroundColor: '#FFF6FB',
    borderRadius: radii.lg,
    borderWidth: 4,
    borderColor: colors.purple,
    padding: 20,
    gap: 12,
  },
  title: {
    textAlign: 'center',
    fontFamily: fontFamily.bold,
    fontSize: 30,
    color: '#5B8DEF',
  },
  sub: {
    textAlign: 'center',
    fontFamily: fontFamily.semibold,
    fontSize: 14,
    color: colors.purpleDeep,
    marginTop: -6,
    marginBottom: 4,
  },
  closeBtn: {
    position: 'absolute',
    right: 12,
    top: 12,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.pink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeText: {
    color: colors.white,
    fontSize: 22,
    fontFamily: fontFamily.bold,
    marginTop: -2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: radii.md,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderWidth: 2,
    borderColor: '#E8D8FF',
    gap: 10,
  },
  iconBubble: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: { fontSize: 18 },
  label: {
    flex: 1,
    fontFamily: fontFamily.bold,
    fontSize: 17,
    color: colors.ink,
  },
  langPill: {
    backgroundColor: colors.purple,
    borderRadius: radii.pill,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  langText: {
    color: colors.white,
    fontFamily: fontFamily.bold,
    fontSize: 13,
  },
  rateBtn: {
    marginTop: 4,
    backgroundColor: colors.red,
    borderRadius: radii.pill,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.35)',
  },
  rateText: {
    color: colors.white,
    fontFamily: fontFamily.bold,
    fontSize: 18,
  },
});
