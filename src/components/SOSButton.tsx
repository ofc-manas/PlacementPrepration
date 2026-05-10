import { useState } from 'react';

interface SOSButtonProps {
  onActivate: () => void;
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
}

export default function SOSButton({ onActivate, size = 'lg', disabled = false }: SOSButtonProps) {
  const [confirming, setConfirming] = useState(false);

  const sizeClasses = {
    sm: 'w-16 h-16 text-sm',
    md: 'w-24 h-24 text-base',
    lg: 'w-36 h-36 text-2xl',
  };

  function handleClick() {
    if (!confirming) {
      setConfirming(true);
      setTimeout(() => setConfirming(false), 3000);
    } else {
      setConfirming(false);
      onActivate();
    }
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <button
        onClick={handleClick}
        disabled={disabled}
        className={`${sizeClasses[size]} rounded-full bg-red-500 text-white font-bold flex items-center justify-center transition-all duration-200 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed ${
          confirming ? 'bg-red-600 animate-pulse-sos ring-4 ring-red-500/30' : 'hover:bg-red-600'
        }`}
      >
        {confirming ? 'TAP AGAIN' : 'SOS'}
      </button>
      {confirming && (
        <p className="text-sm text-red-400 animate-fade-in">Tap again to confirm emergency alert</p>
      )}
    </div>
  );
}
