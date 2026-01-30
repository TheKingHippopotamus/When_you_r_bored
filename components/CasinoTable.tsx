'use client';

import { useEffect } from 'react';
import { useGameStore } from '@/lib/store/gameStore';
import BettingBar from './BettingBar';
import DealerSection from './DealerSection';
import PlayerSection from './PlayerSection';
import ControlsBar from './ControlsBar';
import AvatarSelector from './AvatarSelector';

export default function CasinoTable() {
  const { game, initGame, continueGame, getState } = useGameStore();
  const gameState = getState();

  useEffect(() => {
    if (!game) {
      initGame();
    }
  }, [game, initGame]);

  useEffect(() => {
    if (gameState?.gameState === 'finished' && gameState.balance >= gameState.minBet) {
      const timer = setTimeout(() => {
        continueGame();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [gameState, continueGame]);

  return (
    <div className="casino-table">
      <header className="casino-header">
        <div className="logo">♠ BLACKJACK CASINO ♥</div>
        <div className="balance-display">
          <span className="chip-icon">🎰</span>
          <span className="balance">
            ${gameState?.balance.toLocaleString() || '1,000'}
          </span>
        </div>
      </header>

      <BettingBar />

      <div className="game-arena">
        <DealerSection />
        <div className="center-info">
          <div className="message">
            {gameState?.message || 'Click chips to place your bet!'}
          </div>
          {gameState?.lastResult && (
            <div className="last-result">{gameState.lastResult}</div>
          )}
          <div className="deck-visual">
            <div className="deck-stack"></div>
            <span>6 Decks</span>
          </div>
        </div>
        <PlayerSection />
      </div>

      <ControlsBar />
      <AvatarSelector />

      <footer className="rules-footer">
        <div className="rule-item">Dealer hits on soft 17</div>
        <div className="rule-item">Blackjack pays 3:2</div>
        <div className="rule-item">6 decks, reshuffle at 50%</div>
        <div className="rule-item">Double on any 2 cards</div>
        <div className="rule-item">Split up to 3 hands</div>
      </footer>
    </div>
  );
}
