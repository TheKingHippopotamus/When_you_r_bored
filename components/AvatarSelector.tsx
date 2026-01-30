'use client';

import { useGameStore } from '@/lib/store/gameStore';

export default function AvatarSelector() {
  const { currentAvatar, setAvatar } = useGameStore();

  const avatars = [
    { id: 'high-roller', name: 'High Roller', color: '#4CAF50' },
    { id: 'lucky-lady', name: 'Lucky Lady', color: '#e91e63' },
    { id: 'card-shark', name: 'Card Shark', color: '#2196F3' },
    { id: 'beginner', name: 'Newbie', color: '#ff9800' }
  ];

  return (
    <div className="avatar-selector">
      <div className="avatar-selector-header">Choose Your Avatar</div>
      <div className="avatar-options">
        {avatars.map((avatar) => (
          <div
            key={avatar.id}
            className={`avatar-option ${currentAvatar === avatar.id ? 'active' : ''}`}
            onClick={() => setAvatar(avatar.id)}
          >
            <svg viewBox="0 0 80 80" className="avatar-thumb">
              <circle cx="40" cy="40" r="35" fill={avatar.color} opacity="0.2"/>
              <ellipse cx="40" cy="38" rx="20" ry="22" fill="#f5deb3"/>
            </svg>
            <span>{avatar.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
