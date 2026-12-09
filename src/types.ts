export type Player = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export type EdgeType = 'horizontal' | 'vertical';

export interface HorizontalEdge {
  type: 'horizontal';
  row: number;
  col: number;
}

export interface VerticalEdge {
  type: 'vertical';
  row: number;
  col: number;
}

export type Edge = HorizontalEdge | VerticalEdge;

export interface GameConfig {
  rows: number;
  cols: number;
}

export type GameMode = 'local' | 'online';

export type GridSize = 'small' | 'medium' | 'large';

export const GRID_SIZES: Record<
  GridSize,
  { rows: number; cols: number; maxPlayers: number; label: string; dims: string }
> = {
  small: { rows: 6, cols: 6, maxPlayers: 2, label: 'Beginner', dims: '6x6' },
  medium: { rows: 8, cols: 6, maxPlayers: 2, label: 'Intermediate', dims: '8x6' },
  large: { rows: 10, cols: 8, maxPlayers: 8, label: 'Expert', dims: '10x8' },
};

export const ONLINE_GRID_LABELS: Record<GridSize, string> = {
  small: 'Small',
  medium: 'Medium',
  large: 'Large',
};
