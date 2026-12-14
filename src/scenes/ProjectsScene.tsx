import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { ProjectCard } from '../components/ProjectCard';
import { usePortfolioStore } from '../store/usePortfolioStore';

export function ProjectsScene() {
  const activeProjectIndex = usePortfolioStore((s) => s.activeProjectIndex);
  const setActiveProjectIndex = usePortfolioStore((s) => s.setActiveProjectIndex);
  const stepProject = usePortfolioStore((s) => s.stepProject);
  const setActiveProjectSlug = usePortfolioStore((s) => s.setActiveProjectSlug);

  const projects = PROFILE.projects;
  const activeProject = projects[activeProjectIndex] ?? projects[0];

  const monoHeader =
    activeProject.category === 'shipped'
      ? '~/shipped · things people might actually need'
      : '~/hackathons · built in a weekend';

  return (
    <section
      aria-label="Projects carousel"
      className="relative h-full w-full flex flex-col items-center justify-center px-4 sm:px-8 lg:px-12 pb-24 pt-16 overflow-hidden select-none"
    >
      {/* Category Mono Header */}
      <div className="relative z-20 mb-2 text-center space-y-1">
        <span className="font-mono text-xs sm:text-sm text-zinc-300 tracking-wide block">
          {monoHeader}
        </span>
      </div>

      {/* 3D Perspective Coverflow Stage */}
      <div
        className="relative w-full max-w-[1520px] h-[320px] sm:h-[400px] lg:h-[470px]"
        style={{ perspective: '1400px', transformStyle: 'preserve-3d' }}
      >
        {projects.map((project, idx) => {
          const offset = idx - activeProjectIndex;
          const isActive = idx === activeProjectIndex;
          return (
            <ProjectCard
              key={project.slug}
              project={project}
              offset={offset}
              isActive={isActive}
              onSelect={() => setActiveProjectSlug(project.slug)}
              onFocus={() => setActiveProjectIndex(idx)}
            />
          );
        })}

        {/* Desktop Left / Right Carousel Arrows */}
        <button
          type="button"
          aria-label="Previous project"
          disabled={activeProjectIndex === 0}
          onClick={() => stepProject(-1)}
          className="hidden sm:flex absolute left-2 lg:left-6 top-1/2 -translate-y-1/2 z-30 h-11 w-11 items-center justify-center rounded-full glass-pill text-zinc-200 hover:text-white hover:border-[#22d3ee]/55 disabled:opacity-35 disabled:pointer-events-none transition-all"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          aria-label="Next project"
          disabled={activeProjectIndex === projects.length - 1}
          onClick={() => stepProject(1)}
          className="hidden sm:flex absolute right-2 lg:right-6 top-1/2 -translate-y-1/2 z-30 h-11 w-11 items-center justify-center rounded-full glass-pill text-zinc-200 hover:text-white hover:border-[#22d3ee]/55 disabled:opacity-35 disabled:pointer-events-none transition-all"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Selector Bar (NO numbers) + Hint */}
      <div className="relative z-20 mt-2 flex flex-col items-center gap-2.5 max-w-full px-4">
        {/* Desktop Project Pill Selector */}
        <div className="hidden md:flex flex-wrap items-center justify-center gap-1.5 glass-pill px-2.5 py-1.5 rounded-full">
          {projects.map((proj, idx) => {
            const isSel = idx === activeProjectIndex;
            return (
              <button
                key={proj.slug}
                type="button"
                onClick={() => setActiveProjectIndex(idx)}
                className={`px-3 py-1 rounded-full font-mono text-xs transition-all ${
                  isSel
                    ? 'bg-[#3b82ff]/25 border border-[#3b82ff]/55 text-white'
                    : 'border border-transparent text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {proj.title}
              </button>
            );
          })}
        </div>

        {/* Mobile Prev / Dots / Next Controls */}
        <div className="flex md:hidden items-center gap-3">
          <button
            type="button"
            aria-label="Previous project"
            disabled={activeProjectIndex === 0}
            onClick={() => stepProject(-1)}
            className="glass-pill h-9 w-9 rounded-full flex items-center justify-center text-zinc-200 disabled:opacity-35"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-1.5" aria-label="Project indicators">
            {projects.map((proj, idx) => (
              <button
                key={proj.slug}
                type="button"
                aria-label={`View ${proj.title}`}
                onClick={() => setActiveProjectIndex(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === activeProjectIndex
                    ? 'w-5 bg-[#22d3ee]'
                    : 'w-2 bg-white/25 hover:bg-white/45'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            aria-label="Next project"
            disabled={activeProjectIndex === projects.length - 1}
            onClick={() => stepProject(1)}
            className="glass-pill h-9 w-9 rounded-full flex items-center justify-center text-zinc-200 disabled:opacity-35"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs text-zinc-400 text-center">
          <span>click active card for details &amp; stack</span>
          {activeProject.metrics && (
            <span className="hidden sm:inline text-[#22d3ee]">
              · {activeProject.metrics[0]}
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
