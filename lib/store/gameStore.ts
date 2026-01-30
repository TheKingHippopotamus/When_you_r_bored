import { create } from 'zustand';
import { BlackjackGame } from '@/lib/game/BlackjackGame';
import { GameStateData } from '@/types/game';

interface GameStore {
  game: BlackjackGame | null;
  selectedBet: number;
  lastBet: number;
  currentAvatar: string;
  
  // Actions
  initGame: () => void;
  placeBet: (amount: number) => void;
  addChip: (value: number) => void;
  clearBet: () => void;
  hit: () => void;
  stand: () => void;
  double: () => void;
  split: () => void;
  surrender: () => void;
  placeInsurance: (amount: number) => void;
  skipInsurance: () => void;
  continueGame: () => void;
  newGame: () => void;
  setAvatar: (avatar: string) => void;
  
  // Getters
  getState: () => GameStateData | null;
}

export const useGameStore = create<GameStore>((set, get) => ({
  game: null,
  selectedBet: 0,
  lastBet: 0,
  currentAvatar: 'high-roller',

  initGame: () => {
    const game = new BlackjackGame(1000);
    set({ game });
  },

  placeBet: (amount: number) => {
    const { game } = get();
    if (!game) return;

    const [success, message] = game.place_bet(amount);
    if (success) {
      game.deal_initial();
      set({ game, selectedBet: 0, lastBet: amount });
    } else {
      // Handle error message
      game.message = message;
      set({ game });
    }
  },

  addChip: (value: number) => {
    const { selectedBet, game } = get();
    if (!game) return;
    
    const newBet = selectedBet + value;
    if (newBet <= game.balance && newBet <= 1000) {
      set({ selectedBet: newBet });
    }
  },

  clearBet: () => {
    set({ selectedBet: 0 });
  },

  hit: () => {
    const { game } = get();
    if (!game || game.game_state !== 'playing') return;
    game.hit();
    set({ game });
  },

  stand: () => {
    const { game } = get();
    if (!game || game.game_state !== 'playing') return;
    game.stand();
    set({ game });
  },

  double: () => {
    const { game } = get();
    if (!game || game.game_state !== 'playing') return;
    const [success, message] = game.double_down();
    if (!success) {
      game.message = message;
    }
    set({ game });
  },

  split: () => {
    const { game } = get();
    if (!game || game.game_state !== 'playing') return;
    const [success, message] = game.split();
    if (!success) {
      game.message = message;
    }
    set({ game });
  },

  surrender: () => {
    const { game } = get();
    if (!game || game.game_state !== 'playing') return;
    const [success, message] = game.surrender();
    if (!success) {
      game.message = message;
    }
    set({ game });
  },

  placeInsurance: (amount: number) => {
    const { game } = get();
    if (!game || game.game_state !== 'insurance') return;
    const [success, message] = game.place_insurance(amount);
    if (!success) {
      game.message = message;
    }
    set({ game });
  },

  skipInsurance: () => {
    const { game } = get();
    if (!game || game.game_state !== 'insurance') return;
    game.skip_insurance();
    set({ game });
  },

  continueGame: () => {
    const { game } = get();
    if (!game) return;
    game.continue_game();
    set({ game });
  },

  newGame: () => {
    const { game } = get();
    if (game) {
      game.new_game();
      set({ game, selectedBet: 0, lastBet: 0 });
    } else {
      const newGame = new BlackjackGame(1000);
      set({ game: newGame, selectedBet: 0, lastBet: 0 });
    }
  },

  setAvatar: (avatar: string) => {
    set({ currentAvatar: avatar });
  },

  getState: () => {
    const { game } = get();
    return game ? game.get_state() : null;
  },
}));
