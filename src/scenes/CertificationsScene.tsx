import { useEffect, useState } from 'react';
import { Award, BadgeCheck, ExternalLink, X } from 'lucide-react';
import { isTodoPlaceholder, PROFILE } from '../data/profile';
import { usePortfolioStore } from '../store/usePortfolioStore';

function CountUp({ target }: { target: number }) {
  const [val, setVal] = useState(0);
  const activePage = usePortfolioStore((s) => s.activePage);
  const reducedMotion = usePortfolioStore((s) => s.reducedMotion);

  useEffect(() => {
    if (activePage !== 'certifications') return;
    if (reducedMotion) {
      setVal(target);
      return;
    }
    const duration = 850;
    const t0 = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(eased * target));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [activePage, target, reducedMotion]);

  return <span className="tabular-nums">{val}</span>;
}

export function CertificationsScene() {
  const lightboxIdx = usePortfolioStore((s) => s.galleryLightboxIndex);
  const setLightboxIdx = usePortfolioStore((s) => s.setGalleryLightboxIndex);

  const photos = PROFILE.achievements.photos;

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') setLightboxIdx((lightboxIdx + 1) % photos.length);
      if (e.key === 'ArrowLeft') setLightboxIdx((lightboxIdx - 1 + photos.length) % photos.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, photos.length, setLightboxIdx]);

  return (
    <section
      aria-label="Certifications and Awards"
      className="relative h-full w-full flex flex-col items-center justify-start lg:justify-center px-5 sm:px-8 lg:px-36 xl:px-40 pb-28 sm:pb-24 pt-20 overflow-y-auto overflow-x-hidden custom-scroll touch-pan-y"
    >
      <div className="relative z-20 w-full max-w-[1520px] space-y-6 my-auto">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="font-mono text-xs text-[#22d3ee] mb-1">~/certifications &amp; awards</div>
            <h2 className="font-display text-[clamp(1.75rem,2.6vw,2.6rem)] font-bold tracking-tight text-white">
              Certifications, Awards &amp; Field Moments
            </h2>
          </div>
          <span className="font-mono text-xs text-zinc-300">
            Languages: {PROFILE.achievements.languages.join(' · ')}
          </span>
        </div>

        {/* Main 2-Column Grid */}
        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          {/* Left (5 cols): Podium Awards + Certifications + Conferences/Hackathons */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            <div className="grid grid-cols-2 gap-3.5">
              {PROFILE.achievements.highlights.map((h) => (
                <div
                  key={h.id}
                  className="glass-panel rounded-2xl p-4 sm:p-5 flex flex-col justify-between border border-white/10 hover:border-[#3b82ff]/50 transition-colors"
                >
                  <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#22d3ee]">
                    <Award className="h-3.5 w-3.5" />
                    <span>AWARD</span>
                  </div>
                  <div className="my-2">
                    <div className="font-display text-3xl sm:text-4xl font-bold text-white">
                      <CountUp target={h.rankNumber} />
                      <span className="text-lg text-zinc-300">{h.rankSuffix}</span>
                      {h.totalParticipants && (
                        <span className="text-xs font-mono text-zinc-400 ml-1.5">
                          / <CountUp target={h.totalParticipants} />
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="font-mono text-xs text-zinc-200 leading-snug">
                    {h.title}
                    {h.date && <span className="block text-[11px] text-zinc-400 mt-0.5">{h.date}</span>}
                  </div>
                </div>
              ))}
            </div>

            {/* Certifications */}
            <div className="glass-panel rounded-2xl p-5 space-y-3 border border-white/10">
              <div className="flex items-center gap-2 font-mono text-xs text-[#60a5fa]">
                <BadgeCheck className="h-4 w-4" />
                <span>CERTIFICATIONS</span>
              </div>
              <ul className="space-y-2.5">
                {PROFILE.achievements.certifications.map((cert) => {
                  const hasUrl = cert.credentialUrl && !isTodoPlaceholder(cert.credentialUrl);
                  return (
                    <li
                      key={cert.name}
                      className="rounded-xl bg-white/[0.04] border border-white/10 px-3.5 py-2.5 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-white truncate">{cert.name}</div>
                        <div className="font-mono text-xs text-zinc-400">
                          {cert.issuer} · {cert.date}
                        </div>
                      </div>
                      {hasUrl && (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Verify ${cert.name}`}
                          className="p-1.5 rounded-lg bg-white/10 text-zinc-200 hover:text-white shrink-0"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Events & Extra Hackathon Prototypes */}
            <div className="glass-panel rounded-2xl p-4 sm:p-5 font-mono text-xs space-y-2.5 border border-white/10">
              <div className="text-zinc-400">~/events &amp; hackathon prototypes</div>
              <div className="text-zinc-200 leading-relaxed">
                {PROFILE.achievements.events.join(' · ')}
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                {PROFILE.extraHackathons.map((chip) => (
                  <span
                    key={chip}
                    className="px-3 py-1 rounded-full bg-[#8b5cf6]/15 border border-[#8b5cf6]/40 text-[11px] text-violet-200"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right (7 cols): 3D Tilted 1440p Photo Gallery */}
          <div className="lg:col-span-7 glass-panel rounded-3xl p-5 sm:p-6 flex flex-col justify-between border border-white/10">
            <div className="flex items-center justify-between font-mono text-xs text-zinc-300 mb-4">
              <span>~/field-moments (click to enlarge)</span>
              <span className="text-zinc-400">{photos.length} photos</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
              {photos.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 bg-black/50 text-left transition-all duration-300 hover:-translate-y-1.5 hover:rotate-1 hover:border-[#22d3ee]/60 hover:shadow-[0_14px_32px_rgba(34,211,238,0.2)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22d3ee]"
                  style={{
                    transform: idx % 2 === 0 ? 'perspective(600px) rotateY(-2.5deg)' : 'perspective(600px) rotateY(2.5deg)',
                  }}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="h-full w-full object-cover img-crisp transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-3 py-2">
                    <div className="font-mono text-[11px] text-zinc-100 truncate">{photo.caption}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxIdx !== null && photos[lightboxIdx] && (
        <div
          className="fixed inset-0 z-[85] flex items-center justify-center bg-black/85 backdrop-blur-md p-4"
          role="dialog"
          aria-modal="true"
          aria-label={photos[lightboxIdx].caption}
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIdx(null);
          }}
        >
          <div className="relative max-w-4xl w-full flex flex-col items-center gap-3">
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close photo"
              className="self-end p-2 rounded-full glass-pill text-zinc-200 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={photos[lightboxIdx].src}
              alt={photos[lightboxIdx].alt}
              className="max-h-[75vh] w-auto rounded-2xl border border-white/15 shadow-2xl img-crisp"
            />
            <div className="font-mono text-xs text-zinc-200">{photos[lightboxIdx].caption}</div>
          </div>
        </div>
      )}
    </section>
  );
}
