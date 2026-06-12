import React, { useEffect, useRef } from 'react';

interface LevelUpModalProps {
  level: number;
  onClose: () => void;
}

function playHappySound() {
  try {
    const ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    const notes = [523.25, 659.25, 783.99];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.15);
      gain.gain.setValueAtTime(0.3, ctx.currentTime + i * 0.15);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.15 + 0.6);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + i * 0.15);
      osc.stop(ctx.currentTime + i * 0.15 + 0.6);
    });
  } catch { }
}

export const LevelUpModal: React.FC<LevelUpModalProps> = ({ level, onClose }) => {
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    playHappySound();
    timeoutRef.current = setTimeout(onClose, 4000);
    return () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative flex flex-col items-center"
        onClick={e => e.stopPropagation()}
      >
        <div className="absolute inset-0 rounded-full bg-gradient-to-b from-[#D97756]/30 to-transparent blur-3xl scale-150" />
        <img
          src={`/Insignia${level}.webp`}
          alt={`Insignia Nivel ${level}`}
          className="w-52 h-52 object-contain relative z-10 animate-scale-in drop-shadow-[0_0_40px_rgba(217,119,86,0.7)]"
        />
        <span className="text-lg font-display font-bold text-[#D97756] animate-fade-in drop-shadow-[0_0_12px_rgba(217,119,86,0.5)]" style={{ animationDelay: '0.2s', animationFillMode: 'both' }}>
          NIVEL {level} ALCANZADO
        </span>
        <span className="text-xs font-sans font-semibold text-[#F3EFE9]/80 tracking-widest uppercase animate-fade-in" style={{ animationDelay: '0.4s', animationFillMode: 'both' }}>
          Medalla obtenida
        </span>
      </div>
    </div>
  );
};
