import { Medal, Zap } from 'lucide-react';
import { getProfileImage } from './profileImage';
import { getLevelInfo } from '../../data/levelConfig';
import { getRank } from '../../data/rankConfig';
import { useGroupedDisciplines } from './useGroupedDisciplines';

interface CortexTabProps {
  disciplineProgress: Record<string, number>;
  level: number;
  totalCorrect: number;
}

export const CortexTab = ({ disciplineProgress, level, totalCorrect }: CortexTabProps) => {
  const rank = getRank(totalCorrect);
  const levelInfo = getLevelInfo(totalCorrect);
  const groupedDisciplines = useGroupedDisciplines(disciplineProgress);

  return (
    <div className="space-y-6 animate-fade-in pb-4 px-1">
      <div className="text-center pt-2">
        <h3 className="text-[9px] font-bold text-[#F3EFE9]/40 tracking-widest uppercase mb-2">
          Nivel del Personaje
        </h3>
        <div className="flex items-center justify-center space-x-3">
          <span className="text-4xl font-display font-bold text-[#F3EFE9] leading-none">
            {level}
          </span>
          <div className="text-left flex flex-col justify-center">
            <span className="text-sm font-semibold text-[#D97756] leading-none">
              {rank.name}
            </span>
            <span className="text-[8px] text-[#F3EFE9]/50 font-mono mt-1">
              {levelInfo.nextLevelAt !== null
                ? `${totalCorrect} / ${levelInfo.nextLevelAt} ACIERTOS`
                : `${totalCorrect} ACIERTOS — MÁXIMO`}
            </span>
          </div>
        </div>
        <div className="mt-4 relative h-1 w-full bg-[#151413] rounded-full border border-[#D97756]/20 overflow-hidden max-w-[180px] mx-auto">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#D97756] to-[#FF9E7D]"
            style={{ width: `${levelInfo.progressPercent}%` }}
          />
        </div>
      </div>

      <div className="bg-[#262421] rounded-[24px] p-6 relative flex justify-center items-center shadow-lg border border-[#F3EFE9]/5">
        <div className="absolute top-4 right-4 w-6 h-6 bg-[#D97756] rounded-full flex items-center justify-center shadow-md">
          <Zap size={12} className="text-white" />
        </div>
        <div className="w-28 h-28 rounded-full overflow-hidden border-2 border-[#D97756]/30 shadow-lg relative">
          <img
            src={getProfileImage(level)}
            alt="Perfil"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-[#F3EFE9]">
          Disciplinas Descubiertas
        </h3>
        <div className="space-y-2">
          {Object.entries(groupedDisciplines).map(([name, data], i) => (
            <div
              key={i}
              className="bg-[#262421] border border-[#F3EFE9]/5 rounded-xl p-3 flex items-center space-x-4"
            >
              <div className="w-10 h-10 rounded-lg bg-[#1E1C1A] border border-[#F3EFE9]/10 flex justify-center items-center flex-shrink-0">
                <data.Icon size={20} className="text-[#D97756]" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-end mb-2">
                  <span className="text-xs font-semibold text-[#F3EFE9] truncate">
                    {name}
                  </span>
                  <span className="text-[9px] font-mono text-[#F3EFE9]/60">
                    Nivel {data.level}
                  </span>
                </div>
                <div className="h-1 w-full bg-[#151413] rounded-full overflow-hidden border border-[#D97756]/10">
                  <div
                    className="h-full bg-gradient-to-r from-[#D97756] to-[#FF9E7D]"
                    style={{ width: `${Math.min(data.level * 10, 100)}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
          {Object.keys(groupedDisciplines).length === 0 && (
            <p className="text-xs text-[#F3EFE9]/40 text-center italic py-4">
              Aún no has descubierto disciplinas.
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mt-4">
        <div className="col-span-2 bg-[#262421] border border-[#F3EFE9]/5 rounded-xl py-4 flex flex-col justify-center items-center">
          <Medal size={24} className="text-[#D97756] mb-1.5" strokeWidth={1.5} />
          <span className="text-3xl font-display font-bold text-[#F3EFE9] leading-none">
            {Math.floor(totalCorrect / 5)}
          </span>
          <span className="text-[8px] font-bold text-[#F3EFE9]/40 tracking-widest uppercase mt-2">
            Medallas obtenidas
          </span>
        </div>
      </div>
    </div>
  );
};
