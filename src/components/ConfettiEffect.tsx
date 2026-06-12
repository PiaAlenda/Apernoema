import React, { useEffect, useState } from 'react';

const COLORS = ['#D97756', '#F3EFE9', '#34D399', '#FBBF24', '#60A5FA', '#C084FC'];

interface Particle {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
}

interface ConfettiEffectProps {
  active: boolean;
}

export const ConfettiEffect: React.FC<ConfettiEffectProps> = ({ active }) => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    if (!active) {
      setParticles([]);
      return;
    }

    const newParticles: Particle[] = Array.from({ length: 24 }, (_, i) => ({
      id: i,
      x: 35 + Math.random() * 30,
      y: 30 + Math.random() * 20,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      size: Math.random() * 6 + 4,
    }));
    setParticles(newParticles);

    const timer = setTimeout(() => setParticles([]), 2000);
    return () => clearTimeout(timer);
  }, [active]);

  if (particles.length === 0) return null;

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-50">
      {particles.map(p => (
        <div
          key={p.id}
          className="absolute rounded-full animate-particle-fly"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            animationDelay: `${(p.id % 8) * 0.08}s`,
            animationDuration: `${0.8 + (p.id % 5) * 0.15}s`,
          }}
        />
      ))}
    </div>
  );
};
