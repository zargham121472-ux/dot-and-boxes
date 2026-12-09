import React from 'react';
import { Modal, ImageBackground, Pressable, StyleSheet, View, Text } from 'react-native';
import { fontFamily } from '../theme';

const winArt = require('../../assets/ui/candy/screens/figma-win.png');
const loseArt = require('../../assets/ui/candy/screens/figma-lose.png');

interface ResultOverlayProps {
  visible: boolean;
  win: boolean;
  tie: boolean;
  youScore: number;
  friendScore: number;
  onPlayAgain: () => void;
  onHome: () => void;
}

export function ResultOverlay({
  visible,
  win,
  tie,
  youScore,
  friendScore,
  onPlayAgain,
  onHome,
}: ResultOverlayProps) {
  const art = win || tie ? winArt : loseArt;

  return (
    <Modal visible={visible} transparent animationType="fade">
      <ImageBackground source={art} style={styles.bg} resizeMode="cover">
        <View style={styles.scores}>
          <Text style={styles.scoreText}>
            You {youScore}  •  Friend {friendScore}
          </Text>
        </View>
        <Pressable
          style={styles.playHit}
          accessibilityLabel={win || tie ? 'Play Again' : 'Try Again'}
          onPress={onPlayAgain}
        />
        <Pressable style={styles.homeHit} accessibilityLabel="Home" onPress={onHome} />
      </ImageBackground>
    </Modal>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, justifyContent: 'flex-end' },
  scores: {
    position: 'absolute',
    top: '42%',
    alignSelf: 'center',
    backgroundColor: 'rgba(255,255,255,0.75)',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 14,
  },
  scoreText: {
    fontFamily: fontFamily.bold,
    fontSize: 16,
    color: '#4A2F8C',
  },
  playHit: {
    position: 'absolute',
    bottom: '18%',
    left: '10%',
    width: '55%',
    height: '9%',
  },
  homeHit: {
    position: 'absolute',
    bottom: '18%',
    right: '10%',
    width: '22%',
    height: '9%',
  },
});
