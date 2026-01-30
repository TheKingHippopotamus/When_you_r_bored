'use client';

import { useGameStore } from '@/lib/store/gameStore';
import Chip from './Chip';

export default function BettingBar() {
  const { selectedBet, game, addChip, clearBet, placeBet } = useGameStore();
  const gameState = game?.get_state() || null;

  const canPlaceBet = gameState?.gameState === 'betting' && selectedBet > 0;
  const balance = gameState?.balance || 0;
  const minBet = gameState?.minBet || 10;

  const handlePlaceBet = () => {
    if (selectedBet >= minBet && selectedBet <= balance) {
      placeBet(selectedBet);
    }
  };

  const chipValues = [10, 25, 50, 100, 500];

  return (
    <div className="betting-bar">
      <div className="chip-selection">
        <div className="bet-info">Select Chips:</div>
        {chipValues.map((value) => (
          <Chip
            key={value}
            value={value}
            onClick={() => addChip(value)}
            disabled={gameState?.gameState !== 'betting' || balance < value}
          />
        ))}
      </div>
      <div className="bet-actions">
        <div className="current-bet-display">
          <span>Current Bet:</span>
          <span>${selectedBet}</span>
        </div>
        <div className="bet-buttons">
          <button className="btn-clear" onClick={clearBet} disabled={selectedBet === 0}>
            Clear
          </button>
          <button
            className="btn-bet"
            onClick={handlePlaceBet}
            disabled={!canPlaceBet || selectedBet < minBet || selectedBet > balance}
          >
            DEAL
          </button>
        </div>
      </div>
    </div>
  );
}
