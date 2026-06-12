import { Brain } from 'lucide-react';

interface DeviceHeaderProps {
  onLogout: () => void;
}

export const DeviceHeader = ({ onLogout }: DeviceHeaderProps) => (
  <header className="grid grid-cols-3 items-center pb-3 border-b border-[#F3EFE9]/5 z-10 select-none w-full">
    <div />
    <div className="flex items-center justify-center space-x-2 whitespace-nowrap">
      <Brain className="w-5 h-5 text-[#D97756]" strokeWidth={2} />
      <h1 className="text-base font-normal font-serif text-[#D97756] tracking-wide mt-0.5">
        APERNOEMA
      </h1>
    </div>
    <div className="flex justify-end">
      <button
        type="button"
        onClick={onLogout}
        className="text-[9px] text-[#F3EFE9]/30 hover:text-[#D97756] hover:border-[#D97756]/30 transition-all py-1 px-2.5 rounded-lg border border-[#F3EFE9]/5 font-sans uppercase tracking-wider cursor-pointer"
      >
        Salir
      </button>
    </div>
  </header>
);
