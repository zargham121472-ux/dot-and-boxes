import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ref,
  set,
  update,
  get,
  query,
  orderByChild,
  equalTo,
  onValue,
  push,
  serverTimestamp,
  runTransaction,
} from 'firebase/database';
import type { Edge } from '../types';
import type { GridSize } from '../types';
import { GRID_SIZES } from '../types';
import { generateLockedAndSurprise } from '../useGameState';
import { getDb } from '../firebase';

type RoomStatus = 'lobby' | 'in_progress' | 'finished';

function parseStatus(v: unknown): RoomStatus {
  if (v === 'finished' || v === 'in_progress' || v === 'lobby') return v;
  return 'lobby';
}

interface RoomPlayer {
  id: string;
  name: string;
  index: number;
}

interface RoomState {
  id: string;
  code: string;
  status: RoomStatus;
  rows: number;
  cols: number;
  maxPlayers: number;
  players: RoomPlayer[];
  currentPlayer: number;
  horizontalLines: (number | null)[];
  verticalLines: (number | null)[];
  boxOwners: (number | null)[];
  lockedBoxes: number[];
  surpriseBoxes: number[];
  bonusScores: number[];
}

const DEFAULT_ROWS = 10;
const DEFAULT_COLS = 8;

function indexH(cols: number, row: number, col: number) {
  return row * cols + col;
}
function indexV(cols: number, row: number, col: number) {
  return row * (cols + 1) + col;
}
function indexB(cols: number, row: number, col: number) {
  return row * cols + col;
}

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
  hLines: (number | null)[],
  vLines: (number | null)[]
): boolean {
  const top = hLines[indexH(cols, boxRow, boxCol)];
  const bottom = hLines[indexH(cols, boxRow + 1, boxCol)];
  const left = vLines[indexV(cols, boxRow, boxCol)];
  const right = vLines[indexV(cols, boxRow, boxCol + 1)];
  return top != null && bottom != null && left != null && right != null;
}

function claimBoxes(
  rows: number,
  cols: number,
  edge: Edge,
  newHLines: (number | null)[],
  newVLines: (number | null)[],
  prevBoxOwners: (number | null)[],
  playerIndex: number,
  surpriseSet: Set<number>
): { boxOwners: (number | null)[]; bonusScore: number } {
  const next = [...prevBoxOwners];
  let bonusScore = 0;
  const tryClaim = (boxRow: number, boxCol: number) => {
    const boxIdx = indexB(cols, boxRow, boxCol);
    if (
      isBoxComplete(rows, cols, boxRow, boxCol, newHLines, newVLines) &&
      next[boxIdx] == null
    ) {
      next[boxIdx] = playerIndex;
      if (surpriseSet.has(boxIdx)) bonusScore += 1;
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

function randomCode(length = 6): string {
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  let out = '';
  for (let i = 0; i < length; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

/** Realtime Database stores arrays as objects with numeric keys; convert to a dense array
 * that preserves the original numeric indices.
 */
function toArray(val: unknown): (number | null)[] {
  if (Array.isArray(val)) {
    return val.map((v) => (typeof v === 'number' ? v : null));
  }
  if (val && typeof val === 'object') {
    const obj = val as Record<string, unknown>;
    const keys = Object.keys(obj)
      .map((k) => Number(k))
      .filter((k) => !Number.isNaN(k));
    if (keys.length === 0) return [];
    const maxIndex = Math.max(...keys);
    const out = new Array<(number | null)>(maxIndex + 1).fill(null);
    keys.forEach((k) => {
      const v = obj[String(k)];
      out[k] = typeof v === 'number' ? (v as number) : null;
    });
    return out;
  }
  return [];
}

function toNumberArray(val: unknown): number[] {
  if (Array.isArray(val)) return val.filter((v): v is number => typeof v === 'number');
  if (val && typeof val === 'object') {
    const keys = Object.keys(val)
      .map(Number)
      .filter((k) => !Number.isNaN(k))
      .sort((a, b) => a - b);
    return keys.map((k) => (val as Record<number, number>)[k]).filter((v): v is number => typeof v === 'number');
  }
  return [];
}

/** Bonus scores are indexed by player slot; preserve holes as 0 for Firebase object/array round-trips. */
function toDenseBonusScores(val: unknown, len: number): number[] {
  const out = new Array(len).fill(0);
  if (!val) return out;
  if (Array.isArray(val)) {
    for (let i = 0; i < Math.min(val.length, len); i++) {
      const n = val[i];
      if (typeof n === 'number') out[i] = n;
    }
    return out;
  }
  if (typeof val === 'object') {
    const o = val as Record<string, unknown>;
    for (const k of Object.keys(o)) {
      const i = Number(k);
      const n = o[k];
      if (!Number.isNaN(i) && i >= 0 && i < len && typeof n === 'number') out[i] = n;
    }
  }
  return out;
}

function normalizeArray(
  arr: (number | null)[] | undefined,
  len: number
): (number | null)[] {
  const src = arr ?? [];
  const out = new Array<(number | null)>(len).fill(null);
  const copyLen = Math.min(len, src.length);
  for (let i = 0; i < copyLen; i++) {
    const v = src[i];
    out[i] = typeof v === 'number' ? v : null;
  }
  return out;
}

/** Firebase rejects `undefined`; omit empty cells instead of writing null/undefined in arrays. */
function linesToFirebaseObject(arr: (number | null)[]): Record<string, number> {
  const out: Record<string, number> = {};
  for (let i = 0; i < arr.length; i++) {
    const v = arr[i];
    if (typeof v === 'number') out[String(i)] = v;
  }
  return out;
}

function computeGameOver(
  rows: number,
  cols: number,
  boxOwners: (number | null)[],
  hLines: (number | null)[],
  vLines: (number | null)[],
  lockedBoxes: number[]
): boolean {
  const totalBoxes = rows * cols;
  if (boxOwners.filter(Boolean).length === totalBoxes) return true;
  const lockedSet = new Set(lockedBoxes);
  for (let r = 0; r <= rows; r++) {
    for (let c = 0; c < cols; c++) {
      const e: Edge = { type: 'horizontal', row: r, col: c };
      if (hLines[indexH(cols, r, c)] == null && isEdgeDrawable(e, rows, cols, lockedSet)) {
        return false;
      }
    }
  }
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c <= cols; c++) {
      const e: Edge = { type: 'vertical', row: r, col: c };
      if (vLines[indexV(cols, r, c)] == null && isEdgeDrawable(e, rows, cols, lockedSet)) {
        return false;
      }
    }
  }
  return true;
}

function ensureArrays(room: RoomState | null, rows: number, cols: number): RoomState | null {
  if (!room) return room;
  const hLen = (rows + 1) * cols;
  const vLen = rows * (cols + 1);
  const bLen = rows * cols;
  return {
    ...room,
    horizontalLines: normalizeArray(room.horizontalLines, hLen),
    verticalLines: normalizeArray(room.verticalLines, vLen),
    boxOwners: normalizeArray(room.boxOwners, bLen),
    lockedBoxes: room.lockedBoxes ?? [],
    surpriseBoxes: room.surpriseBoxes ?? [],
    bonusScores: room.bonusScores ?? [],
  };
}

/** One stable id per app session so remounting Multiplayer does not lose your seat in the room. */
let sessionPlayerId: string | null = null;
function getSessionPlayerId(): string {
  if (sessionPlayerId == null) {
    sessionPlayerId = `p_${Math.random().toString(36).slice(2, 11)}`;
  }
  return sessionPlayerId;
}

function parsePlayers(playersVal: unknown): RoomPlayer[] {
  if (!playersVal || typeof playersVal !== 'object') return [];
  const list: RoomPlayer[] = [];
  const obj = playersVal as Record<string, { id?: string; name?: string; index?: number }>;
  Object.keys(obj).forEach((id) => {
    const p = obj[id];
    if (p && typeof p.index === 'number')
      list.push({
        id: p.id ?? id,
        name: typeof p.name === 'string' ? p.name : 'Player',
        index: p.index,
      });
  });
  list.sort((a, b) => a.index - b.index);
  return list;
}

export function useMultiplayerGame() {
  const [room, setRoom] = useState<RoomState | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [roomId, setRoomId] = useState<string | null>(null);

  const localPlayerId = getSessionPlayerId();

  const db = getDb();

  useEffect(() => {
    if (!roomId) return;

    const roomRef = ref(db, `rooms/${roomId}`);
    const unsub = onValue(roomRef, (snap) => {
      if (!snap.exists()) {
        setRoom(null);
        return;
      }
      const data = snap.val();
      const players = parsePlayers(data.players);
      const base: RoomState = {
        id: roomId,
        code: data.code ?? '',
        status: parseStatus(data.status),
        rows: data.rows ?? DEFAULT_ROWS,
        cols: data.cols ?? DEFAULT_COLS,
        maxPlayers: data.maxPlayers ?? 2,
        players,
        currentPlayer: data.currentPlayer ?? 1,
        horizontalLines: toArray(data.horizontalLines),
        verticalLines: toArray(data.verticalLines),
        boxOwners: toArray(data.boxOwners),
        lockedBoxes: toNumberArray(data.lockedBoxes),
        surpriseBoxes: toNumberArray(data.surpriseBoxes),
        bonusScores: toNumberArray(data.bonusScores),
      };
      setRoom(ensureArrays(base, base.rows, base.cols));
    });

    return () => unsub();
  }, [db, roomId]);

  const localPlayerIndex = useMemo(() => {
    if (!room) return null;
    const found = room.players.find((p) => p.id === localPlayerId);
    return found ? found.index : null;
  }, [room, localPlayerId]);

  const isMyTurn = useMemo(() => {
    if (!room || localPlayerIndex == null) return false;
    return room.currentPlayer === localPlayerIndex && room.status === 'in_progress';
  }, [room, localPlayerIndex]);

  const scores = useMemo(() => {
    if (!room) return [];
    const result: number[] = [];
    const bonusScores = room.bonusScores ?? [];
    for (let i = 1; i <= room.maxPlayers; i++) {
      const boxCount = room.boxOwners.filter((o) => o === i).length;
      const bonus = bonusScores[i - 1] ?? 0;
      result.push(boxCount + bonus);
    }
    return result;
  }, [room]);

  const gameOver = useMemo(() => {
    if (!room) return false;
    if (room.status === 'finished') return true;
    const totalBoxes = room.rows * room.cols;
    const claimed = room.boxOwners.filter(Boolean).length;
    if (claimed === totalBoxes) return true;
    const lockedSet = new Set(room.lockedBoxes ?? []);
    const rows = room.rows;
    const cols = room.cols;
    const hLines = room.horizontalLines;
    const vLines = room.verticalLines;
    for (let r = 0; r <= rows; r++) {
      for (let c = 0; c < cols; c++) {
        const edge: Edge = { type: 'horizontal', row: r, col: c };
        if (hLines[indexH(cols, r, c)] == null && isEdgeDrawable(edge, rows, cols, lockedSet)) {
          return false;
        }
      }
    }
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c <= cols; c++) {
        const edge: Edge = { type: 'vertical', row: r, col: c };
        if (vLines[indexV(cols, r, c)] == null && isEdgeDrawable(edge, rows, cols, lockedSet)) {
          return false;
        }
      }
    }
    return true;
  }, [room]);

  const createRoom = useCallback(
    async (playerName: string, maxPlayers: number, gridSize: GridSize = 'medium') => {
      setError(null);
      setLoading(true);
      try {
        const code = randomCode();
        const { rows, cols } = GRID_SIZES[gridSize];
        const { lockedBoxes, surpriseBoxes } = generateLockedAndSurprise(rows, cols);
        const bonusScores = new Array(maxPlayers).fill(0);

        const player: RoomPlayer = {
          id: localPlayerId,
          name: playerName || 'Host',
          index: 1,
        };

        const roomsRef = ref(db, 'rooms');
        const newRef = push(roomsRef);
        const id = newRef.key;
        if (!id) throw new Error('Failed to create room');

        await set(newRef, {
          code,
          status: 'lobby',
          rows,
          cols,
          maxPlayers,
          currentPlayer: 1,
          horizontalLines: {},
          verticalLines: {},
          boxOwners: {},
          lockedBoxes,
          surpriseBoxes,
          bonusScores,
          createdAt: serverTimestamp(),
        });

        await set(ref(db, `rooms/${id}/players/${localPlayerId}`), {
          id: localPlayerId,
          name: player.name,
          index: player.index,
        });

        setRoomId(id);
      } catch (e: unknown) {
        setError(e instanceof Error ? e.message : 'Failed to create room');
      } finally {
        setLoading(false);
      }
    },
    [db, localPlayerId]
  );

  const joinRoom = useCallback(
    async (playerName: string, code: string) => {
      setError(null);
      setLoading(true);
      try {
        const codeUpper = code.trim().toUpperCase();
        const roomsRef = ref(db, 'rooms');
        const q = query(roomsRef, orderByChild('code'), equalTo(codeUpper));
        const snap = await get(q);
        if (!snap.exists()) {
          setError('Room not found');
          setLoading(false);
          return;
        }
        let foundId: string | null = null;
        snap.forEach((child) => {
          foundId = child.key;
          return true;
        });
        if (!foundId) {
          setError('Room not found');
          setLoading(false);
          return;
        }
        const roomSnap = await get(ref(db, `rooms/${foundId}`));
        const data = roomSnap.val();
        const existingPlayers = parsePlayers(data?.players ?? {});
        const already = existingPlayers.find((p) => p.id === localPlayerId);
        if (already) {
          setRoomId(foundId);
          setLoading(false);
          return;
        }
        if (existingPlayers.length >= (data?.maxPlayers ?? 2)) {
          setError('Room is full');
          setLoading(false);
          return;
        }
        const nextIndex = existingPlayers.length + 1;
        const newPlayer: RoomPlayer = {
          id: localPlayerId,
          name: playerName || `Player ${nextIndex}`,
          index: nextIndex,
        };
        await set(ref(db, `rooms/${foundId}/players/${localPlayerId}`), {
          id: localPlayerId,
          name: newPlayer.name,
          index: newPlayer.index,
        });
        setRoomId(foundId);
      } catch (e: unknown) {
        setError(e instanceof Error ? e.message : 'Failed to join room');
      } finally {
        setLoading(false);
      }
    },
    [db, localPlayerId]
  );

  const startGame = useCallback(async () => {
    if (!room || !roomId) return;
    const isHost = room.players[0]?.id === localPlayerId;
    if (!isHost) return;
    if (room.players.length < 2) return;
    await update(ref(db, `rooms/${roomId}`), {
      status: 'in_progress',
      startedAt: serverTimestamp(),
    });
  }, [db, room, roomId, localPlayerId]);

  const playEdge = useCallback(
    async (edge: Edge) => {
      if (!roomId) return;
      if (localPlayerIndex == null) return;

      const myId = localPlayerId;

      await runTransaction(ref(db, `rooms/${roomId}`), (current) => {
        if (!current || typeof current !== 'object') return;
        const data = current as Record<string, unknown>;
        if (data.status !== 'in_progress') return;

        const players = parsePlayers(data.players);
        const myIndex = players.find((p) => p.id === myId)?.index ?? null;
        if (myIndex == null) return;

        const rows = typeof data.rows === 'number' ? data.rows : DEFAULT_ROWS;
        const cols = typeof data.cols === 'number' ? data.cols : DEFAULT_COLS;
        const hLen = (rows + 1) * cols;
        const vLen = rows * (cols + 1);
        const bLen = rows * cols;

        const horizontalLines = normalizeArray(toArray(data.horizontalLines), hLen);
        const verticalLines = normalizeArray(toArray(data.verticalLines), vLen);
        const boxOwners = normalizeArray(toArray(data.boxOwners), bLen);
        let lockedBoxes = toNumberArray(data.lockedBoxes);
        const surpriseBoxes = toNumberArray(data.surpriseBoxes);
        const surpriseSet = new Set(surpriseBoxes);
        const lockedSet = new Set(lockedBoxes);

        const currentPlayer =
          typeof data.currentPlayer === 'number' ? data.currentPlayer : 1;
        if (currentPlayer !== myIndex) return;

        if (!isEdgeDrawable(edge, rows, cols, lockedSet)) return;

        if (edge.type === 'horizontal') {
          const idx = indexH(cols, edge.row, edge.col);
          if (horizontalLines[idx] != null) return;
        } else {
          const idx = indexV(cols, edge.row, edge.col);
          if (verticalLines[idx] != null) return;
        }

        const newHLines = [...horizontalLines];
        const newVLines = [...verticalLines];

        if (edge.type === 'horizontal') {
          newHLines[indexH(cols, edge.row, edge.col)] = currentPlayer;
        } else {
          newVLines[indexV(cols, edge.row, edge.col)] = currentPlayer;
        }

        const { boxOwners: newBoxOwners, bonusScore } = claimBoxes(
          rows,
          cols,
          edge,
          newHLines,
          newVLines,
          boxOwners,
          currentPlayer,
          surpriseSet
        );

        const claimedAny = newBoxOwners.some((o, i) => o !== boxOwners[i]);

        const playerCount = Math.max(players.length, 1);
        let nextPlayer = currentPlayer;
        if (!claimedAny) {
          nextPlayer = ((currentPlayer % playerCount) + 1) || 1;
        }

        const next: Record<string, unknown> = {
          ...data,
          horizontalLines: linesToFirebaseObject(newHLines),
          verticalLines: linesToFirebaseObject(newVLines),
          boxOwners: linesToFirebaseObject(newBoxOwners),
          currentPlayer: nextPlayer,
        };

        if (bonusScore > 0) {
          const maxPl =
            typeof data.maxPlayers === 'number' ? data.maxPlayers : playerCount;
          const bonusScores = toDenseBonusScores(data.bonusScores, maxPl);
          bonusScores[currentPlayer - 1] += bonusScore;
          next.bonusScores = bonusScores;

          if (lockedBoxes.length > 0) {
            const toUnlock =
              lockedBoxes[Math.floor(Math.random() * lockedBoxes.length)];
            lockedBoxes = lockedBoxes.filter((b) => b !== toUnlock);
            next.lockedBoxes = lockedBoxes;
          }
        }

        const finalLocked = (next.lockedBoxes as number[] | undefined) ?? lockedBoxes;
        if (
          computeGameOver(rows, cols, newBoxOwners, newHLines, newVLines, finalLocked)
        ) {
          next.status = 'finished';
        }

        return next;
      });
    },
    [db, roomId, localPlayerId, localPlayerIndex]
  );

  const resetGame = useCallback(async () => {
    if (!room || !roomId) return;
    const rows = room.rows;
    const cols = room.cols;
    const { lockedBoxes, surpriseBoxes } = generateLockedAndSurprise(rows, cols);
    const bonusScores = new Array(room.maxPlayers).fill(0);
    await update(ref(db, `rooms/${roomId}`), {
      horizontalLines: {},
      verticalLines: {},
      boxOwners: {},
      lockedBoxes,
      surpriseBoxes,
      bonusScores,
      currentPlayer: 1,
      status: 'in_progress',
    });
  }, [db, room, roomId]);

  const indexHorizontal = useCallback(
    (row: number, col: number) => indexH(room?.cols ?? DEFAULT_COLS, row, col),
    [room?.cols]
  );
  const indexVertical = useCallback(
    (row: number, col: number) => indexV(room?.cols ?? DEFAULT_COLS, row, col),
    [room?.cols]
  );
  const indexBox = useCallback(
    (row: number, col: number) => indexB(room?.cols ?? DEFAULT_COLS, row, col),
    [room?.cols]
  );

  const isEdgeDrawableFn = useCallback(
    (edge: Edge) => {
      if (!room) return true;
      const lockedSet = new Set(room.lockedBoxes ?? []);
      return isEdgeDrawable(edge, room.rows, room.cols, lockedSet);
    },
    [room]
  );

  return {
    room,
    loading,
    error,
    createRoom,
    joinRoom,
    startGame,
    localPlayerId,
    localPlayerIndex,
    isMyTurn,
    rows: room?.rows ?? DEFAULT_ROWS,
    cols: room?.cols ?? DEFAULT_COLS,
    horizontalLines: room?.horizontalLines ?? [],
    verticalLines: room?.verticalLines ?? [],
    boxOwners: room?.boxOwners ?? [],
    currentPlayer: room?.currentPlayer ?? 1,
    scores,
    gameOver,
    playEdge,
    resetGame,
    indexHorizontal,
    indexVertical,
    indexBox,
    lockedBoxes: room?.lockedBoxes ?? [],
    surpriseBoxes: room?.surpriseBoxes ?? [],
    isEdgeDrawable: isEdgeDrawableFn,
  };
}
