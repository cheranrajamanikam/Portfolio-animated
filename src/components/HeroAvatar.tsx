import { useState } from 'react';
import { PROFILE } from '../data/profile';
import { usePortfolioStore } from '../store/usePortfolioStore';
import { Avatar3D } from './Avatar3D';

export function HeroAvatar() {
  const avatarMode = usePortfolioStore((s) => s.avatarMode);
  const setAvatarMode = usePortfolioStore((s) => s.setAvatarMode);
  const webglSupported = usePortfolioStore((s) => s.webglSupported);
  const isMobile = usePortfolioStore((s) => s.isMobile);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 12, ry: nx * 12 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <div className="relative shrink-0 flex flex-col items-center gap-2">
      <div
        onPointerMove={handleMove}
        onPointerLeave={resetTilt}
        style={{
          transform: `perspective(700px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="relative group"
      >
        <div
          className="absolute -inset-1.5 rounded-2xl bg-gradient-to-tr from-[#3b82ff]/45 via-[#8b5cf6]/35 to-[#22d3ee]/45 blur-lg opacity-65 group-hover:opacity-95 transition-opacity"
          aria-hidden="true"
        />

        {avatarMode === '3d' && webglSupported ? (
          <div className="relative">
            <Avatar3D size={isMobile ? 110 : 132} />
          </div>
        ) : (
          <div className="relative h-[112px] w-[98px] sm:h-[132px] sm:w-[116px] lg:h-[144px] lg:w-[126px] rounded-2xl overflow-hidden border border-white/15 bg-[#121216] shadow-2xl">
            <img
              src={PROFILE.identity.heroPortrait.src}
              alt={PROFILE.identity.heroPortrait.alt}
              className="h-full w-full object-cover object-top img-crisp transition-transform duration-500 group-hover:scale-105"
              loading="eager"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-white/5" />
          </div>
        )}
      </div>

      {webglSupported && (
        <div className="flex items-center rounded-full border border-white/15 bg-black/50 p-0.5 font-mono text-[10px] text-zinc-300">
          <button
            type="button"
            onClick={() => setAvatarMode('photo')}
            className={`px-2 py-0.5 rounded-full transition-colors ${
              avatarMode === 'photo' ? 'bg-white/20 text-white' : 'hover:text-white'
            }`}
          >
            photo
          </button>
          <button
            type="button"
            onClick={() => setAvatarMode('3d')}
            className={`px-2 py-0.5 rounded-full transition-colors ${
              avatarMode === '3d' ? 'bg-[#3b82ff]/35 text-[#bfdbfe]' : 'hover:text-white'
            }`}
          >
            3d
          </button>
        </div>
      )}
    </div>
  );
}
