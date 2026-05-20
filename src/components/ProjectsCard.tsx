import { useState } from "react"

type Props = {
  p: {
    title: string
    desc: string
    tech: string[]
    color: string
    vercel?: string
    github?: string
  }
  idx: number
}

export default function ProjectCard({ p, idx }: Props) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        border: `1px solid ${hovered ? p.color : "#1e293b"}`,
        boxShadow: hovered ? `0 20px 40px ${p.color}22` : "none",
        transform: hovered ? "translateY(-4px)" : "none",
        transition: "all 0.35s ease",
      }}
      className="relative bg-[#090f1a] rounded-2xl p-5 sm:p-8 overflow-hidden cursor-pointer"
    >
      {/* glow corner */}
      <div
        style={{ background: `radial-gradient(circle, ${p.color}18, transparent 70%)` }}
        className="absolute top-0 right-0 w-32 h-32 rounded-tr-2xl"
      />

      {/* badge */}
      <div
        style={{ background: `${p.color}20`, color: p.color }}
        className="inline-block px-3 py-1 rounded-full font-mono text-[11px] font-bold tracking-wider mb-4"
      >
        LOYIHA {String(idx + 1).padStart(2, "0")}
      </div>

      <h3 className="font-syne font-extrabold text-lg sm:text-xl text-slate-100 mb-2">{p.title}</h3>
      <p className="text-slate-400 text-sm leading-relaxed mb-5">{p.desc}</p>

      <div className="flex flex-wrap gap-2 mb-5">
        {p.tech.map((t) => (
          <span
            key={t}
            className="px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-500 font-mono text-[11px]"
          >
            {t}
          </span>
        ))}
      </div>

      {/* Links */}
      <div className="flex flex-wrap gap-3">
        {p.vercel && (
          <a
            href={p.vercel}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            style={{ background: `${p.color}20`, color: p.color, borderColor: `${p.color}40` }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold hover:opacity-80 transition-opacity no-underline"
          >
            <svg width="14" height="14" viewBox="0 0 76 65" fill="currentColor">
              <path d="M37.5274 0L75.0548 65H0L37.5274 0Z" />
            </svg>
            Vercel
          </a>
        )}
        {p.github && (
          <a
            href={p.github}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-700 text-slate-400 text-xs font-semibold hover:text-slate-200 hover:border-slate-500 transition-colors no-underline"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
            </svg>
            GitHub
          </a>
        )}
      </div>
    </div>
  )
}
