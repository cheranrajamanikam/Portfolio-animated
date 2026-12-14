import { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { GraduationCap, Sparkles } from 'lucide-react';
import * as THREE from 'three';
import { isTodoPlaceholder, PROFILE, ResearchPaper, SkillGroup } from '../data/profile';
import { usePortfolioStore } from '../store/usePortfolioStore';

const COLOR_MAP: Record<SkillGroup['color'], string> = {
  blue: '#3b82ff',
  violet: '#8b5cf6',
  cyan: '#22d3ee',
};

function ConstellationOrb({ activeColor }: { activeColor: string }) {
  const groupRef = useRef<THREE.Group>(null);
  const reducedMotion = usePortfolioStore((s) => s.reducedMotion);

  const nodes = useMemo(() => {
    return PROFILE.skills.map((grp, idx) => {
      const phi = Math.acos(1 - (2 * (idx + 0.5)) / PROFILE.skills.length);
      const theta = Math.PI * (1 + Math.sqrt(5)) * idx;
      const r = 1.45;
      return {
        id: grp.id,
        pos: new THREE.Vector3(
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.cos(phi) * 0.85,
          r * Math.sin(phi) * Math.sin(theta)
        ),
        color: COLOR_MAP[grp.color],
      };
    });
  }, []);

  useFrame((_, delta) => {
    if (groupRef.current && !reducedMotion) {
      groupRef.current.rotation.y += delta * 0.32;
      groupRef.current.rotation.x = Math.sin(performance.now() * 0.0004) * 0.14;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <icosahedronGeometry args={[0.92, 1]} />
        <meshStandardMaterial color={activeColor} wireframe transparent opacity={0.32} />
      </mesh>
      <mesh rotation={[Math.PI / 2.3, 0.25, 0]}>
        <torusGeometry args={[1.45, 0.01, 8, 64]} />
        <meshBasicMaterial color={activeColor} transparent opacity={0.48} />
      </mesh>
      <mesh rotation={[-Math.PI / 3, 0.5, 0]}>
        <torusGeometry args={[1.28, 0.008, 8, 64]} />
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.32} />
      </mesh>
      {nodes.map((n) => (
        <mesh key={n.id} position={n.pos}>
          <sphereGeometry args={[0.095, 14, 14]} />
          <meshStandardMaterial color={n.color} emissive={n.color} emissiveIntensity={1.6} />
        </mesh>
      ))}
    </group>
  );
}

function BlochVisual() {
  return (
    <div className="relative h-28 w-full rounded-xl bg-gradient-to-br from-[#0b1326] to-[#0a0c12] border border-blue-500/25 overflow-hidden flex items-center justify-between px-4">
      <svg viewBox="0 0 100 100" className="h-24 w-24 shrink-0">
        <circle cx="50" cy="50" r="36" fill="none" stroke="rgba(59,130,255,0.5)" strokeWidth="1.2" />
        <ellipse cx="50" cy="50" rx="36" ry="12" fill="none" stroke="rgba(34,211,238,0.5)" strokeWidth="1" strokeDasharray="3 3" />
        <ellipse cx="50" cy="50" rx="12" ry="36" fill="none" stroke="rgba(139,92,246,0.4)" strokeWidth="1" />
        <line x1="50" y1="10" x2="50" y2="90" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
        <line x1="12" y1="50" x2="88" y2="50" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
        <g style={{ transformOrigin: '50px 50px' }} className="animate-[spin_6s_linear_infinite]">
          <line x1="50" y1="50" x2="72" y2="26" stroke="#22d3ee" strokeWidth="2.2" />
          <circle cx="72" cy="26" r="3.5" fill="#22d3ee" />
        </g>
        <text x="45" y="10" fill="#93c5fd" fontSize="7" fontFamily="monospace">|0⟩</text>
        <text x="45" y="97" fill="#93c5fd" fontSize="7" fontFamily="monospace">|1⟩</text>
      </svg>

      <div className="flex-1 pl-2 space-y-2.5 font-mono text-[10px]">
        <div className="flex items-center gap-1.5">
          <span className="text-zinc-400">q0</span>
          <div className="h-[1px] flex-1 bg-blue-400/40 relative flex items-center justify-around">
            <span className="px-1.5 py-0.5 rounded bg-blue-500/30 border border-blue-400/50 text-blue-100">H</span>
            <span className="px-1.5 py-0.5 rounded bg-cyan-500/25 border border-cyan-400/50 text-cyan-100">Rz</span>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-zinc-400">q1</span>
          <div className="h-[1px] flex-1 bg-violet-400/40 relative flex items-center justify-around">
            <span className="px-1.5 py-0.5 rounded bg-violet-500/30 border border-violet-400/50 text-violet-100">PCA</span>
            <span className="px-1.5 py-0.5 rounded bg-blue-500/30 border border-blue-400/50 text-blue-100">QSVM</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function MriScanVisual() {
  return (
    <div className="relative h-28 w-full rounded-xl bg-gradient-to-br from-[#140e24] to-[#0a0b10] border border-violet-500/25 overflow-hidden flex items-center justify-center">
      <svg viewBox="0 0 180 110" className="h-24 w-40">
        <ellipse cx="90" cy="55" rx="44" ry="38" fill="rgba(139,92,246,0.08)" stroke="rgba(167,139,250,0.45)" strokeWidth="1.5" />
        <path
          d="M 90 19 C 72 22, 60 36, 62 55 C 64 74, 74 86, 90 91 C 106 86, 116 74, 118 55 C 120 36, 108 22, 90 19 Z"
          fill="rgba(255,255,255,0.04)"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1"
        />
        <line x1="90" y1="22" x2="90" y2="88" stroke="rgba(255,255,255,0.18)" strokeDasharray="2 2" />
        <circle cx="105" cy="46" r="9" fill="rgba(34,211,238,0.22)" stroke="#22d3ee" strokeWidth="1.3">
          <animate attributeName="r" values="8;11;8" dur="2.4s" repeatCount="indefinite" />
        </circle>
        <line x1="36" y1="25" x2="144" y2="25" stroke="#22d3ee" strokeWidth="1.6" opacity="0.85">
          <animate attributeName="y1" values="20;90;20" dur="3.4s" repeatCount="indefinite" />
          <animate attributeName="y2" values="20;90;20" dur="3.4s" repeatCount="indefinite" />
        </line>
      </svg>
      <span className="absolute bottom-2 right-2.5 font-mono text-[9px] text-violet-300">MRI · Q-CNN</span>
    </div>
  );
}

function PlasmonicRingVisual() {
  return (
    <div className="relative h-28 w-full rounded-xl bg-gradient-to-br from-[#081920] to-[#090b10] border border-cyan-500/25 overflow-hidden flex items-center justify-center">
      <svg viewBox="0 0 200 110" className="h-24 w-44">
        <line x1="10" y1="24" x2="190" y2="24" stroke="rgba(34,211,238,0.45)" strokeWidth="2.2" />
        <line x1="10" y1="86" x2="190" y2="86" stroke="rgba(59,130,255,0.45)" strokeWidth="2.2" />
        <circle cx="100" cy="55" r="25" fill="none" stroke="rgba(34,211,238,0.5)" strokeWidth="3" />
        <circle cx="100" cy="55" r="18" fill="none" stroke="rgba(139,92,246,0.55)" strokeWidth="1.5" strokeDasharray="6 4">
          <animateTransform attributeName="transform" type="rotate" from="0 100 55" to="360 100 55" dur="5s" repeatCount="indefinite" />
        </circle>
        <circle r="3.5" fill="#22d3ee">
          <animateMotion dur="2.6s" repeatCount="indefinite" path="M 100,30 A 25,25 0 1,1 99.9,30 Z" />
        </circle>
      </svg>
      <span className="absolute bottom-2 right-2.5 font-mono text-[9px] text-cyan-300">α-synuclein · λ shift</span>
    </div>
  );
}

function PaperCard({ paper }: { paper: ResearchPaper }) {
  const [hovered, setHovered] = useState(false);

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="glass-panel group rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3 transition-all duration-300 hover:-translate-y-1 hover:border-[#3b82ff]/45"
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
          <span className="text-zinc-300">{paper.focus}</span>
          {paper.venue && (
            <span className="px-2 py-0.5 rounded-full bg-[#3b82ff]/20 border border-[#3b82ff]/45 text-[#bfdbfe] shrink-0">
              {paper.venue} · {paper.date}
            </span>
          )}
        </div>

        {paper.visualType === 'bloch' && <BlochVisual />}
        {paper.visualType === 'mri' && <MriScanVisual />}
        {paper.visualType === 'plasmonic' && <PlasmonicRingVisual />}

        <h3 className="text-sm sm:text-[15px] font-medium leading-snug text-zinc-100 group-hover:text-white">
          {paper.title}
        </h3>
      </div>

      <div className="pt-2 border-t border-white/[0.08] space-y-1">
        <div className="flex items-center justify-between font-mono text-[11px]">
          <span className="text-[#22d3ee]">{paper.role}</span>
          <span className="text-zinc-400">{hovered ? 'co-authored' : 'summary'}</span>
        </div>
        <p className="text-xs text-zinc-300 leading-relaxed">{paper.summary}</p>
      </div>
    </article>
  );
}

export function EducationScene() {
  const [activeGroupId, setActiveGroupId] = useState<string>(PROFILE.skills[1].id);
  const webglSupported = usePortfolioStore((s) => s.webglSupported);

  const selectedGroup =
    PROFILE.skills.find((s) => s.id === activeGroupId) ?? PROFILE.skills[0];
  const activeColor = COLOR_MAP[selectedGroup.color];

  return (
    <section
      aria-label="Education, Research and Technical Stack"
      className="relative h-full w-full flex flex-col items-center justify-start px-5 sm:px-8 lg:px-36 xl:px-40 pb-28 sm:pb-24 pt-20 overflow-y-auto overflow-x-hidden custom-scroll touch-pan-y"
    >
      <div className="relative z-20 w-full max-w-[1520px] space-y-5 my-auto">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="font-mono text-xs text-[#22d3ee] mb-1">~/education &amp; research</div>
            <h2 className="font-display text-[clamp(1.75rem,2.6vw,2.6rem)] font-bold tracking-tight text-white">
              Academic Foundation, Research &amp; Stack
            </h2>
          </div>
          <span className="font-mono text-xs text-zinc-300">
            {PROFILE.identity.location}
          </span>
        </div>

        {/* Row 1: Academic Timeline + About Me (7 cols) | 3D Skill Orb + Stack (5 cols) */}
        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between gap-5">
            {/* Academic Timeline */}
            <div className="glass-panel rounded-3xl p-5 sm:p-6 border border-[#3b82ff]/30 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-xs text-[#22d3ee]">
                  <GraduationCap className="h-4 w-4" />
                  <span>ACADEMIC TIMELINE</span>
                </div>
                <span className="font-mono text-[11px] text-zinc-400">2022 – 2028</span>
              </div>

              <div className="relative pl-6 space-y-4 before:content-[''] before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-[1px] before:bg-gradient-to-b before:from-[#3b82ff] before:to-[#22d3ee]/30">
                {PROFILE.education.map((edu, idx) => {
                  const realCoursework = (edu.coursework ?? []).filter((c) => !isTodoPlaceholder(c));
                  const realHonors = !isTodoPlaceholder(edu.honors) ? edu.honors : undefined;
                  const realStream = !isTodoPlaceholder(edu.stream) ? edu.stream : undefined;

                  return (
                    <div
                      key={edu.id}
                      className={`relative rounded-2xl p-4 sm:p-5 border transition-colors ${
                        idx === 0
                          ? 'bg-[#3b82ff]/12 border-[#3b82ff]/45'
                          : 'bg-white/[0.035] border-white/10'
                      }`}
                    >
                      <span
                        className={`absolute -left-[22px] top-6 h-3 w-3 rounded-full border-2 border-[#08080a] ${
                          idx === 0
                            ? 'bg-[#22d3ee] shadow-[0_0_12px_rgba(34,211,238,0.9)]'
                            : 'bg-[#3b82ff]'
                        }`}
                        aria-hidden="true"
                      />

                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs mb-1.5">
                        <span className="text-[#22d3ee] font-semibold">{edu.period}</span>
                        <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-zinc-100 text-[11px]">
                          {edu.scoreOrStanding}
                        </span>
                      </div>
                      <h3 className="font-display text-base sm:text-lg font-semibold text-white">
                        {edu.degree}
                        {edu.board ? ` (${edu.board})` : ''}
                      </h3>
                      <p className="text-sm text-zinc-200 mt-0.5">{edu.institution}</p>
                      <div className="font-mono text-xs text-zinc-400 mt-1.5">
                        {edu.folder} · {edu.status}
                        {realStream ? ` · ${realStream}` : ''}
                        {realHonors ? ` · ${realHonors}` : ''}
                      </div>
                      {realCoursework.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-2.5">
                          {realCoursework.map((course) => (
                            <span
                              key={course}
                              className="px-2 py-0.5 rounded-md bg-white/[0.06] border border-white/10 font-mono text-[11px] text-zinc-200"
                            >
                              {course}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* About & Career Goal */}
            <div className="glass-panel rounded-3xl p-5 sm:p-6 space-y-3 border border-white/10">
              <div className="flex items-center gap-2 font-mono text-xs text-[#a78bfa]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>ABOUT · {PROFILE.identity.fullName.toUpperCase()}</span>
              </div>
              <p className="text-sm sm:text-[15px] text-zinc-200 leading-relaxed">
                {PROFILE.identity.bio}
              </p>
              <div className="pt-2 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <p className="font-mono text-xs text-zinc-300">
                  Goal: <span className="text-white">{PROFILE.identity.careerGoal}</span>
                </p>
              </div>
              <div className="font-display text-lg sm:text-xl font-semibold tracking-tight bg-gradient-to-r from-white via-blue-100 to-cyan-200 bg-clip-text text-transparent">
                {PROFILE.identity.tagline}
              </div>
            </div>
          </div>

          {/* Right Column: 3D Constellation Orb + Technical Stack */}
          <div className="lg:col-span-5 glass-panel rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="text-zinc-300">~/technical-stack</span>
              <span style={{ color: activeColor }}>{selectedGroup.label}</span>
            </div>

            {webglSupported && (
              <div className="h-[130px] w-full rounded-2xl overflow-hidden bg-black/35 border border-white/[0.08]">
                <Canvas camera={{ position: [0, 0.2, 4.2], fov: 40 }} dpr={[1, 2]}>
                  <ambientLight intensity={0.85} />
                  <pointLight position={[3, 3, 4]} intensity={2.4} color="#ffffff" />
                  <ConstellationOrb activeColor={activeColor} />
                </Canvas>
              </div>
            )}

            <div className="flex flex-wrap gap-1.5">
              {PROFILE.skills.map((grp) => {
                const isSelected = grp.id === selectedGroup.id;
                const grpColor = COLOR_MAP[grp.color];
                return (
                  <button
                    key={grp.id}
                    type="button"
                    onMouseEnter={() => setActiveGroupId(grp.id)}
                    onClick={() => setActiveGroupId(grp.id)}
                    className={`px-3 py-1 rounded-full font-mono text-xs border transition-all ${
                      isSelected
                        ? 'text-white bg-white/10'
                        : 'text-zinc-300 border-white/10 bg-white/[0.03] hover:text-white'
                    }`}
                    style={
                      isSelected
                        ? { borderColor: grpColor, boxShadow: `0 0 12px ${grpColor}40` }
                        : undefined
                    }
                  >
                    {grp.label}
                  </button>
                );
              })}
            </div>

            <div className="pt-3 border-t border-white/[0.08]">
              <div className="flex items-center justify-between font-mono text-xs mb-2.5">
                <span style={{ color: activeColor }}>{selectedGroup.label}</span>
                <span className="text-zinc-400">{selectedGroup.items.length} skills</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {selectedGroup.items.map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-1 rounded-md bg-white/[0.06] border border-white/10 font-mono text-xs text-zinc-100"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Row 2: Research & Publications */}
        <div className="space-y-3 pt-1">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-display text-lg sm:text-xl font-semibold text-white">
              Research &amp; Publications
            </h3>
            <span className="font-mono text-xs text-zinc-300">
              Quantum ML · Medical Imaging · Biosensing
            </span>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {PROFILE.research.papers.map((paper) => (
              <PaperCard key={paper.id} paper={paper} />
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="font-mono text-xs text-zinc-400 mr-1">interests:</span>
            {PROFILE.research.interests.map((interest, idx) => (
              <span
                key={interest}
                className="px-3 py-1 rounded-full glass-pill font-mono text-xs text-zinc-200"
                style={{
                  borderColor:
                    idx % 3 === 0
                      ? 'rgba(59,130,255,0.32)'
                      : idx % 3 === 1
                      ? 'rgba(139,92,246,0.32)'
                      : 'rgba(34,211,238,0.32)',
                }}
              >
                {interest}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
