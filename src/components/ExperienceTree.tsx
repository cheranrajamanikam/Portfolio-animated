import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { computeDuration, formatExperienceFooter, PROFILE } from '../data/profile';
import { usePortfolioStore } from '../store/usePortfolioStore';

export function ExperienceTree() {
  const expandedId = usePortfolioStore((s) => s.expandedExperienceId);
  const toggleExperience = usePortfolioStore((s) => s.toggleExperience);
  const setActivePage = usePortfolioStore((s) => s.setActivePage);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const items = PROFILE.experience;
  const footerText = formatExperienceFooter(items, PROFILE.identity.buildingSince);

  return (
    <div className="w-full max-w-2xl glass-panel rounded-2xl p-4 sm:p-5 font-mono text-xs sm:text-[13px] select-none border border-white/10">
      <div className="flex items-center justify-between mb-2">
        <span className="text-zinc-400">~/experience</span>
        <button
          type="button"
          onClick={() => setActivePage('experience')}
          className="inline-flex items-center gap-1 text-[11px] text-[#22d3ee] hover:text-white transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#22d3ee] rounded px-1"
        >
          <span>full timeline</span>
          <ArrowRight className="h-3 w-3" />
        </button>
      </div>

      <ul className="space-y-1.5">
        {items.map((exp, idx) => {
          const isLast = idx === items.length - 1;
          const isOpen = expandedId === exp.id;
          const isHovered = hoveredId === exp.id;
          const branchPrefix = isLast ? '└──' : '├──';
          const railPrefix = isLast ? '   ' : '│  ';
          const duration = computeDuration(exp.startDate, exp.endDate);

          return (
            <li key={exp.id} className="leading-relaxed">
              <button
                type="button"
                onClick={() => toggleExperience(exp.id)}
                onMouseEnter={() => setHoveredId(exp.id)}
                onMouseLeave={() => setHoveredId(null)}
                aria-expanded={isOpen}
                className="group w-full text-left flex items-center gap-1.5 py-1 rounded transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#3b82ff]"
              >
                <span className="text-zinc-500">{branchPrefix}</span>
                <span
                  className={`transition-colors ${
                    isOpen || isHovered ? 'text-white font-medium' : 'text-zinc-200'
                  }`}
                >
                  {exp.folder}
                </span>
                <span className="text-zinc-400 text-[11px] ml-1 truncate">
                  {exp.role}
                </span>
                {isHovered && !isOpen && (
                  <span className="text-[#3b82ff] text-[11px] ml-0.5">|→</span>
                )}
                <span className="ml-auto text-zinc-400 transition-transform duration-200 pl-2">
                  <span className={`inline-block transition-transform duration-200 ${isOpen ? 'rotate-45 text-[#22d3ee]' : ''}`}>
                    +
                  </span>
                </span>
              </button>

              <div
                className={`grid transition-all duration-300 ease-out ${
                  isOpen ? 'grid-rows-[1fr] opacity-100 mt-1 mb-2' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="flex">
                    <span className="text-zinc-600 whitespace-pre select-none">{railPrefix} </span>
                    <div className="pl-3 border-l border-zinc-700 space-y-1 py-0.5">
                      <div className="text-zinc-100 font-medium">
                        {exp.company}{' '}
                        <span className="text-zinc-400 font-normal">· {exp.location}</span>
                      </div>
                      <div className="text-zinc-300 text-[11px] sm:text-xs">
                        {exp.displayRange} <span className="text-[#22d3ee]">· {duration}</span>
                      </div>
                      <p className="text-zinc-300 font-sans text-xs sm:text-[13px] leading-relaxed pt-0.5">
                        {exp.summary}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="mt-3 pt-2.5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2 text-[11px] text-zinc-400">
        <span>{footerText}</span>
        <span className="text-zinc-300">{PROFILE.identity.tagline}</span>
      </div>
    </div>
  );
}
