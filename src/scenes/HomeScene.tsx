import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight, ArrowUpRight, Briefcase, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SignatureSVG } from '../components/SignatureSVG';
import { HeroAvatar } from '../components/HeroAvatar';
import { HeroChipsSentence } from '../components/Chips';
import { ExperienceTree } from '../components/ExperienceTree';
import { usePortfolioStore } from '../store/usePortfolioStore';

export function HomeScene() {
  const introPhase = usePortfolioStore((s) => s.introPhase);
  const reducedMotion = usePortfolioStore((s) => s.reducedMotion);
  const setActivePage = usePortfolioStore((s) => s.setActivePage);
  const setActiveProjectIndex = usePortfolioStore((s) => s.setActiveProjectIndex);
  const setActiveProjectSlug = usePortfolioStore((s) => s.setActiveProjectSlug);
  const setFreelanceModalOpen = usePortfolioStore((s) => s.setFreelanceModalOpen);

  const [revealed, setRevealed] = useState(false);
  const [featuredIdx, setFeaturedIdx] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);

  const featuredProjects = PROFILE.projects.slice(0, 3);
  const featured = featuredProjects[featuredIdx] ?? featuredProjects[0];

  useEffect(() => {
    if (introPhase === 'done' || reducedMotion) {
      setRevealed(true);
      if (rootRef.current && !reducedMotion) {
        const ctx = gsap.context(() => {
          gsap.fromTo(
            '.home-reveal',
            { y: 16, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.72, stagger: 0.09, ease: 'power3.out' }
          );
        }, rootRef);
        return () => ctx.revert();
      }
    }
  }, [introPhase, reducedMotion]);

  const accentBorder: Record<string, string> = {
    blue: 'hover:border-[#3b82ff]/55',
    cyan: 'hover:border-[#22d3ee]/55',
    violet: 'hover:border-[#8b5cf6]/55',
    emerald: 'hover:border-emerald-400/55',
  };

  const accentText: Record<string, string> = {
    blue: 'text-[#60a5fa]',
    cyan: 'text-[#22d3ee]',
    violet: 'text-[#a78bfa]',
    emerald: 'text-emerald-400',
  };

  return (
    <section
      aria-label="Home — Cheran Rajamanikam"
      className="relative h-full w-full flex flex-col items-center justify-start lg:justify-center px-5 sm:px-8 lg:px-36 xl:px-40 pb-28 sm:pb-24 pt-20 overflow-y-auto overflow-x-hidden custom-scroll touch-pan-y"
    >
      {/* Subtle dark pond ambient glows & concentric ripples */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 w-[920px] h-[540px] rounded-full blur-[140px] opacity-25"
          style={{
            background:
              'radial-gradient(circle, rgba(59,130,255,0.42) 0%, rgba(139,92,246,0.28) 45%, transparent 75%)',
          }}
        />
        <div className="pond-ring w-[420px] h-[420px]" style={{ animationDelay: '0s' }} />
        <div className="pond-ring w-[640px] h-[640px]" style={{ animationDelay: '3.6s' }} />
        <div className="pond-ring w-[860px] h-[860px]" style={{ animationDelay: '7.2s' }} />
      </div>

      {/* Executive Full-Viewport 2-Column Hero */}
      <div
        ref={rootRef}
        className="relative z-20 w-full max-w-[1520px] my-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
      >
        {/* LEFT COLUMN: Identity, Statement & Experience Tree */}
        <div className="lg:col-span-6 flex flex-col items-start space-y-5">
          <div className="w-full">
            <SignatureSVG align="left" />
          </div>

          {/* Identity Row */}
          <div
            className={`home-reveal flex items-center gap-5 sm:gap-6 ${
              revealed ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <HeroAvatar />
            <div className="space-y-1.5 min-w-0">
              <h1 className="font-display text-[clamp(2rem,3.2vw,3.35rem)] leading-[1.08] font-bold tracking-tight text-white">
                {PROFILE.identity.displayName}
              </h1>
              <p className="font-mono text-xs sm:text-sm text-zinc-300">
                {PROFILE.identity.roleLine}
              </p>
              <p className="font-mono text-xs text-zinc-400">
                {PROFILE.identity.location}
              </p>
              {PROFILE.identity.openToFreelance && (
                <button
                  type="button"
                  onClick={() => setFreelanceModalOpen(true)}
                  className="inline-flex items-center gap-2 mt-1 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/40 font-mono text-[11px] text-emerald-200 hover:border-emerald-300/75 hover:text-white transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>open to freelancing services</span>
                  <ArrowRight className="h-3 w-3" />
                </button>
              )}
            </div>
          </div>

          {/* Hero Sentence with interactive glass chips */}
          <div className={`home-reveal ${revealed ? 'opacity-100' : 'opacity-0'}`}>
            <HeroChipsSentence />
          </div>

          {/* ~/experience interactive file tree */}
          <div className={`home-reveal w-full ${revealed ? 'opacity-100' : 'opacity-0'}`}>
            <ExperienceTree />
          </div>
        </div>

        {/* RIGHT COLUMN: Live Featured Work Showcase + Executive Highlights */}
        <div
          className={`home-reveal lg:col-span-6 flex flex-col gap-4 ${
            revealed ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {/* Featured Project Spotlight Card */}
          <div className="glass-panel rounded-3xl p-5 sm:p-6 border border-white/10 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-mono text-xs text-[#22d3ee]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>~/featured-work</span>
              </div>

              {/* Project Switcher Tabs */}
              <div className="flex items-center gap-1 rounded-full bg-black/45 p-1 border border-white/10">
                {featuredProjects.map((proj, idx) => (
                  <button
                    key={proj.slug}
                    type="button"
                    onClick={() => setFeaturedIdx(idx)}
                    className={`px-2.5 py-1 rounded-full font-mono text-[11px] transition-all ${
                      idx === featuredIdx
                        ? 'bg-[#3b82ff]/30 text-white border border-[#3b82ff]/50'
                        : 'text-zinc-400 hover:text-zinc-200 border border-transparent'
                    }`}
                  >
                    {proj.title}
                  </button>
                ))}
              </div>
            </div>

            {/* Preview Frame */}
            <button
              type="button"
              onClick={() => setActiveProjectSlug(featured.slug)}
              className="group relative block w-full aspect-[16/7.8] rounded-2xl overflow-hidden border border-white/10 bg-[#0b0d14] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22d3ee]"
            >
              {featured.screenshots && featured.screenshots[0] ? (
                <img
                  src={featured.screenshots[0]}
                  alt={`${featured.title} preview`}
                  className="h-full w-full object-cover object-top img-crisp transition-transform duration-500 group-hover:scale-[1.03]"
                />
              ) : (
                <div className="h-full w-full p-6 flex flex-col justify-between bg-gradient-to-br from-[#0e1528] via-[#0c0e16] to-[#08090d]">
                  <div className="font-mono text-xs text-blue-300">
                    LOCAL-FIRST · OLLAMA + SQLITE
                  </div>
                  <div className="space-y-2">
                    <div className="rounded-xl border border-[#3b82ff]/45 bg-[#3b82ff]/15 px-3.5 py-2.5 font-mono text-xs text-white">
                      Page-grounded citations &amp; hybrid semantic + keyword retrieval
                    </div>
                    {featured.philosophy && (
                      <div className="font-mono text-xs text-zinc-300">
                        &ldquo;{featured.philosophy}&rdquo;
                      </div>
                    )}
                  </div>
                </div>
              )}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between gap-3">
                <div>
                  <div className="font-display text-lg sm:text-xl font-semibold text-white">
                    {featured.title}{' '}
                    <span className="text-zinc-300 font-normal text-sm">
                      — {featured.subtitle}
                    </span>
                  </div>
                  <div className="font-mono text-[11px] text-zinc-300 mt-0.5">
                    {featured.tag}
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/70 border border-white/15 font-mono text-[11px] text-white group-hover:border-[#22d3ee]/60">
                  <span>inspect</span>
                  <ArrowUpRight className="h-3 w-3" />
                </span>
              </div>
            </button>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {featured.stack.slice(0, 5).map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-0.5 rounded-md bg-white/[0.06] border border-white/10 font-mono text-[11px] text-zinc-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveProjectIndex(featuredIdx);
                  setActivePage('projects');
                }}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[#22d3ee] hover:text-white transition-colors"
              >
                <span>explore all projects</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* 2x2 Highlights Grid */}
          <div className="grid grid-cols-2 gap-3">
            {PROFILE.homeHighlights.map((hl) => (
              <button
                key={hl.id}
                type="button"
                onClick={() => setActivePage(hl.targetPage)}
                className={`glass-panel rounded-2xl p-4 text-left border border-white/10 transition-all hover:-translate-y-0.5 ${
                  accentBorder[hl.accent] ?? ''
                } focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22d3ee]`}
              >
                <div className={`font-display text-lg sm:text-xl font-bold ${accentText[hl.accent] ?? 'text-white'}`}>
                  {hl.value}
                </div>
                <div className="text-xs sm:text-sm font-medium text-white mt-0.5">
                  {hl.label}
                </div>
                <div className="font-mono text-[11px] text-zinc-400 mt-1 line-clamp-1">
                  {hl.sublabel}
                </div>
              </button>
            ))}
          </div>

          {/* Freelance Availability Strip */}
          {PROFILE.identity.openToFreelance && (
            <button
              type="button"
              onClick={() => setFreelanceModalOpen(true)}
              className="glass-panel w-full rounded-2xl px-5 py-3.5 border border-emerald-400/25 hover:border-emerald-400/55 flex items-center justify-between gap-3 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <div className="flex items-center gap-3 min-w-0">
                <Briefcase className="h-4 w-4 text-emerald-400 shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm font-medium text-white truncate">
                    {PROFILE.freelance.pageTitle}
                  </div>
                  <div className="font-mono text-[11px] text-zinc-400 truncate">
                    Websites · Python Automation · AI Apps · Presentations · Docs
                  </div>
                </div>
              </div>
              <span className="font-mono text-xs text-emerald-300 shrink-0 inline-flex items-center gap-1">
                <span>details</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
