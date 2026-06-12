import { OnboardingHeader } from './onboarding/OnboardingHeader';
import { OnboardingForm } from './onboarding/OnboardingForm';

interface OnboardingProps {
  onStart: (name: string) => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onStart }) => (
  <div className="min-h-[100dvh] w-full flex flex-col justify-center items-center bg-[#1E1C1A] md:bg-[#121110] md:bg-[radial-gradient(rgba(243,239,233,0.05)_1px,transparent_1px)] md:bg-[length:20px_20px] md:p-4 selection:bg-[#D97756]/30">
    <div className="w-full h-[100dvh] md:w-[420px] md:h-[840px] flex flex-col justify-between py-12 px-6 md:rounded-[28px] border-0 md:border border-[#F3EFE9]/10 bg-[#1E1C1A] md:shadow-xl relative overflow-y-auto no-scrollbar">

      <div aria-hidden="true" />

      <OnboardingHeader />
      <OnboardingForm onSubmit={onStart} />

      <div aria-hidden="true" />

    </div>
  </div>
);