import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Text,
  Pressable,
  Image,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CandyLogo } from '../components/CandyLogo';
import { CandyAssetButton, CandyIcon } from '../components/CandyAssetButton';
import { SettingsModal } from '../components/SettingsModal';
import { CandyBackground } from '../components/CandyBackground';
import { StaggerIn } from '../components/motion';
import { GearIcon, GlobeIcon, KidsIcon } from '../components/MenuIcons';
import { colors, fontFamily, radii } from '../theme';

const castle = require('../../assets/ui/candy/pack/castle.png');
const lollipop = require('../../assets/ui/candy/pack/lollipop-pink.png');
const btnBlue = require('../../assets/ui/candy/pack/btn-blue.png');
const btnGold = require('../../assets/ui/candy/pack/btn-gold.png');
const gift = require('../../assets/ui/candy/pack/gift.png');
const star = require('../../assets/ui/candy/pack/star.png');
const heart = require('../../assets/ui/candy/pack/heart.png');
const candyPink = require('../../assets/ui/candy/pack/candy-pink.png');
const candyBlue = require('../../assets/ui/candy/pack/candy-blue.png');
const candyPurple = require('../../assets/ui/candy/pack/candy-purple.png');
const rainbow = require('../../assets/ui/candy/pack/rainbow.png');

type GameMode = 'local' | 'online';

interface MainScreenProps {
  onSelectMode: (mode: GameMode) => void;
}

/** Figma candy menu using high-res assets from Downloads/dot and box assets. */
export function MainScreen({ onSelectMode }: MainScreenProps) {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();

  return (
    <View style={styles.root}>
      <CandyBackground />

      {/* Figma pack scenery */}
      <Image
        source={rainbow}
        style={{
          position: 'absolute',
          width: width * 0.42,
          height: height * 0.16,
          left: width * 0.02,
          top: height * 0.05,
          zIndex: 1,
          opacity: 0.95,
        }}
        resizeMode="contain"
      />
      <Image
        source={castle}
        style={{
          position: 'absolute',
          width: width * 0.62,
          height: height * 0.34,
          right: -width * 0.08,
          bottom: height * 0.2,
          zIndex: 1,
        }}
        resizeMode="contain"
      />
      <Image
        source={lollipop}
        style={{
          position: 'absolute',
          width: width * 0.34,
          height: height * 0.38,
          left: -width * 0.06,
          bottom: height * 0.24,
          zIndex: 1,
        }}
        resizeMode="contain"
      />
      <Image
        source={star}
        style={[styles.floatIcon, { top: height * 0.1, left: width * 0.42, width: 34, height: 34 }]}
      />
      <Image
        source={heart}
        style={[styles.floatIcon, { top: height * 0.14, right: width * 0.12, width: 30, height: 30 }]}
      />
      <Image
        source={star}
        style={[styles.floatIcon, { top: height * 0.07, right: width * 0.3, width: 26, height: 26 }]}
      />
      <Image
        source={candyPink}
        style={[styles.floatIcon, { bottom: height * 0.13, left: width * 0.06, width: 42, height: 42 }]}
      />
      <Image
        source={candyBlue}
        style={[styles.floatIcon, { bottom: height * 0.11, right: width * 0.08, width: 40, height: 40 }]}
      />
      <Image
        source={candyPurple}
        style={[styles.floatIcon, { bottom: height * 0.18, right: width * 0.28, width: 34, height: 34 }]}
      />

      <View
        style={[
          styles.content,
          {
            paddingTop: insets.top + 6,
            paddingBottom: Math.max(insets.bottom, 12),
          },
        ]}
      >
        <View style={styles.logoArea}>
          <CandyLogo size="hero" />
        </View>

        <View style={styles.buttons}>
          <StaggerIn index={0}>
            <CandyAssetButton
              label="Play With Friend"
              source={btnBlue}
              icon={<KidsIcon size={40} />}
              onPress={() => onSelectMode('local')}
              height={72}
            />
          </StaggerIn>
          <StaggerIn index={1}>
            <CandyAssetButton
              label="Play Online"
              source={btnGold}
              icon={<GlobeIcon size={34} />}
              onPress={() => onSelectMode('online')}
              height={72}
            />
          </StaggerIn>
          <StaggerIn index={2}>
            <CandyAssetButton
              label="Settings"
              source={btnBlue}
              icon={<GearIcon size={32} />}
              onPress={() => setSettingsOpen(true)}
              height={72}
            />
          </StaggerIn>
        </View>

        <View style={styles.footer}>
          <Pressable style={[styles.chip, styles.chipReward]}>
            <CandyIcon source={gift} size={30} />
            <Text style={styles.chipText}>Daily Reward</Text>
          </Pressable>
          <Pressable style={[styles.chip, styles.chipSound]} onPress={() => setSoundOn((v) => !v)}>
            <Text style={styles.chipEmoji}>{soundOn ? '🔊' : '🔇'}</Text>
            <Text style={styles.chipText}>{soundOn ? 'Sound On' : 'Sound Off'}</Text>
          </Pressable>
        </View>
      </View>

      <SettingsModal visible={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.skyMid },
  content: { flex: 1, paddingHorizontal: 22, zIndex: 5 },
  logoArea: {
    flex: 1,
    justifyContent: 'center',
    paddingTop: 8,
  },
  buttons: { gap: 14, paddingBottom: 14 },
  footer: {
    flexDirection: 'row',
    gap: 12,
    paddingBottom: 4,
  },
  chip: {
    flex: 1,
    flexDirection: 'row',
    gap: 8,
    borderRadius: radii.pill,
    borderWidth: 3,
    borderColor: '#FFFFFF',
    paddingVertical: 10,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  chipReward: {
    backgroundColor: '#FF5FA8',
  },
  chipSound: {
    backgroundColor: '#4A9BFF',
  },
  chipEmoji: { fontSize: 18 },
  chipText: {
    fontFamily: fontFamily.bold,
    fontSize: 13,
    color: colors.white,
  },
  floatIcon: {
    position: 'absolute',
    zIndex: 2,
  },
});
