import { BrainCircuit, Code2, Sparkles } from 'lucide-react';
import { HeroChip, PROFILE } from '../data/profile';
import { usePortfolioStore } from '../store/usePortfolioStore';

function ChipIcon({ icon }: { icon: HeroChip['icon'] }) {
  if (icon === 'brain') return <BrainCircuit className="h-4 w-4 text-[#3b82ff]" />;
  if (icon === 'code') return <Code2 className="h-4 w-4 text-[#22d3ee]" />;
  return <Sparkles className="h-4 w-4 text-[#8b5cf6]" />;
}

export function HeroChipsSentence() {
  const setActivePage = usePortfolioStore((s) => s.setActivePage);
  const setActiveProjectIndex = usePortfolioStore((s) => s.setActiveProjectIndex);
  const { prefix, chips, connectors } = PROFILE.identity.heroSentence;

  return (
    <p className="text-base sm:text-lg lg:text-[19px] leading-[1.8] text-zinc-200 max-w-2xl">
      <span>{prefix}</span>
      {chips.map((chip, idx) => (
        <span key={chip.id}>
          <button
            type="button"
            data-magnetic
            onClick={() => {
              if (typeof chip.targetProjectIndex === 'number') {
                setActiveProjectIndex(chip.targetProjectIndex);
              }
              setActivePage(chip.targetPage);
            }}
            className="hero-chip"
          >
            <ChipIcon icon={chip.icon} />
            <span>{chip.label}</span>
          </button>
          <span>{connectors[idx]}</span>
        </span>
      ))}
    </p>
  );
}
