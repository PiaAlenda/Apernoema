import React from 'react';

interface CatAvatarProps {
  size?: number;
}

export const BionicCatAvatar: React.FC<CatAvatarProps> = ({ size = 56 }) => (
  <svg viewBox="0 0 120 120" width={size} height={size}>
    <defs>
      <radialGradient id="catBg" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#2a2522" />
        <stop offset="85%" stopColor="#1a1816" />
        <stop offset="100%" stopColor="#151413" />
      </radialGradient>
      <radialGradient id="eyeGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.9" />
        <stop offset="40%" stopColor="#D97756" />
        <stop offset="100%" stopColor="#D97756" stopOpacity="0" />
      </radialGradient>
      <filter id="neonGlow">
        <feGaussianBlur stdDeviation="2" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>

    <circle cx="60" cy="60" r="58" fill="url(#catBg)" stroke="#D97756" strokeWidth="2" />
    <circle cx="60" cy="60" r="55" fill="none" stroke="#D97756" strokeWidth="0.5" opacity="0.3" />

    <g opacity="0.25">
      <line x1="60" y1="18" x2="48" y2="4" stroke="#D97756" strokeWidth="0.8" />
      <line x1="60" y1="18" x2="72" y2="4" stroke="#D97756" strokeWidth="0.8" />
      <line x1="60" y1="18" x2="60" y2="0" stroke="#D97756" strokeWidth="1" />
      <line x1="60" y1="18" x2="42" y2="8" stroke="#D97756" strokeWidth="0.5" />
      <line x1="60" y1="18" x2="78" y2="8" stroke="#D97756" strokeWidth="0.5" />
      <ellipse cx="60" cy="6" rx="14" ry="4" fill="#D97756" opacity="0.15" />
    </g>

    <path d="M28 42 L16 12 L42 30" fill="#2a2522" stroke="#D97756" strokeWidth="1" opacity="0.6" />
    <path d="M92 42 L104 12 L78 30" fill="#2a2522" stroke="#D97756" strokeWidth="1" opacity="0.6" />
    <path d="M30 38 L22 18 L40 32" fill="#1a1816" opacity="0.5" />
    <path d="M90 38 L98 18 L80 32" fill="#1a1816" opacity="0.5" />
    <ellipse cx="60" cy="58" rx="30" ry="32" fill="#2a2522" />
    <ellipse cx="60" cy="50" rx="22" ry="18" fill="#332d2a" opacity="0.3" />
    <path d="M36 52 Q40 50 44 52" stroke="#3a3330" strokeWidth="0.5" fill="none" opacity="0.4" />
    <path d="M76 52 Q80 50 84 52" stroke="#3a3330" strokeWidth="0.5" fill="none" opacity="0.4" />
    <path d="M44 68 Q50 70 60 68 Q70 70 76 68" stroke="#3a3330" strokeWidth="0.5" fill="none" opacity="0.3" />
    <ellipse cx="45" cy="52" rx="10" ry="8" fill="#1a1816" />
    <ellipse cx="75" cy="52" rx="10" ry="8" fill="#1a1816" />
    <circle cx="45" cy="52" r="5" fill="#D97756" filter="url(#neonGlow)" />
    <circle cx="75" cy="52" r="5" fill="#D97756" filter="url(#neonGlow)" />
    <circle cx="45" cy="52" r="2.5" fill="#fff" opacity="0.9" />
    <circle cx="75" cy="52" r="2.5" fill="#fff" opacity="0.9" />
    <circle cx="45" cy="52" r="10" fill="url(#eyeGlow)" opacity="0.3" />
    <circle cx="75" cy="52" r="10" fill="url(#eyeGlow)" opacity="0.3" />
    <path d="M57 62 L63 62 L60 66" fill="#D97756" opacity="0.4" />
    <path d="M54 68 Q60 72 66 68" stroke="#D97756" strokeWidth="0.5" fill="none" opacity="0.3" />
    <line x1="40" y1="58" x2="18" y2="54" stroke="#D97756" strokeWidth="0.3" opacity="0.2" />
    <line x1="40" y1="60" x2="16" y2="62" stroke="#D97756" strokeWidth="0.3" opacity="0.2" />
    <line x1="80" y1="58" x2="102" y2="54" stroke="#D97756" strokeWidth="0.3" opacity="0.2" />
    <line x1="80" y1="60" x2="104" y2="62" stroke="#D97756" strokeWidth="0.3" opacity="0.2" />
    <rect x="55" y="22" width="10" height="8" rx="2" fill="#1a1816" stroke="#D97756" strokeWidth="0.8" />
    <rect x="57" y="24" width="6" height="4" rx="1" fill="#D97756" opacity="0.6" />
    <rect x="55" y="22" width="10" height="8" rx="2" fill="none" stroke="#D97756" strokeWidth="2" opacity="0.3" filter="url(#neonGlow)" />
    <line x1="42" y1="32" x2="48" y2="28" stroke="#D97756" strokeWidth="0.5" opacity="0.3" />
    <line x1="78" y1="32" x2="72" y2="28" stroke="#D97756" strokeWidth="0.5" opacity="0.3" />
  </svg>
);

interface MedalProps {
  size?: number;
}

export const CatSkullMedal: React.FC<MedalProps> = ({ size = 40 }) => (
  <svg viewBox="0 0 60 60" width={size} height={size}>
    <defs>
      <radialGradient id="medalBg" cx="50%" cy="45%" r="55%">
        <stop offset="0%" stopColor="#fcd34d" />
        <stop offset="50%" stopColor="#f59e0b" />
        <stop offset="100%" stopColor="#b45309" />
      </radialGradient>
      <filter id="goldGlow">
        <feGaussianBlur stdDeviation="1.5" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>

    <circle cx="30" cy="30" r="29" fill="url(#medalBg)" stroke="#fbbf24" strokeWidth="1.5" />
    <circle cx="30" cy="30" r="26" fill="none" stroke="#fef3c7" strokeWidth="0.6" opacity="0.4" />
    <circle cx="30" cy="30" r="29" fill="none" stroke="#fbbf24" strokeWidth="2" opacity="0.4" filter="url(#goldGlow)" />
    <circle cx="30" cy="4" r="4" fill="#f59e0b" stroke="#fbbf24" strokeWidth="0.8" />
    <circle cx="30" cy="32" r="18" fill="#1a1816" opacity="0.85" />
    <ellipse cx="30" cy="34" rx="12" ry="13" fill="#2a2522" />
    <ellipse cx="23" cy="30" rx="4" ry="4.5" fill="#1a1816" />
    <ellipse cx="37" cy="30" rx="4" ry="4.5" fill="#1a1816" />
    <circle cx="23" cy="30" r="2" fill="#D97756" filter="url(#goldGlow)" />
    <circle cx="37" cy="30" r="2" fill="#D97756" filter="url(#goldGlow)" />
    <path d="M28 36 L32 36 L30 38.5" fill="#1a1816" />
    <line x1="26" y1="41" x2="26" y2="44" stroke="#fef3c7" strokeWidth="1" opacity="0.4" />
    <line x1="30" y1="41" x2="30" y2="44" stroke="#fef3c7" strokeWidth="1" opacity="0.4" />
    <line x1="34" y1="41" x2="34" y2="44" stroke="#fef3c7" strokeWidth="1" opacity="0.4" />
    <path d="M18 28 L14 22 L22 26" fill="none" stroke="#fbbf24" strokeWidth="0.8" opacity="0.5" />
    <path d="M42 28 L46 22 L38 26" fill="none" stroke="#fbbf24" strokeWidth="0.8" opacity="0.5" />
    <line x1="14" y1="34" x2="19" y2="34" stroke="#fbbf24" strokeWidth="0.6" opacity="0.5" />
    <line x1="41" y1="34" x2="46" y2="34" stroke="#fbbf24" strokeWidth="0.6" opacity="0.5" />
    <line x1="15" y1="38" x2="18" y2="38" stroke="#fbbf24" strokeWidth="0.4" opacity="0.3" />
    <line x1="42" y1="38" x2="45" y2="38" stroke="#fbbf24" strokeWidth="0.4" opacity="0.3" />
    <circle cx="14" cy="34" r="1" fill="#fbbf24" opacity="0.6" />
    <circle cx="46" cy="34" r="1" fill="#fbbf24" opacity="0.6" />
  </svg>
);
