export interface CardData {
  suit: string;
  rank: string;
  value: number;
  isRed: boolean;
}

export interface HandData {
  cards: CardData[];
  value: number | string;
  isSoft: boolean;
  isBlackjack: boolean;
  isBust: boolean;
  bet: number;
}

export type GameState = 'betting' | 'playing' | 'dealer' | 'finished' | 'gameover' | 'insurance';

export interface GameStateData {
  balance: number;
  currentBet: number;
  insuranceBet: number;
  gameState: GameState;
  currentHandIndex: number;
  numHands: number;
  playerHands: HandData[];
  dealerHand: HandData;
  message: string;
  lastResult: string;
  minBet: number;
  maxBet: number;
  canSplit: boolean;
  canDouble: boolean;
  canSurrender: boolean;
}
