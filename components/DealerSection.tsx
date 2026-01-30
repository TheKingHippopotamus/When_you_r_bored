'use client';

import { useGameStore } from '@/lib/store/gameStore';
import Card from './Card';

export default function DealerSection() {
  const { game } = useGameStore();
  const gameState = game?.get_state() || null;

  if (!gameState) return null;

  const dealerHand = gameState.dealerHand;
  const hideSecond = !['dealer', 'finished', 'gameover'].includes(gameState.gameState);
  const dealerValue = typeof dealerHand.value === 'string' ? dealerHand.value : dealerHand.value;

  return (
    <div className="dealer-section">
      <div className="dealer-avatar">
        <div className="dealer-face">
          <svg className="avatar-svg dealer-svg" viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="dealer-glow" cx="50%" cy="40%">
                <stop offset="0%" stopColor="#ffd700" stopOpacity="0.3"/>
                <stop offset="100%" stopColor="#ffd700" stopOpacity="0"/>
              </radialGradient>
              <linearGradient id="face-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffe4c4"/>
                <stop offset="100%" stopColor="#deb887"/>
              </linearGradient>
              <linearGradient id="hat-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#1a1a2e"/>
                <stop offset="100%" stopColor="#0f0f23"/>
              </linearGradient>
            </defs>
            <circle cx="60" cy="70" r="55" fill="url(#dealer-glow)"/>
            <path d="M30 100 Q60 85 90 100 L90 140 L30 140 Z" fill="#2c1810"/>
            <path d="M40 100 L60 120 L80 100" stroke="#d4af37" strokeWidth="2" fill="none"/>
            <path d="M45 100 L60 110 L75 100" fill="#fff"/>
            <path d="M50 105 L60 110 L70 105 L60 115 Z" fill="#dc143c"/>
            <rect x="45" y="85" width="30" height="20" fill="url(#face-grad)"/>
            <ellipse cx="60" cy="65" rx="35" ry="40" fill="url(#face-grad)"/>
            <ellipse cx="25" cy="65" rx="8" ry="12" fill="url(#face-grad)"/>
            <ellipse cx="95" cy="65" rx="8" ry="12" fill="url(#face-grad)"/>
            <path d="M30 45 Q40 35 60 35 Q80 35 90 45 Q88 40 85 38 Q60 30 35 38 Q32 40 30 45" fill="#4a3728"/>
            <ellipse className="dealer-eye" cx="48" cy="60" rx="6" ry="7" fill="#fff"/>
            <ellipse className="dealer-eye" cx="72" cy="60" rx="6" ry="7" fill="#fff"/>
            <circle className="dealer-pupil" cx="48" cy="60" r="3" fill="#1a1a2e"/>
            <circle className="dealer-pupil" cx="72" cy="60" r="3" fill="#1a1a2e"/>
            <circle cx="49" cy="58" r="1.5" fill="#fff"/>
            <circle cx="73" cy="58" r="1.5" fill="#fff"/>
            <path className="dealer-eyebrow" d="M40 52 Q48 50 55 52" stroke="#4a3728" strokeWidth="2" fill="none"/>
            <path className="dealer-eyebrow" d="M65 52 Q72 50 80 52" stroke="#4a3728" strokeWidth="2" fill="none"/>
            <path d="M60 65 L58 75 L62 75 Z" fill="#c4956a"/>
            <path className="dealer-mouth" d="M45 82 Q60 88 75 82" stroke="#8b4513" strokeWidth="2" fill="none" strokeLinecap="round"/>
            <path d="M48 78 Q60 82 72 78 Q70 75 60 76 Q50 75 48 78" fill="#4a3728"/>
            <rect x="35" y="5" width="50" height="35" rx="2" fill="url(#hat-grad)"/>
            <rect x="30" y="38" width="60" height="8" rx="2" fill="#1a1a2e"/>
            <rect x="30" y="38" width="60" height="3" rx="1" fill="#d4af37"/>
            <rect x="35" y="32" width="50" height="6" fill="#dc143c"/>
          </svg>
          <div className="dealer-hat-badge">DEALER</div>
        </div>
        <div className="dealer-name">Mr. Ace</div>
        <div className={`dealer-status ${gameState.gameState === 'dealer' ? 'dealing' : ''}`}>
          {gameState.gameState === 'betting' ? 'Waiting...' : 
           gameState.gameState === 'playing' ? 'Your turn' :
           gameState.gameState === 'dealer' ? 'Dealing...' :
           gameState.gameState === 'finished' ? 'Round over' : 'Game over'}
        </div>
      </div>
      <div className="dealer-cards">
        <h3>
          Dealer&apos;s Hand{' '}
          {dealerValue !== '?' && (
            <span className="dealer-value">({dealerValue})</span>
          )}
        </h3>
        <div className="card-container">
          {dealerHand.cards.map((card, index) => (
            <Card
              key={index}
              card={card}
              hidden={hideSecond && index === 1}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
