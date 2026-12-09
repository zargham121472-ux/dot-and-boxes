import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Dimensions,
  Animated,
  Easing,
} from 'react-native';
import type { Edge, Player } from '../types';
import { colors } from '../theme';
import { LockGlyph } from './MenuIcons';

const DOT_SIZE = 14;
const LINE_STROKE_WIDTH = 10;
const TOUCH_PAD = 28;
const MARGIN = 8;
const MIN_CELL = 10;

interface BoardGame {
  rows: number;
  cols: number;
  horizontalLines: (number | null)[];
  verticalLines: (number | null)[];
  boxOwners: (number | null)[];
  playEdge: (edge: Edge) => void;
  lockedBoxes?: number[];
  surpriseBoxes?: number[];
}

interface GameBoardProps {
  game: BoardGame;
  containerWidth?: number;
  containerHeight?: number;
  highlightDot?: { row: number; col: number } | null;
}

function getSpacing(
  rows: number,
  cols: number,
  containerWidth?: number,
  containerHeight?: number
): number {
  const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
  const hasValidContainer =
    containerWidth != null &&
    containerHeight != null &&
    containerWidth > 0 &&
    containerHeight > 0;
  const availWidth = SCREEN_WIDTH - 2 * MARGIN;
  const availHeight = SCREEN_HEIGHT - 100;
  const width = hasValidContainer ? containerWidth : availWidth;
  const height = hasValidContainer ? containerHeight : Math.max(availWidth, availHeight);
  const cellFromWidth = (width - (cols + 1) * DOT_SIZE) / cols;
  const cellFromHeight = (height - (rows + 1) * DOT_SIZE) / rows;
  const cell = Math.min(cellFromWidth, cellFromHeight);
  return Math.max(MIN_CELL, cell);
}

const PLAYER_COLORS: Record<Player, string> = {
  1: colors.player1,
  2: colors.player2,
  3: '#059669',
  4: '#D97706',
  5: '#7C3AED',
  6: '#EC4899',
  7: '#14B8A6',
  8: '#F97316',
};

function dotCenter(
  r: number,
  c: number,
  spacing: number,
  dotRadius: number
): { x: number; y: number } {
  const x = c * (DOT_SIZE + spacing) + dotRadius;
  const y = r * (DOT_SIZE + spacing) + dotRadius;
  return { x, y };
}

function playerColor(owner: number): string {
  if (owner >= 1 && owner <= 8) return PLAYER_COLORS[owner as Player];
  return colors.player1;
}

function fillColor(owner: number): string {
  const hex = playerColor(owner);
  return hex.length === 7 ? `${hex}99` : hex;
}

/** Line draws out from the middle when a player claims an edge. */
function DrawnEdge({
  x1,
  y1,
  x2,
  y2,
  color,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
}) {
  const grow = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    grow.setValue(0);
    const animation = Animated.timing(grow, {
      toValue: 1,
      duration: 170,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    });
    animation.start();
    return () => animation.stop();
  }, [grow]);

  const horizontal = Math.abs(x2 - x1) >= Math.abs(y2 - y1);
  const left = Math.min(x1, x2);
  const top = Math.min(y1, y2);
  const length = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1), 1);

  return (
    <Animated.View
      pointerEvents="none"
      style={{
        position: 'absolute',
        left: horizontal ? left : left - LINE_STROKE_WIDTH / 2,
        top: horizontal ? top - LINE_STROKE_WIDTH / 2 : top,
        width: horizontal ? length : LINE_STROKE_WIDTH,
        height: horizontal ? LINE_STROKE_WIDTH : length,
        transform: [
          { scaleX: horizontal ? grow : 1 },
          { scaleY: horizontal ? 1 : grow },
        ],
      }}
    >
      <View
        style={{
          position: 'absolute',
          left: horizontal ? 0 : 1.5,
          top: horizontal ? 2.5 : 0,
          right: horizontal ? 0 : -1.5,
          bottom: horizontal ? -2.5 : 0,
          borderRadius: LINE_STROKE_WIDTH / 2,
          backgroundColor: 'rgba(90,40,0,0.22)',
        }}
      />
      <View
        style={{
          flex: 1,
          borderRadius: LINE_STROKE_WIDTH / 2,
          backgroundColor: color,
          overflow: 'hidden',
        }}
      >
        <View
          style={
            horizontal
              ? {
                  position: 'absolute',
                  left: 1,
                  right: 1,
                  top: 1,
                  height: LINE_STROKE_WIDTH * 0.4,
                  borderRadius: 4,
                  backgroundColor: 'rgba(255,255,255,0.85)',
                }
              : {
                  position: 'absolute',
                  top: 1,
                  bottom: 1,
                  left: 1,
                  width: LINE_STROKE_WIDTH * 0.4,
                  borderRadius: 4,
                  backgroundColor: 'rgba(255,255,255,0.85)',
                }
          }
        />
      </View>
    </Animated.View>
  );
}

/** Captured square flips from a blank tile to the player's color. */
function ClaimedBox({
  owner,
  boxSize,
  surprise,
}: {
  owner: number;
  boxSize: number;
  surprise: boolean;
}) {
  const flip = useRef(new Animated.Value(0)).current;
  const pop = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    flip.setValue(0);
    pop.setValue(0.9);
    const animation = Animated.parallel([
      Animated.timing(flip, {
        toValue: 1,
        duration: 460,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.spring(pop, {
        toValue: 1,
        friction: 6,
        tension: 140,
        useNativeDriver: true,
      }),
    ]);
    animation.start();
    return () => animation.stop();
  }, [flip, owner, pop]);

  const backRotate = flip.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });
  const frontRotate = flip.interpolate({
    inputRange: [0, 1],
    outputRange: ['180deg', '360deg'],
  });

  const face = {
    position: 'absolute' as const,
    left: 2,
    top: 2,
    width: boxSize,
    height: boxSize,
    borderRadius: 6,
    backfaceVisibility: 'hidden' as const,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  };

  const isP1 = owner === 1;
  const candyFill = isP1 ? '#FF6B6B' : '#4FC3F7';
  const candyBorder = isP1 ? '#E84545' : '#2196C4';
  const faceSize = Math.max(boxSize * 0.55, 14);

  return (
    <Animated.View
      pointerEvents="none"
      style={{
        width: boxSize + 4,
        height: boxSize + 4,
        transform: [{ scale: pop }],
      }}
    >
      <Animated.View
        style={[
          face,
          {
            backgroundColor: 'rgba(255,248,231,0.92)',
            borderWidth: 1,
            borderColor: 'rgba(0,0,0,0.08)',
            transform: [{ perspective: 700 }, { rotateY: backRotate }],
          },
        ]}
      />
      <Animated.View
        style={[
          face,
          {
            backgroundColor: candyFill,
            borderWidth: 2,
            borderColor: candyBorder,
            borderRadius: 10,
            transform: [{ perspective: 700 }, { rotateY: frontRotate }],
          },
        ]}
      >
        {surprise ? (
          <Text style={{ fontSize: Math.min(boxSize * 0.45, 16) }}>🎁</Text>
        ) : (
          <Text style={{ fontSize: faceSize }}>{isP1 ? '😊' : '😎'}</Text>
        )}
      </Animated.View>
    </Animated.View>
  );
}

export function GameBoard({
  game,
  containerWidth,
  containerHeight,
  highlightDot,
}: GameBoardProps) {
  const {
    rows,
    cols,
    horizontalLines,
    verticalLines,
    boxOwners,
    playEdge,
    lockedBoxes = [],
    surpriseBoxes = [],
  } = game;

  const indexHorizontal = (row: number, col: number) => row * cols + col;
  const indexVertical = (row: number, col: number) => row * (cols + 1) + col;
  const indexBox = (row: number, col: number) => row * cols + col;

  const lockedSet = new Set(lockedBoxes);
  const surpriseSet = new Set(surpriseBoxes);

  const canDrawEdge = (edge: Edge) => {
    const boxesForEdge: number[] = [];
    if (edge.type === 'horizontal') {
      if (edge.row > 0) boxesForEdge.push(indexBox(edge.row - 1, edge.col));
      if (edge.row < rows) boxesForEdge.push(indexBox(edge.row, edge.col));
    } else {
      if (edge.col > 0) boxesForEdge.push(indexBox(edge.row, edge.col - 1));
      if (edge.col < cols) boxesForEdge.push(indexBox(edge.row, edge.col));
    }
    if (boxesForEdge.some((b) => lockedSet.has(b))) return false;

    if (edge.type === 'horizontal') {
      const idx = indexHorizontal(edge.row, edge.col);
      return horizontalLines[idx] == null;
    }
    const idx = indexVertical(edge.row, edge.col);
    return verticalLines[idx] == null;
  };

  const spacing = getSpacing(rows, cols, containerWidth, containerHeight);
  const dotRadius = DOT_SIZE / 2;

  const boardWidth = (cols + 1) * DOT_SIZE + cols * spacing;
  const boardHeight = (rows + 1) * DOT_SIZE + rows * spacing;

  const dots = [];
  for (let r = 0; r <= rows; r++) {
    for (let c = 0; c <= cols; c++) {
      const { x, y } = dotCenter(r, c, spacing, dotRadius);
      const hot = highlightDot?.row === r && highlightDot?.col === c;
      const size = hot ? DOT_SIZE + 4 : DOT_SIZE;
      dots.push(
        <View
          key={`dot-${r}-${c}`}
          style={[
            styles.dot,
            {
              left: x - size / 2,
              top: y - size / 2,
              width: size,
              height: size,
              borderRadius: size / 2,
              backgroundColor: hot ? '#C8FFD8' : '#F4FBFF',
              borderWidth: 1.5,
              borderColor: hot ? '#7AD9A0' : '#B8D4E8',
              shadowColor: '#4A90B8',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.35,
              shadowRadius: 2,
              elevation: 3,
            },
          ]}
        >
          <View
            style={{
              position: 'absolute',
              top: size * 0.15,
              left: size * 0.2,
              width: size * 0.35,
              height: size * 0.25,
              borderRadius: size,
              backgroundColor: 'rgba(255,255,255,0.85)',
            }}
          />
        </View>
      );
    }
  }

  const drawnEdges: React.ReactNode[] = [];
  for (let r = 0; r <= rows; r++) {
    for (let c = 0; c < cols; c++) {
      const idx = indexHorizontal(r, c);
      const owner = horizontalLines[idx] ?? null;
      if (owner == null) continue;
      const left = dotCenter(r, c, spacing, dotRadius);
      const right = dotCenter(r, c + 1, spacing, dotRadius);
      drawnEdges.push(
        <DrawnEdge
          key={`h-${r}-${c}`}
          x1={left.x}
          y1={left.y}
          x2={right.x}
          y2={right.y}
          color={playerColor(owner)}
        />
      );
    }
  }
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c <= cols; c++) {
      const idx = indexVertical(r, c);
      const owner = verticalLines[idx] ?? null;
      if (owner == null) continue;
      const top = dotCenter(r, c, spacing, dotRadius);
      const bottom = dotCenter(r + 1, c, spacing, dotRadius);
      drawnEdges.push(
        <DrawnEdge
          key={`v-${r}-${c}`}
          x1={top.x}
          y1={top.y}
          x2={bottom.x}
          y2={bottom.y}
          color={playerColor(owner)}
        />
      );
    }
  }

  const touchH: React.ReactNode[] = [];
  for (let r = 0; r <= rows; r++) {
    for (let c = 0; c < cols; c++) {
      const edge: Edge = { type: 'horizontal', row: r, col: c };
      const drawable = canDrawEdge(edge);
      const left = dotCenter(r, c, spacing, dotRadius);
      const right = dotCenter(r, c + 1, spacing, dotRadius);
      const lineLen = right.x - left.x;
      touchH.push(
        <Pressable
          key={`touch-h-${r}-${c}`}
          style={[
            styles.edgeTouch,
            {
              left: left.x,
              top: left.y - TOUCH_PAD / 2,
              width: lineLen,
              height: TOUCH_PAD,
            },
          ]}
          onPress={() => drawable && playEdge(edge)}
          disabled={!drawable}
          pointerEvents={drawable ? 'auto' : 'none'}
        />
      );
    }
  }

  const touchV: React.ReactNode[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c <= cols; c++) {
      const edge: Edge = { type: 'vertical', row: r, col: c };
      const drawable = canDrawEdge(edge);
      const top = dotCenter(r, c, spacing, dotRadius);
      const bottom = dotCenter(r + 1, c, spacing, dotRadius);
      const lineLen = bottom.y - top.y;
      touchV.push(
        <Pressable
          key={`touch-v-${r}-${c}`}
          style={[
            styles.edgeTouch,
            {
              left: top.x - TOUCH_PAD / 2,
              top: top.y,
              width: TOUCH_PAD,
              height: lineLen,
            },
          ]}
          onPress={() => drawable && playEdge(edge)}
          disabled={!drawable}
          pointerEvents={drawable ? 'auto' : 'none'}
        />
      );
    }
  }

  const boxes = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const boxIdx = indexBox(r, c);
      const owner = boxOwners[boxIdx];
      const isLocked = lockedSet.has(boxIdx);
      const isSurprise = surpriseSet.has(boxIdx);
      const topLeft = dotCenter(r, c, spacing, dotRadius);
      const boxLeft = topLeft.x + dotRadius;
      const boxTop = topLeft.y + dotRadius;
      const boxSize = Math.max(spacing - 2, 10);
      boxes.push(
        <View
          key={`box-${r}-${c}`}
          pointerEvents="none"
          style={[
            styles.boxCell,
            {
              left: boxLeft,
              top: boxTop,
              width: spacing,
              height: spacing,
            },
          ]}
        >
          {isLocked && (
            <View
              style={[
                styles.lockedOverlay,
                {
                  width: boxSize,
                  height: boxSize,
                  borderRadius: 10,
                },
              ]}
            >
              <View pointerEvents="none" style={styles.lockGloss} />
              <LockGlyph size={Math.max(14, Math.min(boxSize * 0.62, 26))} />
            </View>
          )}
          {owner !== null && (
            <ClaimedBox owner={owner} boxSize={boxSize} surprise={isSurprise} />
          )}
        </View>
      );
    }
  }

  return (
    <View style={[styles.board, { width: boardWidth, height: boardHeight }]}>
      {boxes}
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        {drawnEdges}
      </View>
      {dots}
      {touchH}
      {touchV}
    </View>
  );
}

const styles = StyleSheet.create({
  board: {
    position: 'relative',
  },
  dot: {
    position: 'absolute',
  },
  dotShadow: {
    position: 'absolute',
    bottom: 0,
    backgroundColor: 'rgba(140,55,8,0.32)',
  },
  edgeTouch: {
    position: 'absolute',
    backgroundColor: 'transparent',
  },
  boxCell: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  lockedOverlay: {
    position: 'absolute',
    backgroundColor: '#E8C98A',
    borderWidth: 2,
    borderColor: '#D4A24A',
    borderBottomWidth: 4,
    borderBottomColor: '#B8862E',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    shadowColor: '#8A4A08',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.28,
    shadowRadius: 2,
    elevation: 3,
  },
  lockGloss: {
    position: 'absolute',
    top: 0,
    left: 4,
    right: 4,
    height: '38%',
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.45)',
  },
});
