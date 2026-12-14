import { create } from 'zustand';
import { NAV_PAGES, PageId, PROFILE } from '../data/profile';

export type IntroPhase = 'loading' | 'orbiting' | 'booting' | 'entering' | 'done';

export function parseHashToPage(hash: string): PageId | null {
  const clean = hash.replace(/^#\/?/, '').trim().toLowerCase();
  const match = NAV_PAGES.find((p) => p.id === clean);
  return match ? match.id : null;
}

const initialHashPage =
  typeof window !== 'undefined' ? parseHashToPage(window.location.hash) : null;

interface PortfolioState {
  activePage: PageId;
  activeProjectIndex: number;
  navMenuOpen: boolean;
  freelanceModalOpen: boolean;
  introPhase: IntroPhase;
  preloadProgress: number;
  activeProjectSlug: string | null;
  expandedExperienceId: string | null;
  contactMenuOpen: boolean;
  resumeModalOpen: boolean;
  galleryLightboxIndex: number | null;
  avatarMode: 'photo' | '3d';
  reducedMotion: boolean;
  webglSupported: boolean;
  isMobile: boolean;
  isTabHidden: boolean;

  setActivePage: (page: PageId, updateHash?: boolean) => void;
  stepPage: (delta: number) => void;
  setActiveProjectIndex: (index: number) => void;
  stepProject: (delta: number) => void;
  setNavMenuOpen: (open: boolean) => void;
  toggleNavMenu: () => void;
  setFreelanceModalOpen: (open: boolean) => void;
  setIntroPhase: (phase: IntroPhase) => void;
  skipIntro: () => void;
  setPreloadProgress: (progress: number) => void;
  setActiveProjectSlug: (slug: string | null) => void;
  toggleExperience: (id: string) => void;
  setContactMenuOpen: (open: boolean) => void;
  setResumeModalOpen: (open: boolean) => void;
  setGalleryLightboxIndex: (index: number | null) => void;
  setAvatarMode: (mode: 'photo' | '3d') => void;
  setReducedMotion: (reduced: boolean) => void;
  setWebglSupported: (supported: boolean) => void;
  setIsMobile: (mobile: boolean) => void;
  setIsTabHidden: (hidden: boolean) => void;
}

const clampProject = (idx: number) =>
  Math.max(0, Math.min(PROFILE.projects.length - 1, idx));

export const usePortfolioStore = create<PortfolioState>((set, get) => ({
  activePage: initialHashPage ?? 'home',
  activeProjectIndex: 0,
  navMenuOpen: false,
  freelanceModalOpen: false,
  introPhase: initialHashPage ? 'done' : 'loading',
  preloadProgress: initialHashPage ? 100 : 0,
  activeProjectSlug: null,
  expandedExperienceId: null,
  contactMenuOpen: false,
  resumeModalOpen: false,
  galleryLightboxIndex: null,
  avatarMode: 'photo',
  reducedMotion: false,
  webglSupported: true,
  isMobile: false,
  isTabHidden: false,

  setActivePage: (page, updateHash = true) => {
    set({ activePage: page, navMenuOpen: false });
    if (updateHash && typeof window !== 'undefined') {
      const targetHash = `#${page}`;
      if (window.location.hash !== targetHash) {
        window.history.replaceState(null, '', targetHash);
      }
    }
  },

  stepPage: (delta) => {
    const currentIdx = NAV_PAGES.findIndex((p) => p.id === get().activePage);
    const safeIdx = currentIdx === -1 ? 0 : currentIdx;
    const nextIdx = Math.max(0, Math.min(NAV_PAGES.length - 1, safeIdx + delta));
    const nextPage = NAV_PAGES[nextIdx]?.id ?? 'home';
    get().setActivePage(nextPage);
  },

  setActiveProjectIndex: (index) =>
    set({ activeProjectIndex: clampProject(Math.round(index)) }),

  stepProject: (delta) =>
    set((state) => ({
      activeProjectIndex: clampProject(state.activeProjectIndex + delta),
    })),

  setNavMenuOpen: (navMenuOpen) => set({ navMenuOpen }),
  toggleNavMenu: () => set((state) => ({ navMenuOpen: !state.navMenuOpen })),
  setFreelanceModalOpen: (freelanceModalOpen) => set({ freelanceModalOpen }),
  setIntroPhase: (introPhase) => set({ introPhase }),
  skipIntro: () => set({ introPhase: 'done' }),
  setPreloadProgress: (preloadProgress) => set({ preloadProgress }),
  setActiveProjectSlug: (activeProjectSlug) => set({ activeProjectSlug }),
  toggleExperience: (id) =>
    set((state) => ({
      expandedExperienceId: state.expandedExperienceId === id ? null : id,
    })),
  setContactMenuOpen: (contactMenuOpen) => set({ contactMenuOpen }),
  setResumeModalOpen: (resumeModalOpen) => set({ resumeModalOpen }),
  setGalleryLightboxIndex: (galleryLightboxIndex) => set({ galleryLightboxIndex }),
  setAvatarMode: (avatarMode) => set({ avatarMode }),
  setReducedMotion: (reducedMotion) => set({ reducedMotion }),
  setWebglSupported: (webglSupported) => set({ webglSupported }),
  setIsMobile: (isMobile) => set({ isMobile }),
  setIsTabHidden: (isTabHidden) => set({ isTabHidden }),
}));
