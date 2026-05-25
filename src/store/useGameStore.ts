import { create } from 'zustand';

type GameState = 'START' | 'PLAYING' | 'GAMEOVER';

interface GameStore {
  gameState: GameState;
  score: number;
  deaths: number;
  setGameState: (state: GameState) => void;
  addScore: (points: number) => void;
  addDeath: () => void;
  resetGame: () => void;
}

export const useGameStore = create<GameStore>((set) => ({
  gameState: 'START',
  score: 0,
  deaths: 0,
  setGameState: (state) => set({ gameState: state }),
  addScore: (points) => set((state) => ({ score: state.score + points })),
  addDeath: () => set((state) => ({ deaths: state.deaths + 1 })),
  resetGame: () => set({ gameState: 'START', score: 0, deaths: 0 }),
}));