'use client';

import { useGameStore } from '@/lib/store/gameStore';
import Card from './Card';

export default function PlayerSection() {
  const { game, currentAvatar } = useGameStore();
  const gameState = game?.get_state() || null;

  if (!gameState) return null;

  const currentHand = gameState.playerHands[gameState.currentHandIndex] || gameState.playerHands[0];
  const playerValue = typeof currentHand.value === 'string' ? currentHand.value : currentHand.value;
  const numHands = gameState.numHands;

  const avatarNames: Record<string, string> = {
    'high-roller': 'High Roller',
    'lucky-lady': 'Lucky Lady',
    'card-shark': 'Card Shark',
    'beginner': 'Newbie'
  };

  return (
    <div className="player-section">
      <div className="player-cards">
        <h3>
          Your Hand{' '}
          {playerValue !== '?' && (
            <span className="player-value">
              ({playerValue})
              {numHands > 1 && ` [Hand ${gameState.currentHandIndex + 1}/${numHands}]`}
            </span>
          )}
        </h3>
        <div className="card-container">
          {currentHand.cards.map((card, index) => (
            <Card key={index} card={card} />
          ))}
        </div>
      </div>
      <div className="player-avatar">
        <div className="player-face">
          <svg className="avatar-svg player-svg" viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="player-glow" cx="50%" cy="40%">
                <stop offset="0%" stopColor="#4CAF50" stopOpacity="0.3"/>
                <stop offset="100%" stopColor="#4CAF50" stopOpacity="0"/>
              </radialGradient>
              <linearGradient id="player-face-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f5deb3"/>
                <stop offset="100%" stopColor="#d2a679"/>
              </linearGradient>
              <linearGradient id="sunglass-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#1a1a2e"/>
                <stop offset="50%" stopColor="#0f0f23"/>
                <stop offset="100%" stopColor="#1a1a2e"/>
              </linearGradient>
            </defs>
            <circle cx="60" cy="70" r="55" fill="url(#player-glow)"/>
            <path d="M25 100 Q60 80 95 100 L95 140 L25 140 Z" fill="#4a5568"/>
            <path d="M35 110 L40 115 M50 108 L55 113 M65 110 L70 115 M80 108 L85 113" stroke="#718096" strokeWidth="2"/>
            <path d="M30 100 Q60 90 90 100" stroke="#2d3748" strokeWidth="8" fill="none" strokeLinecap="round"/>
            <rect x="45" y="85" width="30" height="18" fill="url(#player-face-grad)"/>
            <ellipse cx="60" cy="65" rx="32" ry="38" fill="url(#player-face-grad)"/>
            <ellipse cx="28" cy="65" rx="7" ry="11" fill="url(#player-face-grad)"/>
            <ellipse cx="92" cy="65" rx="7" ry="11" fill="url(#player-face-grad)"/>
            <path d="M28 50 Q35 35 60 32 Q85 35 92 50 Q90 42 85 38 Q60 28 35 38 Q30 42 28 50" fill="#2d3748"/>
            <path d="M30 48 Q45 40 60 42 Q75 40 90 48" fill="#2d3748"/>
            <g className="sunglasses">
              <path d="M35 58 L52 58 L52 68 Q43 72 35 68 Z" fill="url(#sunglass-grad)" stroke="#d4af37" strokeWidth="1"/>
              <path d="M68 58 L85 58 L85 68 Q77 72 68 68 Z" fill="url(#sunglass-grad)" stroke="#d4af37" strokeWidth="1"/>
              <line x1="52" y1="62" x2="68" y2="62" stroke="#d4af37" strokeWidth="2"/>
              <line x1="35" y1="60" x2="28" y2="58" stroke="#d4af37" strokeWidth="2"/>
              <line x1="85" y1="60" x2="92" y2="58" stroke="#d4af37" strokeWidth="2"/>
              <path d="M38 60 L45 60 L42 65 Z" fill="#fff" opacity="0.3"/>
              <path d="M71 60 L78 60 L75 65 Z" fill="#fff" opacity="0.3"/>
            </g>
            <path d="M60 68 L57 75 L63 75 Z" fill="#c4956a"/>
            <path className="player-mouth" d="M48 85 Q60 88 72 82" stroke="#8b4513" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
            <ellipse cx="60" cy="90" rx="25" ry="12" fill="#4a5568" opacity="0.15"/>
            <path d="M45 95 Q60 105 75 95" stroke="#d4af37" strokeWidth="3" fill="none"/>
            <circle cx="60" cy="102" r="4" fill="#d4af37"/>
          </svg>
        </div>
        <div className="player-name">{avatarNames[currentAvatar] || 'High Roller'}</div>
        <div className="player-bet">Bet: ${gameState.currentBet}</div>
      </div>
    </div>
  );
}
