export const OnboardingHeader = () => (
  <div className="flex flex-col items-center max-w-sm mx-auto px-6 select-none">
    <div className="text-center space-y-3 mb-10">
      <h1 className="text-[44px] leading-none font-normal font-serif text-[#F3EFE9] tracking-tight">
        Apernoema
      </h1>
      <p className="text-[10px] tracking-[0.3em] font-bold text-[#D97756] font-display uppercase text-center pl-1 opacity-80">
        Basado en Arkeiron: La estructura original de las cosas
      </p>
    </div>

    <div className="space-y-8">
      <div className="space-y-6 text-center">
        <p className="text-[14px] text-[#F3EFE9]/70 leading-[1.8] font-light">
          Representa el instante preciso en que lo infinito (todo lo que aún no conocemos) se encuentra con nuestra
          capacidad de darle forma y sentido.
        </p>
        <p className="text-[14px] text-[#F3EFE9]/70 leading-[1.8] font-light italic border-l-2 border-[#D97756]/30 pl-4">
          Apernoema es un espacio para no perder la capacidad de asombrarnos. Es una forma de ordenar la estructura de las
          cosas, conectando los puntos de este viaje que llamamos <span className="text-[#D97756]">Arkeiron</span>.
        </p>
      </div>

      <div className="pt-8 border-t border-[#F3EFE9]/10 w-full text-center">
        <p className="text-[13px] text-[#F3EFE9]/50 italic font-light">
          Aprender es reencontrarse.
        </p>
      </div>
    </div>
  </div>
);
