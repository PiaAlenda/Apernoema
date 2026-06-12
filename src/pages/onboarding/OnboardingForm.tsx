import { useState } from 'react';

interface OnboardingFormProps {
  onSubmit: (name: string) => void;
}

export const OnboardingForm = ({ onSubmit }: OnboardingFormProps) => {
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) {
      setError(true);
      return;
    }
    onSubmit(inputValue.trim());
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 w-full">
      <div className="relative">
        <input
          type="text"
          placeholder="¿Cuál es tu nombre?"
          value={inputValue}
          onChange={(e) => {
            setInputValue(e.target.value);
            if (error) setError(false);
          }}
          className={`w-full py-3.5 px-4 rounded-xl bg-transparent border text-sm text-center font-sans tracking-wide text-[#F3EFE9] placeholder-[#F3EFE9]/25 focus:outline-none focus:ring-1 focus:ring-[#D97756] transition-all ${error ? 'border-rose-500/50' : 'border-[#F3EFE9]/10 focus:border-[#D97756]'
          }`}
        />
        {error && (
          <p className="text-[10px] text-rose-400 text-center mt-2 font-sans">
            Por favor, introduce tu nombre para iniciar la sinapsis.
          </p>
        )}
      </div>

      <button
        type="submit"
        className="w-full bg-[#D97756] hover:bg-[#e08565] text-[#1E1C1A] font-sans text-xs font-bold tracking-[0.2em] py-4 px-6 rounded-xl transition-colors active:scale-[0.99] cursor-pointer text-center uppercase focus:outline-none focus:ring-2 focus:ring-[#D97756] focus:ring-offset-2 focus:ring-offset-[#1E1C1A]"
      >
        Comenzar el Viaje
      </button>
    </form>
  );
};
