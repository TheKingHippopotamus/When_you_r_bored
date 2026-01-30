import { CardData } from '@/types/game';

export const NUM_DECKS = 6;
export const BLACKJACK_PAYOUT = 1.5;
export const MIN_BET = 10;
export const MAX_BET = 1000;

export class Card {
  suit: string;
  rank: string;

  constructor(suit: string, rank: string) {
    this.suit = suit;
    this.rank = rank;
  }

  get value(): number {
    if (['J', 'Q', 'K'].includes(this.rank)) {
      return 10;
    } else if (this.rank === 'A') {
      return 11;
    } else {
      return parseInt(this.rank);
    }
  }

  get is_ace(): boolean {
    return this.rank === 'A';
  }

  toJSON(): CardData {
    return {
      suit: this.suit,
      rank: this.rank,
      value: this.value,
      isRed: ['♥', '♦'].includes(this.suit)
    };
  }

  toString(): string {
    return `${this.rank}${this.suit}`;
  }
}
