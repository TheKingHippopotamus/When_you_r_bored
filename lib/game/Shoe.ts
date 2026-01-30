import { Card } from './Card';
import { NUM_DECKS } from './Card';

export class Shoe {
  num_decks: number;
  cards: Card[];

  constructor(num_decks: number = NUM_DECKS) {
    this.num_decks = num_decks;
    this.cards = [];
    this.create_shoe();
  }

  create_shoe(): void {
    const suits = ['♠', '♥', '♦', '♣'];
    const ranks = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];

    this.cards = [];
    for (let i = 0; i < this.num_decks; i++) {
      for (const suit of suits) {
        for (const rank of ranks) {
          this.cards.push(new Card(suit, rank));
        }
      }
    }

    this.shuffle();
  }

  shuffle(): void {
    // Fisher-Yates shuffle
    for (let i = this.cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.cards[i], this.cards[j]] = [this.cards[j], this.cards[i]];
    }
    // Burn a card (casino tradition)
    if (this.cards.length > 0) {
      this.cards.pop();
    }
  }

  deal(): Card {
    if (this.cards.length < 20) {
      // Reshuffle when running low
      this.create_shoe();
    }
    const card = this.cards.pop();
    if (!card) {
      throw new Error('No cards left in shoe');
    }
    return card;
  }
}
