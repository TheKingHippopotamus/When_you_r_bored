import { Card } from './Card';
import { HandData } from '@/types/game';

export class Hand {
  cards: Card[];
  bet: number;
  is_doubled: boolean;
  is_surrendered: boolean;

  constructor() {
    this.cards = [];
    this.bet = 0;
    this.is_doubled = false;
    this.is_surrendered = false;
  }

  add_card(card: Card): void {
    this.cards.push(card);
  }

  get value(): number {
    let total = this.cards.reduce((sum, card) => sum + card.value, 0);
    let aces = this.cards.filter(card => card.is_ace).length;

    // Adjust aces from 11 to 1 as needed
    while (total > 21 && aces > 0) {
      total -= 10;
      aces -= 1;
    }

    return total;
  }

  get is_soft(): boolean {
    let total = this.cards.reduce((sum, card) => sum + card.value, 0);
    let aces = this.cards.filter(card => card.is_ace).length;

    while (total > 21 && aces > 0) {
      total -= 10;
      aces -= 1;
    }

    return aces > 0 && total <= 21;
  }

  get is_blackjack(): boolean {
    return this.cards.length === 2 && this.value === 21;
  }

  get is_bust(): boolean {
    return this.value > 21;
  }

  get is_pair(): boolean {
    return this.cards.length === 2 && this.cards[0].rank === this.cards[1].rank;
  }

  can_split(): boolean {
    return this.is_pair && !this.is_doubled;
  }

  clear(): void {
    this.cards = [];
    this.bet = 0;
    this.is_doubled = false;
    this.is_surrendered = false;
  }

  toJSON(hide_first: boolean = false): HandData {
    return {
      cards: hide_first && this.cards.length > 0
        ? [this.cards[0].toJSON()]
        : this.cards.map(card => card.toJSON()),
      value: hide_first ? '?' : this.value,
      isSoft: hide_first ? false : this.is_soft,
      isBlackjack: hide_first ? false : this.is_blackjack,
      isBust: hide_first ? false : this.is_bust,
      bet: this.bet
    };
  }
}
