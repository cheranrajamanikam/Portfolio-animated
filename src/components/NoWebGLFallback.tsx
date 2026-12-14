import { computeDuration, PROFILE } from '../data/profile';

export function NoWebGLFallback() {
  return (
    <main className="min-h-screen w-full overflow-y-auto bg-[#08080a] text-zinc-100 px-6 py-16 max-w-5xl mx-auto space-y-10">
      <header className="flex flex-col sm:flex-row sm:items-center gap-5">
        <img
          src={PROFILE.identity.heroPortrait.src}
          alt={PROFILE.identity.heroPortrait.alt}
          className="h-28 w-24 rounded-2xl object-cover border border-white/15 img-crisp"
        />
        <div>
          <h1 className="font-display text-3xl font-bold">{PROFILE.identity.fullName}</h1>
          <p className="font-mono text-sm text-zinc-300">{PROFILE.identity.roleLine}</p>
          <p className="text-sm text-zinc-300 mt-2">{PROFILE.identity.bio}</p>
        </div>
      </header>

      <section className="space-y-3" id="education">
        <h2 className="font-mono text-sm text-[#22d3ee]">~/education</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {PROFILE.education.map((edu) => (
            <div key={edu.id} className="glass-panel rounded-xl p-4 space-y-1">
              <div className="font-medium text-white">{edu.degree}</div>
              <div className="text-xs text-zinc-300">{edu.institution}</div>
              <div className="font-mono text-xs text-[#22d3ee]">
                {edu.period} · {edu.scoreOrStanding}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3" id="experience">
        <h2 className="font-mono text-sm text-[#3b82ff]">~/experience</h2>
        {PROFILE.experience.map((e) => (
          <div key={e.id} className="glass-panel rounded-xl p-4 space-y-1.5">
            <div className="font-medium text-white">
              {e.company} — {e.role} ({e.displayRange} · {computeDuration(e.startDate, e.endDate)})
            </div>
            <p className="text-sm text-zinc-300">{e.summary}</p>
          </div>
        ))}
      </section>

      <section className="space-y-3" id="projects">
        <h2 className="font-mono text-sm text-[#3b82ff]">~/projects</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {PROFILE.projects.map((p) => (
            <div key={p.slug} className="glass-panel rounded-xl p-4 space-y-2">
              <div className="font-medium text-white">{p.title} · {p.tag}</div>
              <p className="text-xs text-zinc-300">{p.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3" id="certifications">
        <h2 className="font-mono text-sm text-[#a78bfa]">~/certifications &amp; awards</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {PROFILE.achievements.highlights.map((h) => (
            <div key={h.id} className="glass-panel rounded-xl p-4">
              <div className="font-medium text-white">{h.detail}</div>
            </div>
          ))}
          {PROFILE.achievements.certifications.map((c) => (
            <div key={c.name} className="glass-panel rounded-xl p-4">
              <div className="font-medium text-white">{c.name}</div>
              <div className="font-mono text-xs text-zinc-400">{c.issuer} · {c.date}</div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
