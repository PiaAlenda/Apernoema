import React from 'react';
import { Bot, Bomb, CircleHelp, Dumbbell } from 'lucide-react';
export type CharacterState = 'idle' | 'thinking' | 'correct' | 'wrong';

interface CharacterProps {
  userName: string;
  state: CharacterState;
  energy: number;
  level: number;
  message?: string;
}

const stateConfig: Record<CharacterState, { Icon: React.ElementType; animation: string }> = {
  idle: { Icon: Bot, animation: 'animate-float' },
  thinking: { Icon: CircleHelp, animation: 'animate-pulse' },
  correct: { Icon: Dumbbell, animation: 'animate-bounce' },
  wrong: { Icon: Bomb, animation: 'animate-shake' },
};

export const Character: React.FC<CharacterProps> = ({
  userName,
  state,
  energy,
  level,
  message
}) => {
  const { Icon, animation } = stateConfig[state] ?? stateConfig.idle;
  const xpPercentage = Math.min(Math.max(energy % 100, 0), 100);

  return (
    <div className="w-full max-w-sm mx-auto p-2 select-none">
      {message && (
        <div className="mb-3 relative bg-[#262421] py-2 px-3 rounded-xl text-[11px] text-[#F3EFE9]/80 font-sans text-center shadow border border-[#F3EFE9]/5 animate-fade-in">
          {message}
          <div className="absolute bottom-[-5px] left-8 w-2.5 h-2.5 bg-[#262421] border-r border-b border-[#F3EFE9]/5 rotate-45"></div>
        </div>
      )}

      <div className="flex items-center space-x-4">
        <div className="flex-shrink-0 w-16 h-16 rounded-full bg-[#262421] border border-[#F3EFE9]/10 flex items-center justify-center shadow-lg">
          <span className={`${animation} select-none`}>
            <Icon size={28} className="text-[#F3EFE9]" />
          </span>
        </div>

        <div className="flex-1 space-y-1.5">
          <div className="flex justify-between items-end">
            <span className="text-xs font-semibold text-[#F3EFE9] tracking-wide font-sans">
              {userName}
            </span>
            <span className="text-[10px] text-[#D97756] font-display font-bold uppercase tracking-wider">
              Nivel {level}
            </span>
          </div>

          <div className="h-1.5 w-full bg-[#262421] rounded-full overflow-hidden border border-[#F3EFE9]/5">
            <div
              className="h-full bg-[#D97756] rounded-full transition-all duration-500"
              style={{ width: `${xpPercentage}%` }}
            ></div>
          </div>

          <div className="text-[10px] text-[#F3EFE9]/60 font-mono tracking-wide">
            Masa Cognitiva: {energy.toLocaleString()} MC
          </div>
        </div>
      </div>
    </div>
  );
};
