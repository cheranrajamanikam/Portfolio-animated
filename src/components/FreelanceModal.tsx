import { useEffect, useRef, useState } from 'react';
import {
  Bot,
  Check,
  Copy,
  FileCode2,
  Globe,
  Linkedin,
  Mail,
  Presentation,
  Terminal,
  X,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { usePortfolioStore } from '../store/usePortfolioStore';

const SERVICE_ICONS = [Globe, Terminal, Bot, Presentation, FileCode2];

export function FreelanceModal() {
  const open = usePortfolioStore((s) => s.freelanceModalOpen);
  const setOpen = usePortfolioStore((s) => s.setFreelanceModalOpen);
  const [copied, setCopied] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  const f = PROFILE.freelance;

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, setOpen]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.identity.email);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = PROFILE.identity.email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 backdrop-blur-md p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={f.pageTitle}
      onClick={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
    >
      <div className="glass-panel w-full max-w-3xl max-h-[88vh] rounded-3xl overflow-hidden flex flex-col border border-white/15 animate-[fadeScale_220ms_cubic-bezier(0.22,1,0.36,1)]">
        <div className="flex items-start justify-between gap-4 px-6 py-4 border-b border-white/10 bg-black/35">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs text-emerald-400 mb-1">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>~/freelancing</span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-white">
              {f.pageTitle}
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close freelancing details"
            className="p-2 rounded-full bg-white/[0.08] hover:bg-white/[0.16] text-zinc-200 hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22d3ee]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto custom-scroll p-6 space-y-5">
          <div className="space-y-2">
            <p className="text-base sm:text-lg font-medium text-white">{f.greeting}</p>
            <p className="text-sm sm:text-[15px] text-zinc-200 leading-relaxed">{f.intro}</p>
          </div>

          <div className="space-y-2.5">
            <div className="font-mono text-xs text-[#22d3ee]">{f.servicesHeading}</div>
            <div className="grid sm:grid-cols-2 gap-2.5">
              {f.services.map((service, idx) => {
                const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
                return (
                  <div
                    key={service}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3"
                  >
                    <Icon className="h-4 w-4 text-[#3b82ff] shrink-0" />
                    <span className="text-sm text-zinc-100">{service}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="space-y-1.5 pt-2 border-t border-white/[0.08] text-sm text-zinc-300 leading-relaxed">
            {f.closingLines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={`mailto:${PROFILE.identity.email}?subject=Freelance%20Project%20Inquiry`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#3b82ff]/25 hover:bg-[#3b82ff]/40 border border-[#3b82ff]/55 font-mono text-xs text-white transition-all"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Email {PROFILE.identity.email}</span>
            </a>

            <button
              type="button"
              onClick={() => void handleCopy()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl glass-pill font-mono text-xs text-zinc-200 hover:text-white transition-all"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-emerald-300">copied email</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#22d3ee]" />
                  <span>copy email</span>
                </>
              )}
            </button>

            <a
              href={PROFILE.identity.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl glass-pill font-mono text-xs text-zinc-200 hover:text-white transition-all"
            >
              <Linkedin className="h-3.5 w-3.5 text-[#3b82ff]" />
              <span>linkedin</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
