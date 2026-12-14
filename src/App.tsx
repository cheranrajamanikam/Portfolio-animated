import { lazy, Suspense, useEffect, useRef } from 'react';
import { NAV_PAGES, PROFILE } from './data/profile';
import { parseHashToPage, usePortfolioStore } from './store/usePortfolioStore';
import { Preloader } from './components/Preloader';
import { MagneticCursor } from './components/MagneticCursor';
import { ContactMenu } from './components/ContactMenu';
import { ResumeViewer } from './components/ResumeViewer';
import { ProjectDetail } from './components/ProjectDetail';
import { FreelanceModal } from './components/FreelanceModal';
import { ToggleNav } from './components/ToggleNav';
import { Mascot3D, MascotHandle } from './components/Mascot3D';
import { NoWebGLFallback } from './components/NoWebGLFallback';
import { IntroScene } from './scenes/IntroScene';
import { HomeScene } from './scenes/HomeScene';

const EducationScene = lazy(() =>
  import('./scenes/EducationScene').then((m) => ({ default: m.EducationScene }))
);
const ExperienceScene = lazy(() =>
  import('./scenes/ExperienceScene').then((m) => ({ default: m.ExperienceScene }))
);
const ProjectsScene = lazy(() =>
  import('./scenes/ProjectsScene').then((m) => ({ default: m.ProjectsScene }))
);
const CertificationsScene = lazy(() =>
  import('./scenes/CertificationsScene').then((m) => ({ default: m.CertificationsScene }))
);

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

export function App() {
  const activePage = usePortfolioStore((s) => s.activePage);
  const activeProjectIndex = usePortfolioStore((s) => s.activeProjectIndex);
  const setActivePage = usePortfolioStore((s) => s.setActivePage);
  const stepPage = usePortfolioStore((s) => s.stepPage);
  const stepProject = usePortfolioStore((s) => s.stepProject);
  const introPhase = usePortfolioStore((s) => s.introPhase);
  const activeProjectSlug = usePortfolioStore((s) => s.activeProjectSlug);
  const resumeOpen = usePortfolioStore((s) => s.resumeModalOpen);
  const freelanceOpen = usePortfolioStore((s) => s.freelanceModalOpen);
  const galleryIndex = usePortfolioStore((s) => s.galleryLightboxIndex);
  const navMenuOpen = usePortfolioStore((s) => s.navMenuOpen);
  const reducedMotion = usePortfolioStore((s) => s.reducedMotion);
  const webglSupported = usePortfolioStore((s) => s.webglSupported);
  const setReducedMotion = usePortfolioStore((s) => s.setReducedMotion);
  const setWebglSupported = usePortfolioStore((s) => s.setWebglSupported);
  const setIsMobile = usePortfolioStore((s) => s.setIsMobile);
  const setIsTabHidden = usePortfolioStore((s) => s.setIsTabHidden);

  const wheelLock = useRef(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const mascotRef = useRef<MascotHandle>(null);

  const pageIdx = Math.max(
    0,
    NAV_PAGES.findIndex((p) => p.id === activePage)
  );
  const transitionToken = pageIdx * 10 + activeProjectIndex;
  const prevTransitionRef = useRef(transitionToken);

  useEffect(() => {
    if (prevTransitionRef.current !== transitionToken) {
      prevTransitionRef.current = transitionToken;
      if (introPhase === 'done') {
        mascotRef.current?.triggerTransition(transitionToken);
      }
    }
  }, [transitionToken, introPhase]);

  useEffect(() => {
    setWebglSupported(detectWebGL());

    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mqMotion.matches);
    const onMotionChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mqMotion.addEventListener('change', onMotionChange);

    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);

    const onVisibility = () => setIsTabHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);

    const onHashChange = () => {
      const parsed = parseHashToPage(window.location.hash);
      if (parsed) setActivePage(parsed, false);
    };
    window.addEventListener('hashchange', onHashChange);

    return () => {
      mqMotion.removeEventListener('change', onMotionChange);
      window.removeEventListener('resize', checkMobile);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, [setActivePage, setIsMobile, setIsTabHidden, setReducedMotion, setWebglSupported]);

  // Global keyboard, horizontal wheel/trackpad, and touch-swipe navigation
  useEffect(() => {
    const modalOpen = Boolean(
      activeProjectSlug || resumeOpen || freelanceOpen || galleryIndex !== null
    );
    if (introPhase !== 'done' || modalOpen || navMenuOpen) return;

    const navigateHorizontal = (dir: 1 | -1) => {
      if (activePage === 'projects') {
        const nextProj = activeProjectIndex + dir;
        if (nextProj >= 0 && nextProj < PROFILE.projects.length) {
          stepProject(dir);
          return;
        }
      }
      stepPage(dir);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        navigateHorizontal(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        navigateHorizontal(-1);
      }
    };

    const onWheel = (e: WheelEvent) => {
      const scrollHost = (e.target as HTMLElement | null)?.closest('section');
      const canScrollVert =
        scrollHost && scrollHost.scrollHeight > scrollHost.clientHeight + 8;
      const isHorizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      if (canScrollVert && !isHorizontal) return;

      const now = performance.now();
      if (now - wheelLock.current < 360) return;
      const dominant = isHorizontal ? e.deltaX : e.deltaY;
      if (Math.abs(dominant) < 32) return;
      wheelLock.current = now;
      navigateHorizontal(dominant > 0 ? 1 : -1);
    };

    const onTouchStart = (e: TouchEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('button, a, nav')) {
        touchStart.current = null;
        return;
      }
      const t = e.touches[0];
      if (t) touchStart.current = { x: t.clientX, y: t.clientY };
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (!touchStart.current) return;
      const t = e.changedTouches[0];
      if (!t) return;
      const dx = t.clientX - touchStart.current.x;
      const dy = t.clientY - touchStart.current.y;
      touchStart.current = null;
      if (Math.abs(dx) > 52 && Math.abs(dx) > Math.abs(dy) * 1.25) {
        navigateHorizontal(dx < 0 ? 1 : -1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [
    activePage,
    activeProjectIndex,
    activeProjectSlug,
    freelanceOpen,
    galleryIndex,
    introPhase,
    navMenuOpen,
    resumeOpen,
    stepPage,
    stepProject,
  ]);

  if (!webglSupported) {
    return (
      <>
        <ContactMenu />
        <ResumeViewer />
        <FreelanceModal />
        <NoWebGLFallback />
      </>
    );
  }

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#08080a] text-[#f3f4f6]">
      {introPhase !== 'done' && <Preloader />}
      <MagneticCursor />

      {/* Intro 3D CRT Machine */}
      {introPhase !== 'done' && <IntroScene />}

      {/* Persistent UI Chrome */}
      {introPhase === 'done' && (
        <>
          <ContactMenu />
          <ToggleNav />
        </>
      )}

      {/* Horizontal 5-Page Viewport Track (Home, Education, Experience, Projects, Certifications) */}
      <main
        className={`relative z-20 h-full w-full transition-opacity duration-700 ${
          introPhase === 'done' ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="flex h-full w-[500vw] will-change-transform"
          style={{
            transform: `translate3d(-${pageIdx * 100}vw, 0, 0)`,
            transition: reducedMotion
              ? 'none'
              : 'transform 680ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <div className="h-full w-screen shrink-0">
            <HomeScene />
          </div>

          <div className="h-full w-screen shrink-0">
            <Suspense fallback={<div className="h-full w-full" />}>
              <EducationScene />
            </Suspense>
          </div>

          <div className="h-full w-screen shrink-0">
            <Suspense fallback={<div className="h-full w-full" />}>
              <ExperienceScene />
            </Suspense>
          </div>

          <div className="h-full w-screen shrink-0">
            <Suspense fallback={<div className="h-full w-full" />}>
              <ProjectsScene />
            </Suspense>
          </div>

          <div className="h-full w-screen shrink-0">
            <Suspense fallback={<div className="h-full w-full" />}>
              <CertificationsScene />
            </Suspense>
          </div>
        </div>

        {/* Brightened 3D Animated Mascot pinned inside bottom-right viewport bounds */}
        <div className="pointer-events-none fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40">
          <Mascot3D ref={mascotRef} ready={introPhase === 'done'} />
        </div>
      </main>

      {/* Atmospheric Film Grain & Vignette */}
      <div className="film-grain" aria-hidden="true" />
      <div className="viewport-vignette" aria-hidden="true" />

      {/* Modals */}
      <ProjectDetail />
      <ResumeViewer />
      <FreelanceModal />
    </div>
  );
}

export default App;
