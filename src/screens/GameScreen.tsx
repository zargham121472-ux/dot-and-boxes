import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Pressable,
  type LayoutChangeEvent,
} from 'react-native';
import { GameBackground } from '../components/GameBackground';
import { ScoreBar } from '../components/ScoreBar';
import { GameBoard } from '../components/GameBoard';
import { PauseModal } from '../components/PauseModal';
import { ResultOverlay } from '../components/ResultOverlay';
import { useGameState } from '../useGameState';
import type { GridSize } from '../types';
import { colors, fontFamily, radii } from '../theme';

interface GameScreenProps {
  gridSize: GridSize;
  onBack?: () => void;
}

export function GameScreen({ gridSize, onBack }: GameScreenProps) {
  const game = useGameState({ gridSize, playerCount: 2 });
  const [boardLayout, setBoardLayout] = useState({ width: 0, height: 0 });
  const [paused, setPaused] = useState(false);

  const onBoardLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    setBoardLayout({ width, height });
  };

  const restart = () => {
    setPaused(false);
    game.resetGame();
  };

  const p1Wins = game.scores[0] > game.scores[1];
  const tie = game.scores[0] === game.scores[1];
  const activeSide = game.currentPlayer === 1 ? 'you' : 'friend';

  return (
    <GameBackground style={styles.container}>
      <View style={styles.topBar}>
        <Pressable style={styles.pauseBtn} onPress={() => setPaused(true)}>
          <Text style={styles.pauseText}>❚❚</Text>
        </Pressable>
      </View>

      <ScoreBar
        youScore={game.scores[0] ?? 0}
        friendScore={game.scores[1] ?? 0}
        activeSide={activeSide}
      />

      <View style={styles.boardWrap} onLayout={onBoardLayout}>
        <View style={styles.boardCard}>
          <GameBoard
            game={game}
            containerWidth={Math.max(0, boardLayout.width - 24)}
            containerHeight={Math.max(0, boardLayout.height - 24)}
            highlightDot={
              game.lastEdge
                ? game.lastEdge.type === 'horizontal'
                  ? { row: game.lastEdge.row, col: game.lastEdge.col + 1 }
                  : { row: game.lastEdge.row + 1, col: game.lastEdge.col }
                : { row: Math.floor(game.rows / 2), col: Math.floor(game.cols / 2) }
            }
          />
        </View>
      </View>

      <View style={styles.controls}>
        <Pressable style={[styles.ctrl, styles.ctrlRestart]} onPress={restart}>
          <Text style={styles.ctrlIcon}>↻</Text>
          <Text style={[styles.ctrlLabel, { color: '#FF5A5A' }]}>Restart</Text>
        </Pressable>
        <Pressable
          style={[styles.ctrl, styles.ctrlUndo, !game.canUndo && styles.ctrlDisabled]}
          onPress={game.undo}
          disabled={!game.canUndo}
        >
          <Text style={styles.ctrlIcon}>↩</Text>
          <Text style={[styles.ctrlLabel, { color: '#9B59F6' }]}>Undo</Text>
        </Pressable>
        <Pressable style={[styles.ctrl, styles.ctrlHome]} onPress={onBack}>
          <Text style={styles.ctrlIcon}>🏠</Text>
          <Text style={[styles.ctrlLabel, { color: '#3DA9FC' }]}>Home</Text>
        </Pressable>
      </View>

      <PauseModal
        visible={paused}
        onResume={() => setPaused(false)}
        onRestart={restart}
        onHome={() => {
          setPaused(false);
          onBack?.();
        }}
      />

      <ResultOverlay
        visible={game.gameOver}
        win={p1Wins}
        tie={tie}
        youScore={game.scores[0] ?? 0}
        friendScore={game.scores[1] ?? 0}
        onPlayAgain={restart}
        onHome={() => onBack?.()}
      />
    </GameBackground>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 14 },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginBottom: 2,
  },
  pauseBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: colors.purple,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.45)',
  },
  pauseText: {
    color: colors.white,
    fontSize: 16,
    fontFamily: fontFamily.bold,
  },
  boardWrap: {
    flex: 1,
    minHeight: Dimensions.get('window').height * 0.38,
    justifyContent: 'center',
    alignItems: 'center',
  },
  boardCard: {
    flex: 1,
    alignSelf: 'stretch',
    marginVertical: 8,
    backgroundColor: 'rgba(255,252,245,0.88)',
    borderRadius: radii.lg,
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.9)',
    padding: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  controls: {
    flexDirection: 'row',
    gap: 10,
    paddingBottom: 6,
    paddingTop: 4,
  },
  ctrl: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: radii.pill,
    borderWidth: 3,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 6,
  },
  ctrlRestart: { borderColor: '#FF5A5A' },
  ctrlUndo: { borderColor: '#9B59F6' },
  ctrlHome: { borderColor: '#3DA9FC' },
  ctrlDisabled: { opacity: 0.45 },
  ctrlIcon: { fontSize: 16 },
  ctrlLabel: {
    fontFamily: fontFamily.bold,
    fontSize: 14,
  },
});
