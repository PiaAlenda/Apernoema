import { Atom, Layers } from 'lucide-react';

interface NavBarProps {
  activeTab: 'deck' | 'cortex';
  setActiveTab: (tab: 'deck' | 'cortex') => void;
}

export const NavBar = ({ activeTab, setActiveTab }: NavBarProps) => (
  <nav className="pt-3 flex justify-around items-center select-none bg-transparent z-10">
    <button
      onClick={() => setActiveTab('deck')}
      className={`flex flex-col items-center space-y-0.5 text-[9px] font-sans uppercase tracking-widest transition-colors cursor-pointer ${
        activeTab === 'deck'
          ? 'text-[#D97756]'
          : 'text-[#F3EFE9]/40 hover:text-[#F3EFE9]/60'
      }`}
    >
      <Layers size={16} />
      <span>Mazo</span>
    </button>
    <button
      onClick={() => setActiveTab('cortex')}
      className={`flex flex-col items-center space-y-0.5 text-[9px] font-sans uppercase tracking-widest transition-colors cursor-pointer ${
        activeTab === 'cortex'
          ? 'text-[#D97756]'
          : 'text-[#F3EFE9]/40 hover:text-[#F3EFE9]/60'
      }`}
    >
      <Atom size={16} />
      <span>Córtex</span>
    </button>
  </nav>
);
