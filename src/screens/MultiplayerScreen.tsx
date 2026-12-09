import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  TextInput,
  ScrollView,
  Dimensions,
  type LayoutChangeEvent,
} from 'react-native';
import { GameBackground } from '../components/GameBackground';
import { BackButton } from '../components/BackButton';
import { OutlinedTitle } from '../components/OutlinedTitle';
import { ActionButton } from '../components/ActionButton';
import { GamePillButton, gamePillButtonStyles } from '../components/GamePillButton';
import { ScoreBar } from '../components/ScoreBar';
import { GameBoard } from '../components/GameBoard';
import { useMultiplayerGame } from '../multiplayer/useMultiplayerGame';
import type { GridSize } from '../types';
import { GRID_SIZES, ONLINE_GRID_LABELS } from '../types';
import { SwapIn } from '../components/motion';
import { colors, fontFamily, fonts, radii } from '../theme';

interface MultiplayerScreenProps {
  onBack?: () => void;
}

const PLAYER_COLORS = [
  colors.player1,
  colors.player2,
  '#059669',
  '#D97706',
  '#7C3AED',
  '#EC4899',
  '#14B8A6',
  '#F97316',
];

export function MultiplayerScreen({ onBack }: MultiplayerScreenProps) {
  const [hostName, setHostName] = useState('');
  const [joinName, setJoinName] = useState('');
  const [joinCode, setJoinCode] = useState('');
  const [gridSize, setGridSize] = useState<GridSize>('large');
  const [maxPlayers, setMaxPlayers] = useState(2);
  const [boardLayout, setBoardLayout] = useState({ width: 0, height: 0 });
  const [activeTab, setActiveTab] = useState<'host' | 'join'>('host');

  const maxForSize = GRID_SIZES[gridSize].maxPlayers;
  useEffect(() => {
    setMaxPlayers((p) => Math.min(p, maxForSize));
  }, [gridSize, maxForSize]);

  const game = useMultiplayerGame();

  const onBoardLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    setBoardLayout({ width, height });
  };

  const inLobby = game.room && game.room.status === 'lobby';
  const inGame =
    game.room &&
    (game.room.status === 'in_progress' || game.room.status === 'finished');

  return (
    <GameBackground variant="multi" style={styles.container}>
      <View style={styles.topRow}>
        {onBack ? <BackButton onPress={onBack} /> : <View style={styles.spacer} />}
        <View style={styles.titleCenter}>
          <OutlinedTitle single="Multiplayers" singleColor={colors.purple} />
        </View>
        <View style={styles.spacer} />
      </View>

      {!game.room && (
        <>
          <View style={styles.tabs}>
            <GamePillButton
              label="Host Game"
              selected={activeTab === 'host'}
              compact
              onPress={() => setActiveTab('host')}
              style={styles.tabFlex}
            />
            <GamePillButton
              label="Join Game"
              selected={activeTab === 'join'}
              compact
              onPress={() => setActiveTab('join')}
              style={styles.tabFlex}
            />
          </View>

          <ScrollView
            contentContainerStyle={styles.form}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {activeTab === 'host' ? (
              <>
                <Text style={styles.fieldLabel}>Host Game</Text>
                <TextInput
                  placeholder="Your Name"
                  placeholderTextColor={colors.inputPlaceholder}
                  style={styles.input}
                  value={hostName}
                  onChangeText={setHostName}
                />

                <Text style={styles.fieldLabel}>Grid size</Text>
                <View style={styles.gridRow}>
                  {(['small', 'medium', 'large'] as GridSize[]).map((s) => (
                    <GamePillButton
                      key={s}
                      label={ONLINE_GRID_LABELS[s]}
                      selected={gridSize === s}
                      compact
                      onPress={() => setGridSize(s)}
                      style={styles.gridFlex}
                    />
                  ))}
                </View>

                <Text style={styles.fieldLabel}>Players</Text>
                <Text style={styles.hint}>Maximum {maxForSize} players</Text>
                <View style={[gamePillButtonStyles.outer, styles.stepper]}>
                  <Pressable
                    style={({ pressed }) => [
                      styles.stepperSide,
                      pressed && gamePillButtonStyles.outerPressed,
                    ]}
                    onPress={() => setMaxPlayers((p) => (p > 2 ? p - 1 : p))}
                  >
                    <Text style={gamePillButtonStyles.label}>−</Text>
                  </Pressable>
                  <View style={styles.stepperCenter}>
                    <Text style={gamePillButtonStyles.label}>{maxPlayers}</Text>
                  </View>
                  <Pressable
                    style={({ pressed }) => [
                      styles.stepperSide,
                      pressed && gamePillButtonStyles.outerPressed,
                    ]}
                    onPress={() => setMaxPlayers((p) => (p < maxForSize ? p + 1 : p))}
                  >
                    <Text style={gamePillButtonStyles.label}>+</Text>
                  </Pressable>
                </View>

                <ActionButton
                  label={game.loading ? 'CREATING...' : 'Create room'}
                  variant="create"
                  onPress={() => game.createRoom(hostName.trim(), maxPlayers, gridSize)}
                  disabled={game.loading}
                  style={styles.submit}
                />
              </>
            ) : (
              <>
                <Text style={styles.fieldLabel}>Join Game</Text>
                <TextInput
                  placeholder="Your Name"
                  placeholderTextColor={colors.inputPlaceholder}
                  style={styles.input}
                  value={joinName}
                  onChangeText={setJoinName}
                />

                <Text style={styles.fieldLabel}>Room Code</Text>
                <TextInput
                  placeholder="Code"
                  placeholderTextColor={colors.inputPlaceholder}
                  autoCapitalize="characters"
                  style={styles.input}
                  value={joinCode}
                  onChangeText={(v) => setJoinCode(v.toUpperCase())}
                />

                <ActionButton
                  label={game.loading ? 'JOINING...' : 'Join Now'}
                  variant="create"
                  onPress={() => game.joinRoom(joinName.trim(), joinCode.trim())}
                  disabled={game.loading}
                  style={styles.submit}
                />
              </>
            )}
          </ScrollView>
        </>
      )}

      {game.error && <Text style={styles.error}>{game.error}</Text>}

      {inLobby && game.room && (
        <ScrollView contentContainerStyle={styles.lobby} showsVerticalScrollIndicator={false}>
          <View style={styles.roomCard}>
            <Text style={styles.roomLabel}>Room Code:</Text>
            <Text style={styles.roomCode}>{game.room.code}</Text>
            <Text style={styles.roomHint}>Share this code with your friends</Text>
          </View>

          {game.room.players.map((p, idx) => (
            <View key={p.id} style={styles.playerCard}>
              <View style={styles.playerLeft}>
                <View
                  style={[
                    styles.playerDot,
                    { backgroundColor: PLAYER_COLORS[idx % PLAYER_COLORS.length] },
                  ]}
                />
                <View>
                  <Text style={styles.playerName}>
                    {idx + 1}. {p.name}
                  </Text>
                  <Text style={styles.playerRole}>
                    {game.room!.players[0]?.id === p.id ? 'The Host' : 'Guest'}
                  </Text>
                </View>
              </View>
              <View
                style={[
                  styles.badge,
                  p.id === game.localPlayerId ? styles.badgeReady : styles.badgeWait,
                ]}
              >
                <Text style={styles.badgeText}>
                  {p.id === game.localPlayerId ? 'Ready' : 'Preparing'}
                </Text>
              </View>
            </View>
          ))}

          {game.room.players.length < game.room.maxPlayers && (
            <View style={styles.waitingCard}>
              <Text style={styles.waitingText}>
                Waiting for players ({game.room.players.length}/{game.room.maxPlayers})
              </Text>
            </View>
          )}

          {game.room.players[0]?.id === game.localPlayerId && (
            <ActionButton
              label="START GAME"
              variant="create"
              onPress={game.startGame}
              disabled={game.room.players.length < 2 || game.loading}
              style={styles.submit}
            />
          )}
        </ScrollView>
      )}

      {inGame && (
        <>
          <ScoreBar
            scores={
              game.room?.players.map((p, idx) => ({
                label: `P${p.index}`,
                value: game.scores[idx] ?? 0,
                color: PLAYER_COLORS[idx % PLAYER_COLORS.length],
              })) ?? []
            }
          />

          <SwapIn
            replayKey={`${game.gameOver ? 'over' : game.currentPlayer}-${game.isMyTurn ? 'me' : 'them'}`}
            style={styles.turnLine}
          >
            <Text style={styles.turnLineText}>
              {game.gameOver
                ? 'Game over'
                : `Turn: P${game.currentPlayer}${game.isMyTurn ? ' • Your move' : ''}`}
            </Text>
          </SwapIn>

          <View style={styles.boardWrap} onLayout={onBoardLayout}>
            <GameBoard
              game={game}
              containerWidth={boardLayout.width}
              containerHeight={boardLayout.height}
            />
          </View>

          {game.gameOver && (
            <ActionButton
              label="Play again"
              variant="create"
              onPress={game.resetGame}
              style={styles.submit}
            />
          )}
        </>
      )}
    </GameBackground>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 18 },
  topRow: { flexDirection: 'row', alignItems: 'flex-start' },
  titleCenter: { flex: 1 },
  spacer: { width: 44 },
  tabs: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
    marginTop: 4,
  },
  tabFlex: { flex: 1 },
  gridFlex: { flex: 1 },
  form: { paddingBottom: 24, gap: 4 },
  fieldLabel: {
    fontFamily: fontFamily.bold,
    fontSize: 18,
    color: colors.ink,
    marginTop: 12,
    marginBottom: 8,
  },
  hint: {
    fontSize: 12,
    color: colors.inkMuted,
    marginBottom: 8,
  },
  input: {
    backgroundColor: colors.cream,
    borderWidth: 3,
    borderColor: colors.pillBorder,
    borderRadius: radii.lg,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 17,
    fontFamily: fontFamily.semibold,
    color: colors.ink,
    marginBottom: 4,
  },
  gridRow: { flexDirection: 'row', gap: 10, marginBottom: 8 },
  stepper: {
    flexDirection: 'row',
    alignItems: 'stretch',
    marginBottom: 16,
    overflow: 'hidden',
  },
  stepperSide: {
    width: 56,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
  },
  stepperCenter: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderLeftWidth: 2,
    borderRightWidth: 2,
    borderColor: 'rgba(59, 185, 255, 0.45)',
    paddingVertical: 12,
  },
  submit: { marginTop: 18 },
  error: {
    color: colors.white,
    textAlign: 'center',
    marginBottom: 8,
    fontWeight: fonts.body,
  },
  lobby: { gap: 12, paddingBottom: 24 },
  roomCard: {
    backgroundColor: colors.cream,
    borderWidth: 2.5,
    borderColor: colors.blue,
    borderRadius: radii.card,
    padding: 18,
    alignItems: 'center',
  },
  roomLabel: {
    fontFamily: fontFamily.bold,
    fontSize: 16,
    color: colors.ink,
    marginBottom: 4,
  },
  roomCode: {
    fontSize: 34,
    fontFamily: fontFamily.bold,
    color: colors.roomCode,
    letterSpacing: 4,
  },
  roomHint: {
    fontSize: 13,
    color: colors.inkMuted,
    marginTop: 6,
    textAlign: 'center',
  },
  playerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.cream,
    borderWidth: 2,
    borderColor: colors.blue,
    borderRadius: radii.md,
    padding: 12,
  },
  playerLeft: { flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 },
  playerDot: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: colors.blue,
  },
  playerName: {
    fontSize: 15,
    fontFamily: fontFamily.bold,
    color: colors.ink,
  },
  playerRole: { fontSize: 12, color: colors.inkMuted },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: radii.sm,
  },
  badgeReady: { backgroundColor: colors.green },
  badgeWait: { backgroundColor: colors.orangeDeep },
  badgeText: { color: colors.white, fontSize: 11, fontFamily: fontFamily.bold },
  waitingCard: {
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: colors.blue,
    borderRadius: radii.md,
    padding: 16,
    alignItems: 'center',
    backgroundColor: 'rgba(255,248,231,0.6)',
  },
  waitingText: {
    fontFamily: fontFamily.semibold,
    fontSize: 14,
    color: colors.ink,
    textAlign: 'center',
  },
  turnLine: {
    marginBottom: 6,
    alignItems: 'center',
  },
  turnLineText: {
    textAlign: 'center',
    color: colors.white,
    fontWeight: fonts.body,
  },
  boardWrap: {
    flex: 1,
    minHeight: Dimensions.get('window').height * 0.42,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
