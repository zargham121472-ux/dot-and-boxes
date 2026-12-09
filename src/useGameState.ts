import { useCallback, useMemo, useState } from 'react';
import type { Edge, Player } from './types';
import type { GridSize } from './types';
import { GRID_SIZES } from './types';

function indexH(cols: number, row: number, col: number) {
  return row * cols + col;
}
function indexV(cols: number, row: number, col: number) {
  return row * (cols + 1) + col;
}
function indexB(cols: number, row: number, col: number) {
  return row * cols + col;
}

/** Pick random subset of indices. */
function pickRandomIndices(total: number, count: number): number[] {
  const indices = Array.from({ length: total }, (_, i) => i);
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  return indices.slice(0, count);
}

/** Generate locked and surprise box indices for a grid. */
export function generateLockedAndSurprise(
  rows: number,
  cols: number
): { lockedBoxes: number[]; surpriseBoxes: number[] } {
  const total = rows * cols;
  const surpriseCount = Math.max(1, Math.floor(total * 0.2));
  const lockedCount = Math.max(1, Math.floor(total * 0.1));
  const allPicks = pickRandomIndices(total, lockedCount + surpriseCount);
  const lockedBoxes = allPicks.slice(0, lockedCount);
  const surpriseBoxes = allPicks.slice(lockedCount, lockedCount + surpriseCount);
  return { lockedBoxes, surpriseBoxes };
}

/** Check if an edge is drawable (not blocked by a locked box). */
function isEdgeDrawable(
  edge: Edge,
  rows: number,
  cols: number,
  lockedSet: Set<number>
): boolean {
  const boxesForEdge: number[] = [];
  if (edge.type === 'horizontal') {
    if (edge.row > 0) boxesForEdge.push(indexB(cols, edge.row - 1, edge.col));
    if (edge.row < rows) boxesForEdge.push(indexB(cols, edge.row, edge.col));
  } else {
    if (edge.col > 0) boxesForEdge.push(indexB(cols, edge.row, edge.col - 1));
    if (edge.col < cols) boxesForEdge.push(indexB(cols, edge.row, edge.col));
  }
  return !boxesForEdge.some((b) => lockedSet.has(b));
}

function isBoxComplete(
  rows: number,
  cols: number,
  boxRow: number,
  boxCol: number,
  hLines: (Player | null)[],
  vLines: (Player | null)[]
): boolean {
  const top = hLines[indexH(cols, boxRow, boxCol)];
  const bottom = hLines[indexH(cols, boxRow + 1, boxCol)];
  const left = vLines[indexV(cols, boxRow, boxCol)];
  const right = vLines[indexV(cols, boxRow, boxCol + 1)];
  return !!(top && bottom && left && right);
}

/** Given new line state after drawing one edge, compute new box owners (claim any newly completed boxes). */
function claimBoxes(
  rows: number,
  cols: number,
  edge: Edge,
  newHLines: (Player | null)[],
  newVLines: (Player | null)[],
  prevBoxOwners: (Player | null)[],
  player: Player,
  surpriseSet: Set<number>
): { boxOwners: (Player | null)[]; bonusScore: number } {
  const next = [...prevBoxOwners];
  let bonusScore = 0;

  const tryClaim = (boxRow: number, boxCol: number) => {
    const boxIdx = indexB(cols, boxRow, boxCol);
    if (
      isBoxComplete(rows, cols, boxRow, boxCol, newHLines, newVLines) &&
      next[boxIdx] === null
    ) {
      next[boxIdx] = player;
      if (surpriseSet.has(boxIdx)) {
        bonusScore += 1;
      }
    }
  };

  if (edge.type === 'horizontal') {
    if (edge.row > 0) tryClaim(edge.row - 1, edge.col);
    if (edge.row < rows) tryClaim(edge.row, edge.col);
  } else {
    if (edge.col > 0) tryClaim(edge.row, edge.col - 1);
    if (edge.col < cols) tryClaim(edge.row, edge.col);
  }
  return { boxOwners: next, bonusScore };
}

export interface UseGameStateOptions {
  gridSize?: GridSize;
  rows?: number;
  cols?: number;
  playerCount?: Player;
  lockedBoxes?: number[];
  surpriseBoxes?: number[];
}

export function useGameState(options: UseGameStateOptions = {}) {
  const {
    gridSize = 'large',
    rows: rowsOpt,
    cols: colsOpt,
    playerCount: playerCountOpt,
    lockedBoxes: lockedBoxesOpt,
    surpriseBoxes: surpriseBoxesOpt,
  } = options;

  const preset = GRID_SIZES[gridSize];
  const rows = rowsOpt ?? preset.rows;
  const cols = colsOpt ?? preset.cols;
  const playerCount = (playerCountOpt ?? preset.maxPlayers) as Player;

  const [lockedAndSurprise] = useState(() => {
    if (lockedBoxesOpt && surpriseBoxesOpt) {
      return { lockedBoxes: lockedBoxesOpt, surpriseBoxes: surpriseBoxesOpt };
    }
    return generateLockedAndSurprise(rows, cols);
  });
  const [lockedBoxes, setLockedBoxes] = useState<number[]>(lockedAndSurprise.lockedBoxes);
  const [surpriseBoxes, setSurpriseBoxes] = useState<number[]>(lockedAndSurprise.surpriseBoxes);
  const [bonusScores, setBonusScores] = useState<number[]>(() =>
    new Array(playerCount).fill(0)
  );

  const [horizontalLines, setHorizontalLines] = useState<(Player | null)[]>(
    () => new Array((rows + 1) * cols).fill(null)
  );
  const [verticalLines, setVerticalLines] = useState<(Player | null)[]>(
    () => new Array(rows * (cols + 1)).fill(null)
  );
  const [boxOwners, setBoxOwners] = useState<(Player | null)[]>(
    () => new Array(rows * cols).fill(null)
  );
  const [currentPlayer, setCurrentPlayer] = useState<Player>(1);
  const [gameOver, setGameOver] = useState(false);
  const [lastGiftUnlocked, setLastGiftUnlocked] = useState<Player | null>(null);
  const [lastEdge, setLastEdge] = useState<Edge | null>(null);
  const [history, setHistory] = useState<
    {
      horizontalLines: (Player | null)[];
      verticalLines: (Player | null)[];
      boxOwners: (Player | null)[];
      bonusScores: number[];
      currentPlayer: Player;
      lockedBoxes: number[];
      lastEdge: Edge | null;
    }[]
  >([]);

  const totalBoxes = rows * cols;
  const lockedSet = useMemo(() => new Set(lockedBoxes), [lockedBoxes]);
  const surpriseSet = useMemo(() => new Set(surpriseBoxes), [surpriseBoxes]);

  const indexHorizontal = useCallback(
    (row: number, col: number) => indexH(cols, row, col),
    [cols]
  );
  const indexVertical = useCallback(
    (row: number, col: number) => indexV(cols, row, col),
    [cols]
  );
  const indexBox = useCallback(
    (row: number, col: number) => indexB(cols, row, col),
    [cols]
  );

  const isEdgeDrawableFn = useCallback(
    (edge: Edge) => isEdgeDrawable(edge, rows, cols, lockedSet),
    [rows, cols, lockedSet]
  );

  const pushHistory = useCallback(() => {
    setHistory((h) => [
      ...h.slice(-39),
      {
        horizontalLines: [...horizontalLines],
        verticalLines: [...verticalLines],
        boxOwners: [...boxOwners],
        bonusScores: [...bonusScores],
        currentPlayer,
        lockedBoxes: [...lockedBoxes],
        lastEdge,
      },
    ]);
  }, [
    horizontalLines,
    verticalLines,
    boxOwners,
    bonusScores,
    currentPlayer,
    lockedBoxes,
    lastEdge,
  ]);

  const undo = useCallback(() => {
    setHistory((h) => {
      if (h.length === 0) return h;
      const prev = h[h.length - 1];
      setHorizontalLines(prev.horizontalLines);
      setVerticalLines(prev.verticalLines);
      setBoxOwners(prev.boxOwners);
      setBonusScores(prev.bonusScores);
      setCurrentPlayer(prev.currentPlayer);
      setLockedBoxes(prev.lockedBoxes);
      setLastEdge(prev.lastEdge);
      setLastGiftUnlocked(null);
      setGameOver(false);
      return h.slice(0, -1);
    });
  }, []);

  const playEdge = useCallback(
    (edge: Edge) => {
      if (gameOver) return;
      if (!isEdgeDrawable(edge, rows, cols, lockedSet)) return;

      if (edge.type === 'horizontal') {
        const idx = indexH(cols, edge.row, edge.col);
        if (horizontalLines[idx] !== null) return;
        pushHistory();
        setLastEdge(edge);
        const newHLines = [...horizontalLines];
        newHLines[idx] = currentPlayer;
        const { boxOwners: newBoxOwners, bonusScore } = claimBoxes(
          rows,
          cols,
          edge,
          newHLines,
          verticalLines,
          boxOwners,
          currentPlayer,
          surpriseSet
        );
        setHorizontalLines(newHLines);
        setBoxOwners(newBoxOwners);
        if (bonusScore > 0) {
          setLastGiftUnlocked(currentPlayer);
          setBonusScores((prev) => {
            const next = [...prev];
            next[currentPlayer - 1] = (next[currentPlayer - 1] ?? 0) + bonusScore;
            return next;
          });
          if (lockedBoxes.length > 0) {
            const toUnlock = lockedBoxes[Math.floor(Math.random() * lockedBoxes.length)];
            setLockedBoxes((prev) => prev.filter((b) => b !== toUnlock));
          }
        } else {
          setLastGiftUnlocked(null);
        }
        const claimedAny = newBoxOwners.some((o, i) => o !== boxOwners[i]);
        if (!claimedAny) {
          setCurrentPlayer((p) => {
            const next = ((p % playerCount) + 1) as Player;
            return next;
          });
        }
      } else {
        const idx = indexV(cols, edge.row, edge.col);
        if (verticalLines[idx] !== null) return;
        pushHistory();
        setLastEdge(edge);
        const newVLines = [...verticalLines];
        newVLines[idx] = currentPlayer;
        const { boxOwners: newBoxOwners, bonusScore } = claimBoxes(
          rows,
          cols,
          edge,
          horizontalLines,
          newVLines,
          boxOwners,
          currentPlayer,
          surpriseSet
        );
        setVerticalLines(newVLines);
        setBoxOwners(newBoxOwners);
        if (bonusScore > 0) {
          setLastGiftUnlocked(currentPlayer);
          setBonusScores((prev) => {
            const next = [...prev];
            next[currentPlayer - 1] = (next[currentPlayer - 1] ?? 0) + bonusScore;
            return next;
          });
          if (lockedBoxes.length > 0) {
            const toUnlock = lockedBoxes[Math.floor(Math.random() * lockedBoxes.length)];
            setLockedBoxes((prev) => prev.filter((b) => b !== toUnlock));
          }
        } else {
          setLastGiftUnlocked(null);
        }
        const claimedAny = newBoxOwners.some((o, i) => o !== boxOwners[i]);
        if (!claimedAny) {
          setCurrentPlayer((p) => {
            const next = ((p % playerCount) + 1) as Player;
            return next;
          });
        }
      }
    },
    [
      gameOver,
      rows,
      cols,
      horizontalLines,
      verticalLines,
      boxOwners,
      currentPlayer,
      playerCount,
      lockedSet,
      surpriseSet,
      lockedBoxes,
      pushHistory,
    ]
  );

  const scores = useMemo(() => {
    const result: number[] = [];
    for (let i = 1; i <= playerCount; i++) {
      const p = i as Player;
      const boxCount = boxOwners.filter((o) => o === p).length;
      const bonus = bonusScores[p - 1] ?? 0;
      result.push(boxCount + bonus);
    }
    return result;
  }, [boxOwners, playerCount, bonusScores]);
  const isGameOver = useMemo(() => {
    const claimed = boxOwners.filter(Boolean).length;
    if (claimed === totalBoxes) return true;
    const lockedSetForCheck = new Set(lockedBoxes);
    for (let r = 0; r <= rows; r++) {
      for (let c = 0; c < cols; c++) {
        const edge: Edge = { type: 'horizontal', row: r, col: c };
        if (horizontalLines[indexH(cols, r, c)] === null && isEdgeDrawable(edge, rows, cols, lockedSetForCheck)) {
          return false;
        }
      }
    }
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c <= cols; c++) {
        const edge: Edge = { type: 'vertical', row: r, col: c };
        if (verticalLines[indexV(cols, r, c)] === null && isEdgeDrawable(edge, rows, cols, lockedSetForCheck)) {
          return false;
        }
      }
    }
    return true;
  }, [boxOwners, totalBoxes, rows, cols, horizontalLines, verticalLines, lockedBoxes]);

  const resetGame = useCallback(() => {
    setLastGiftUnlocked(null);
    setLastEdge(null);
    setHistory([]);
    const { lockedBoxes: lb, surpriseBoxes: sb } = generateLockedAndSurprise(rows, cols);
    setLockedBoxes(lb);
    setSurpriseBoxes(sb);
    setHorizontalLines(new Array((rows + 1) * cols).fill(null));
    setVerticalLines(new Array(rows * (cols + 1)).fill(null));
    setBoxOwners(new Array(rows * cols).fill(null));
    setBonusScores(new Array(playerCount).fill(0));
    setCurrentPlayer(1);
    setGameOver(false);
  }, [rows, cols, playerCount]);

  return {
    rows,
    cols,
    horizontalLines,
    verticalLines,
    boxOwners,
    currentPlayer,
    scores,
    gameOver: isGameOver,
    playEdge,
    resetGame,
    undo,
    canUndo: history.length > 0,
    indexHorizontal,
    indexVertical,
    indexBox,
    lockedBoxes,
    surpriseBoxes,
    isEdgeDrawable: isEdgeDrawableFn,
    lastGiftUnlocked,
    lastEdge,
  };
}
