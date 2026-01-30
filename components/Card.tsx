'use client';

import { CardData } from '@/types/game';

interface CardProps {
  card: CardData;
  hidden?: boolean;
}

export default function Card({ card, hidden = false }: CardProps) {
  if (hidden) {
    return (
      <div className="card hidden">
        <div className="card-back"></div>
      </div>
    );
  }

  return (
    <div className={`card ${card.isRed ? 'red' : 'black'}`}>
      <div className="card-value">{card.rank}</div>
      <div className="card-suit">{card.suit}</div>
    </div>
  );
}
