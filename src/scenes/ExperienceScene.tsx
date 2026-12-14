import { Briefcase, Calendar, FileText, MapPin } from 'lucide-react';
import {
  computeDuration,
  formatExperienceFooter,
  isTodoPlaceholder,
  PROFILE,
} from '../data/profile';
import { usePortfolioStore } from '../store/usePortfolioStore';

export function ExperienceScene() {
  const setResumeModalOpen = usePortfolioStore((s) => s.setResumeModalOpen);
  const setFreelanceModalOpen = usePortfolioStore((s) => s.setFreelanceModalOpen);

  const items = PROFILE.experience;
  const footerText = formatExperienceFooter(items, PROFILE.identity.buildingSince);

  return (
    <section
      aria-label="Experience and Internships"
      className="relative h-full w-full flex flex-col items-center justify-start lg:justify-center px-5 sm:px-8 lg:px-36 xl:px-40 pb-28 sm:pb-24 pt-20 overflow-y-auto overflow-x-hidden custom-scroll touch-pan-y"
    >
      <div className="relative z-20 w-full max-w-[1520px] space-y-6 my-auto">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="font-mono text-xs text-[#22d3ee] mb-1">~/experience</div>
            <h2 className="font-display text-[clamp(1.75rem,2.6vw,2.6rem)] font-bold tracking-tight text-white">
              Internships &amp; Independent Research
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setResumeModalOpen(true)}
              className="glass-pill inline-flex items-center gap-2 px-3.5 py-2 rounded-xl font-mono text-xs text-zinc-200 hover:text-white hover:border-[#3b82ff]/55 transition-all"
            >
              <FileText className="h-3.5 w-3.5 text-[#3b82ff]" />
              <span>view resume</span>
            </button>
            {PROFILE.identity.openToFreelance && (
              <button
                type="button"
                onClick={() => setFreelanceModalOpen(true)}
                className="glass-pill inline-flex items-center gap-2 px-3.5 py-2 rounded-xl font-mono text-xs text-emerald-200 border-emerald-400/35 hover:border-emerald-300/75 hover:text-white transition-all"
              >
                <Briefcase className="h-3.5 w-3.5 text-emerald-400" />
                <span>freelance services</span>
              </button>
            )}
          </div>
        </div>

        {/* Expanded Experience Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
          {items.map((exp, idx) => {
            const duration = computeDuration(exp.startDate, exp.endDate);
            const hasRealMetric = exp.impactMetric && !isTodoPlaceholder(exp.impactMetric);

            return (
              <article
                key={exp.id}
                className={`glass-panel rounded-3xl p-6 flex flex-col justify-between gap-5 border transition-all hover:-translate-y-1 ${
                  idx === 0
                    ? 'border-[#3b82ff]/40 hover:border-[#3b82ff]/70'
                    : idx === 1
                    ? 'border-[#22d3ee]/30 hover:border-[#22d3ee]/60'
                    : 'border-[#8b5cf6]/35 hover:border-[#8b5cf6]/65'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 font-mono text-xs">
                    <span className="text-[#22d3ee]">{exp.folder}</span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/10 text-zinc-300">
                      <MapPin className="h-3 w-3 text-zinc-400" />
                      {exp.location}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-xl font-semibold text-white">
                      {exp.company}
                    </h3>
                    <div className="text-sm font-medium text-[#93c5fd] mt-0.5">{exp.role}</div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-zinc-300">
                    <Calendar className="h-3.5 w-3.5 text-zinc-400" />
                    <span>{exp.displayRange}</span>
                    <span className="px-2 py-0.5 rounded-full bg-[#22d3ee]/15 border border-[#22d3ee]/30 text-[#67e8f9]">
                      {duration}
                    </span>
                  </div>

                  <p className="text-sm text-zinc-200 leading-relaxed">{exp.summary}</p>

                  {hasRealMetric && (
                    <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/30 px-3.5 py-2 font-mono text-xs text-emerald-200">
                      {exp.impactMetric}
                    </div>
                  )}

                  <ul className="space-y-2 pt-1">
                    {exp.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-300">
                        <span className="text-[#22d3ee] mt-0.5">›</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-white/[0.08] flex flex-wrap gap-1.5">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-white/[0.06] border border-white/10 font-mono text-[11px] text-zinc-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        {/* Footer Strip */}
        <div className="glass-panel rounded-2xl px-5 py-3.5 border border-white/10 flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-zinc-300">
          <span>{footerText}</span>
          <span className="text-zinc-200">{PROFILE.identity.tagline}</span>
        </div>
      </div>
    </section>
  );
}
