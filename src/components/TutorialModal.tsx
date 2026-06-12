import { useState } from 'react';
import { Layers, BookOpen, Zap, Brain, ChevronRight } from 'lucide-react';

interface TutorialModalProps {
  onDismiss: () => void;
}

const STEPS = [
  {
    icon: Layers,
    title: "Cartas Semanales",
    desc: "Cada semana recibirás un mazo nuevo. Cada carta contiene una esencia fundamental y un dato curioso para expandir tu comprensión."
  },
  {
    icon: BookOpen,
    title: "Lee y Asimila",
    desc: "Lee cada carta con atención. Al terminar, se desbloqueará un desafío sináptico que pondrá a prueba tu memoria."
  },
  {
    icon: Zap,
    title: "Desafío Sináptico",
    desc: "Responde correctamente para ganar puntos, fortalecer disciplinas y subir de nivel. ¡La lógica es tu mejor herramienta!"
  },
  {
    icon: Brain,
    title: "Tu Córtex",
    desc: "En la pestaña Córtex podrás ver tu nivel actual, las insignias obtenidas y el progreso de tus disciplinas descubiertas."
  }
];

export const TutorialModal = ({ onDismiss }: TutorialModalProps) => {
  const [step, setStep] = useState(0);
  const currentStep = STEPS[step];
  const IconComponent = currentStep.icon;

  const handleNext = () => {
    if (step < STEPS.length - 1) {
      setStep(step + 1);
    } else {
      onDismiss();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm animate-fade-in p-4">
      <div
        className="bg-[#1E1C1A] border border-[#F3EFE9]/10 rounded-[32px] w-full max-w-[340px] shadow-2xl p-8 text-center flex flex-col items-center"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex space-x-2 mb-8">
          {STEPS.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all duration-300 ${i === step ? 'w-6 bg-[#D97756]' : 'w-1.5 bg-[#F3EFE9]/10'}`}
            />
          ))}
        </div>

        <div className="mb-6 bg-[#D97756]/5 p-4 rounded-2xl">
          <IconComponent size={32} className="text-[#D97756]" strokeWidth={1.5} />
        </div>

        <h2 className="text-xl font-bold text-[#F3EFE9] mb-3 font-display">
          {currentStep.title}
        </h2>

        <p className="text-sm text-[#F3EFE9]/60 leading-relaxed mb-10 h-[60px]">
          {currentStep.desc}
        </p>

        <button
          onClick={handleNext}
          className="w-full bg-[#F3EFE9] text-[#1E1C1A] font-bold text-xs tracking-[0.2em] py-4 rounded-xl transition-all hover:scale-[0.98] uppercase flex items-center justify-center gap-2"
        >
          {step === STEPS.length - 1 ? "Comenzar el viaje" : "Siguiente"}
          {step < STEPS.length - 1 && <ChevronRight size={14} />}
        </button>
      </div>
    </div>
  );
};