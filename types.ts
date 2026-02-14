export interface Equation {
  id: number;
  question: string;
  answer: number | string;
}

export interface GridCell {
  id: number;
  value: number | string;
  isHeart: boolean;
  isSolved: boolean;
  row: number;
  col: number;
}

export type GameState = 'LANDING' | 'PLAYING' | 'FINISHED';