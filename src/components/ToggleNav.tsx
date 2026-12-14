import { useEffect, useRef } from 'react';
import { Award, Briefcase, GraduationCap, Home, Layers, X } from 'lucide-react';
import { NAV_PAGES, NavPageMeta } from '../data/profile';
import { usePortfolioStore } from '../store/usePortfolioStore';

function NavIcon({ icon, active }: { icon: NavPageMeta['icon']; active: boolean }) {
  const cls = `h-4 w-4 shrink-0 transition-colors ${
    active ? 'text-[#22d3ee]' : 'text-zinc-400 group-hover:text-zinc-200'
  }`;
  switch (icon) {
    case 'home':
      return <Home className={cls} />;
    case 'graduation':
      return <GraduationCap className={cls} />;
    case 'briefcase':
      return <Briefcase className={cls} />;
    case 'layers':
      return <Layers className={cls} />;
    case 'award':
      return <Award className={cls} />;
  }
}

export function ToggleNav() {
  const activePage = usePortfolioStore((s) => s.activePage);
  const open = usePortfolioStore((s) => s.navMenuOpen);
  const setOpen = usePortfolioStore((s) => s.setNavMenuOpen);
  const toggleOpen = usePortfolioStore((s) => s.toggleNavMenu);
  const setActivePage = usePortfolioStore((s) => s.setActivePage);
  const reducedMotion = usePortfolioStore((s) => s.reducedMotion);

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeMeta = NAV_PAGES.find((p) => p.id === activePage) ?? NAV_PAGES[0];

  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      if (
        open &&
        containerRef.current &&
        (!(e.target instanceof Node) || !containerRef.current.contains(e.target))
      ) {
        setOpen(false);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (!open) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, setOpen]);

  // Focus active item when menu opens via keyboard
  const handleTriggerKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        requestAnimationFrame(() => {
          const activeIdx = NAV_PAGES.findIndex((p) => p.id === activePage);
          itemRefs.current[activeIdx >= 0 ? activeIdx : 0]?.focus();
        });
      }
    }
  };

  const handleMenuKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      itemRefs.current[(idx + 1) % NAV_PAGES.length]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      itemRefs.current[(idx - 1 + NAV_PAGES.length) % NAV_PAGES.length]?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      itemRefs.current[0]?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      itemRefs.current[NAV_PAGES.length - 1]?.focus();
    }
  };

  return (
    <div ref={containerRef} className="fixed bottom-5 left-5 sm:bottom-7 sm:left-7 z-40">
      {/* Expanded Navigation Menu */}
      <nav
        id="site-nav-menu"
        aria-label="Primary pages"
        aria-hidden={!open}
        className={`absolute bottom-14 left-0 w-64 sm:w-72 rounded-2xl p-2 glass-panel border border-white/15 origin-bottom-left ${
          reducedMotion
            ? open
              ? 'opacity-100 pointer-events-auto'
              : 'opacity-0 pointer-events-none'
            : `transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                open
                  ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
                  : 'opacity-0 scale-95 translate-y-2 pointer-events-none'
              }`
        }`}
      >
        <div className="px-3 pt-1.5 pb-2 border-b border-white/[0.08] flex items-center justify-between">
          <span className="font-mono text-[11px] text-zinc-400 tracking-wide">navigate</span>
          <span className="font-mono text-[11px] text-[#22d3ee]">{activeMeta.eyebrow}</span>
        </div>

        <ul className="mt-1.5 space-y-1">
          {NAV_PAGES.map((page, idx) => {
            const isActive = page.id === activePage;
            return (
              <li
                key={page.id}
                style={
                  reducedMotion
                    ? undefined
                    : {
                        transitionProperty: 'opacity, transform',
                        transitionDuration: '260ms',
                        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                        transitionDelay: open ? `${idx * 36}ms` : '0ms',
                        opacity: open ? 1 : 0,
                        transform: open ? 'translateY(0)' : 'translateY(6px)',
                      }
                }
              >
                <button
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  type="button"
                  tabIndex={open ? 0 : -1}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => setActivePage(page.id)}
                  onKeyDown={(e) => handleMenuKeyDown(e, idx)}
                  className={`group w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left text-sm transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22d3ee] ${
                    isActive
                      ? 'bg-[#3b82ff]/20 border border-[#3b82ff]/45 text-white font-medium shadow-[0_0_20px_rgba(59,130,255,0.18)]'
                      : 'border border-transparent text-zinc-300 hover:text-white hover:bg-white/[0.06]'
                  }`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <NavIcon icon={page.icon} active={isActive} />
                    <span className="truncate">{page.label}</span>
                  </span>
                  {isActive && (
                    <span
                      className="h-2 w-2 rounded-full bg-[#22d3ee] shadow-[0_0_8px_rgba(34,211,238,0.9)] shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Dot / Icon Trigger Button + subtle active page pill */}
      <div className="flex items-center gap-3">
        <button
          ref={triggerRef}
          type="button"
          data-magnetic
          onClick={toggleOpen}
          onKeyDown={handleTriggerKeyDown}
          aria-expanded={open}
          aria-controls="site-nav-menu"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          className={`relative h-11 w-11 sm:h-12 sm:w-12 rounded-full flex items-center justify-center border transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22d3ee] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08080a] ${
            open
              ? 'bg-[#121624] border-[#22d3ee]/70 text-white shadow-[0_0_24px_rgba(34,211,238,0.4)]'
              : 'glass-pill border-[#3b82ff]/50 text-white nav-dot-pulse hover:border-[#22d3ee]/80 hover:scale-105'
          }`}
        >
          {open ? (
            <X className="h-4 w-4 text-white transition-transform duration-200" />
          ) : (
            <span className="relative flex items-center justify-center">
              <span className="h-3.5 w-3.5 rounded-full bg-gradient-to-tr from-[#3b82ff] to-[#22d3ee] shadow-[0_0_12px_rgba(34,211,238,0.95)]" />
              <span className="absolute h-6 w-6 rounded-full border border-[#22d3ee]/45" />
            </span>
          )}
        </button>

        <span
          className="hidden sm:inline-flex items-center px-3 py-1 rounded-full glass-pill font-mono text-xs text-zinc-300 pointer-events-none select-none"
          aria-hidden="true"
        >
          {activeMeta.label}
        </span>
      </div>
    </div>
  );
}
