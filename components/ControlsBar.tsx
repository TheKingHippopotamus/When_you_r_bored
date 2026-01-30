'use client';

import { useGameStore } from '@/lib/store/gameStore';

export default function ControlsBar() {
  const { game, hit, stand, double, split, surrender } = useGameStore();
  const gameState = game?.get_state() || null;

  const isPlaying = gameState?.gameState === 'playing';
  const canDouble = gameState?.canDouble || false;
  const canSplit = gameState?.canSplit || false;
  const canSurrender = gameState?.canSurrender || false;

  return (
    <div className="controls-bar">
      <button
        className="btn-action btn-hit"
        onClick={hit}
        disabled={!isPlaying}
      >
        <span className="btn-icon">👇</span> HIT
      </button>
      <button
        className="btn-action btn-stand"
        onClick={stand}
        disabled={!isPlaying}
      >
        <span className="btn-icon">✋</span> STAND
      </button>
      <button
        className="btn-action btn-double"
        onClick={double}
        disabled={!isPlaying || !canDouble}
      >
        <span className="btn-icon">2️⃣</span> DOUBLE
      </button>
      <button
        className="btn-action btn-split"
        onClick={split}
        disabled={!isPlaying || !canSplit}
      >
        <span className="btn-icon">✌️</span> SPLIT
      </button>
      <button
        className="btn-action btn-surrender"
        onClick={surrender}
        disabled={!isPlaying || !canSurrender}
      >
        <span className="btn-icon">🏳️</span> SURRENDER
      </button>
    </div>
  );
}
