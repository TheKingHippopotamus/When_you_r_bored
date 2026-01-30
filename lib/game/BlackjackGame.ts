import { Card } from './Card';
import { Shoe } from './Shoe';
import { Hand } from './Hand';
import { MIN_BET, MAX_BET, BLACKJACK_PAYOUT } from './Card';
import { GameState, GameStateData } from '@/types/game';

export class BlackjackGame {
  balance: number;
  shoe: Shoe;
  player_hands: Hand[];
  current_hand_index: number;
  dealer_hand: Hand;
  current_bet: number;
  game_state: GameState;
  insurance_bet: number;
  message: string;
  last_result: string;

  constructor(balance: number = 1000) {
    this.balance = balance;
    this.shoe = new Shoe();
    this.player_hands = [new Hand()];
    this.current_hand_index = 0;
    this.dealer_hand = new Hand();
    this.current_bet = 0;
    this.game_state = 'betting';
    this.insurance_bet = 0;
    this.message = '';
    this.last_result = '';
  }

  place_bet(amount: number): [boolean, string] {
    if (amount < MIN_BET) {
      return [false, `Minimum bet is $${MIN_BET}`];
    }
    if (amount > MAX_BET) {
      return [false, `Maximum bet is $${MAX_BET}`];
    }
    if (amount > this.balance) {
      return [false, 'Insufficient funds'];
    }

    this.current_bet = amount;
    this.player_hands[0].bet = amount;
    this.balance -= amount;
    this.last_result = '';
    return [true, 'Bet placed'];
  }

  deal_initial(): void {
    // Deal initial two cards to player and dealer
    this.player_hands[0].add_card(this.shoe.deal());
    this.dealer_hand.add_card(this.shoe.deal());
    this.player_hands[0].add_card(this.shoe.deal());
    this.dealer_hand.add_card(this.shoe.deal());

    // Check for dealer Ace (insurance opportunity)
    if (this.dealer_hand.cards[0].is_ace) {
      this.game_state = 'insurance';
      return;
    }

    // Check for player blackjack
    if (this.player_hands[0].is_blackjack) {
      this.game_state = 'dealer';
      this.play_dealer_turn();
      return;
    }

    this.game_state = 'playing';
  }

  place_insurance(amount: number): [boolean, string] {
    const max_insurance = Math.floor(this.current_bet / 2);
    if (amount > max_insurance) {
      return [false, `Maximum insurance is $${max_insurance}`];
    }
    if (amount > this.balance) {
      return [false, 'Insufficient funds'];
    }

    this.insurance_bet = amount;
    this.balance -= amount;

    // Check if dealer has blackjack
    if (this.dealer_hand.is_blackjack) {
      // Insurance pays 2:1
      this.balance += this.insurance_bet * 3; // Return bet + 2:1 payout
      this.game_state = 'finished';
      this.message = "Dealer has Blackjack! Insurance pays 2:1";
    } else {
      this.game_state = 'playing';
      this.message = "Dealer doesn't have Blackjack. Continue playing.";
    }

    return [true, 'Insurance placed'];
  }

  skip_insurance(): void {
    if (this.dealer_hand.is_blackjack) {
      this.game_state = 'finished';
      this.message = "Dealer has Blackjack! You lose your bet.";
    } else {
      this.game_state = 'playing';
      this.message = "Continue playing.";
    }
  }

  hit(): GameStateData {
    const current_hand = this.player_hands[this.current_hand_index];
    current_hand.add_card(this.shoe.deal());

    if (current_hand.is_bust) {
      // Move to next hand if split
      if (this.current_hand_index < this.player_hands.length - 1) {
        this.current_hand_index += 1;
        this.message = `Hand ${this.current_hand_index + 1}: Play this hand`;
      } else {
        // All hands busted or done
        if (this.player_hands.every(hand => hand.is_bust)) {
          this.game_state = 'finished';
          this.message = 'All hands busted!';
        } else {
          this.game_state = 'dealer';
          this.play_dealer_turn();
        }
      }
    }

    return this.get_state();
  }

  stand(): GameStateData {
    if (this.current_hand_index < this.player_hands.length - 1) {
      this.current_hand_index += 1;
      this.message = `Hand ${this.current_hand_index + 1}: Play this hand`;
    } else {
      this.game_state = 'dealer';
      this.play_dealer_turn();
    }

    return this.get_state();
  }

  double_down(): [boolean, string] {
    const current_hand = this.player_hands[this.current_hand_index];

    if (this.balance < current_hand.bet) {
      return [false, 'Insufficient funds to double'];
    }

    // Can only double on first two cards
    if (current_hand.cards.length !== 2) {
      return [false, 'Can only double on first two cards'];
    }

    this.balance -= current_hand.bet;
    current_hand.bet *= 2;
    current_hand.is_doubled = true;

    current_hand.add_card(this.shoe.deal());

    // Move to next hand or dealer
    if (this.current_hand_index < this.player_hands.length - 1) {
      this.current_hand_index += 1;
    } else {
      this.game_state = 'dealer';
      this.play_dealer_turn();
    }

    return [true, 'Doubled down'];
  }

  split(): [boolean, string] {
    const current_hand = this.player_hands[this.current_hand_index];

    if (!current_hand.is_pair) {
      return [false, 'Can only split pairs'];
    }

    if (this.balance < current_hand.bet) {
      return [false, 'Insufficient funds to split'];
    }

    // Create new hand
    const new_hand = new Hand();
    new_hand.bet = current_hand.bet;
    const card = current_hand.cards.pop();
    if (card) {
      new_hand.add_card(card);
    }

    this.balance -= current_hand.bet;

    // Deal new cards to both hands
    current_hand.add_card(this.shoe.deal());
    new_hand.add_card(this.shoe.deal());

    // Insert new hand after current
    this.player_hands.splice(this.current_hand_index + 1, 0, new_hand);

    this.message = `Hand split! Playing hand ${this.current_hand_index + 1}`;
    return [true, 'Hand split'];
  }

  surrender(): [boolean, string] {
    const current_hand = this.player_hands[this.current_hand_index];

    // Can only surrender on first two cards
    if (current_hand.cards.length !== 2) {
      return [false, 'Can only surrender on first two cards'];
    }

    // Return half the bet
    this.balance += Math.floor(current_hand.bet / 2);
    current_hand.is_surrendered = true;

    this.game_state = 'finished';
    this.message = 'Surrendered. Half bet returned.';
    return [true, 'Surrendered'];
  }

  play_dealer_turn(): void {
    this.game_state = 'dealer';

    // Dealer hits until 17 or higher (hits soft 17)
    while (this.dealer_hand.value < 17 || (this.dealer_hand.value === 17 && this.dealer_hand.is_soft)) {
      this.dealer_hand.add_card(this.shoe.deal());
    }

    this.determine_winner();
  }

  determine_winner(): void {
    const dealer_value = this.dealer_hand.value;
    const dealer_bust = this.dealer_hand.is_bust;
    const dealer_blackjack = this.dealer_hand.is_blackjack;

    const results: string[] = [];
    let total_win = 0;

    for (let i = 0; i < this.player_hands.length; i++) {
      const hand = this.player_hands[i];
      if (hand.is_surrendered) {
        results.push(`Hand ${i + 1}: Surrendered (-$${Math.floor(hand.bet / 2)})`);
        total_win -= Math.floor(hand.bet / 2);
        continue;
      }

      const player_value = hand.value;
      const player_bust = hand.is_bust;
      const player_blackjack = hand.is_blackjack;

      let result: string;
      if (player_bust) {
        result = `Hand ${i + 1}: Busted (-$${hand.bet})`;
        total_win -= hand.bet;
      } else if (dealer_bust) {
        const win_amount = hand.bet * 2;
        this.balance += win_amount;
        result = `Hand ${i + 1}: Win! (+$${hand.bet})`;
        total_win += hand.bet;
      } else if (player_blackjack && !dealer_blackjack) {
        // Blackjack pays 3:2
        const win_amount = hand.bet + Math.floor(hand.bet * BLACKJACK_PAYOUT);
        this.balance += win_amount;
        result = `Hand ${i + 1}: Blackjack! (+$${Math.floor(hand.bet * BLACKJACK_PAYOUT)})`;
        total_win += Math.floor(hand.bet * BLACKJACK_PAYOUT);
      } else if (dealer_blackjack && !player_blackjack) {
        result = `Hand ${i + 1}: Dealer Blackjack (-$${hand.bet})`;
        total_win -= hand.bet;
      } else if (player_value > dealer_value) {
        const win_amount = hand.bet * 2;
        this.balance += win_amount;
        result = `Hand ${i + 1}: Win! (+$${hand.bet})`;
        total_win += hand.bet;
      } else if (player_value < dealer_value) {
        result = `Hand ${i + 1}: Lose (-$${hand.bet})`;
        total_win -= hand.bet;
      } else {
        // Push - return bet
        this.balance += hand.bet;
        result = `Hand ${i + 1}: Push (bet returned)`;
      }

      results.push(result);
    }

    // Store results for display and auto-continue
    this.last_result = results.join(' | ');
    this.game_state = 'finished';

    if (total_win > 0) {
      this.message = `You won $${total_win}! ${this.last_result}`;
    } else if (total_win < 0) {
      this.message = `You lost $${Math.abs(total_win)}. ${this.last_result}`;
    } else {
      this.message = `Push! ${this.last_result}`;
    }

    // Auto-continue if player has enough money
    if (this.balance < MIN_BET) {
      this.game_state = 'gameover';
      this.message = "Game Over! You're broke! Refresh to start over with $1,000.";
    }
  }

  continue_game(): boolean {
    if (this.balance >= MIN_BET) {
      this.player_hands = [new Hand()];
      this.current_hand_index = 0;
      this.dealer_hand = new Hand();
      this.current_bet = 0;
      this.insurance_bet = 0;
      this.game_state = 'betting';
      this.message = `${this.last_result} - Place your bet!`;
      return true;
    }
    return false;
  }

  new_game(): void {
    this.balance = 1000;
    this.player_hands = [new Hand()];
    this.current_hand_index = 0;
    this.dealer_hand = new Hand();
    this.current_bet = 0;
    this.insurance_bet = 0;
    this.game_state = 'betting';
    this.message = 'Place your bet';
    this.last_result = '';
    this.shoe = new Shoe();
  }

  get_state(): GameStateData {
    const current_hand = this.player_hands[this.current_hand_index];
    const hide_first = !['dealer', 'finished', 'gameover'].includes(this.game_state);

    return {
      balance: this.balance,
      currentBet: this.current_bet,
      insuranceBet: this.insurance_bet,
      gameState: this.game_state,
      currentHandIndex: this.current_hand_index,
      numHands: this.player_hands.length,
      playerHands: this.player_hands.map(hand => hand.toJSON()),
      dealerHand: this.dealer_hand.toJSON(hide_first),
      message: this.message,
      lastResult: this.last_result,
      minBet: MIN_BET,
      maxBet: MAX_BET,
      canSplit: this.game_state === 'playing' ? current_hand.can_split() : false,
      canDouble: current_hand.cards.length === 2 && this.game_state === 'playing' && !current_hand.is_doubled,
      canSurrender: current_hand.cards.length === 2 && this.game_state === 'playing'
    };
  }
}
