'use client';

interface ChipProps {
  value: number;
  onClick: () => void;
  disabled?: boolean;
}

export default function Chip({ value, onClick, disabled = false }: ChipProps) {
  return (
    <button
      className={`chip chip-${value}`}
      onClick={onClick}
      disabled={disabled}
      data-value={value}
    >
      ${value}
    </button>
  );
}
