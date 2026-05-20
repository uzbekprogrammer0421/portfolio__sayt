import { useEffect, useState } from "react"
import { DATA } from "../data/portfolioData"
import useScrollSpy from "../hooks/useScrollSpy"
import SectionHeader from "../components/SectionHeader"
import SkillBar from "../components/SkillBar"
import ProjectCard from "../components/ProjectsCard"
import ContactForm from "../components/ContactForm"

const NAV_ITEMS = ["Haqida", "Ko'nikmalar", "Tajriba", "Loyihalar", "Ta'lim"]
const NAV_IDS   = ["haqida", "konikma", "tajriba", "loyihalar", "talim"]

export default function Portfolio() {
  const activeSection = useScrollSpy()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40)
    window.addEventListener("scroll", h, { passive: true })
    return () => window.removeEventListener("scroll", h)
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
    setMenuOpen(false)
  }

  return (
    <>
      {/* ── NAV ── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#050b14]/90 backdrop-blur-md border-b border-slate-800"
            : "bg-transparent"
        }`}
      >
        <div className="flex items-center justify-between px-4 sm:px-8 h-[60px] sm:h-[70px]">
          <span className="font-syne font-extrabold text-lg text-white tracking-tight">
            AA<span className="text-teal-400">.</span>
          </span>

          {/* Desktop nav */}
          <div className="hidden md:flex gap-8">
            {NAV_ITEMS.map((item, i) => (
              <button
                key={item}
                onClick={() => scrollTo(NAV_IDS[i])}
                className={`font-syne font-semibold text-sm tracking-wide transition-colors cursor-pointer bg-transparent border-none ${
                  activeSection === i ? "text-teal-400" : "text-slate-500 hover:text-teal-400"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => scrollTo("aloqa")}
              className="btn-primary hidden sm:block"
            >
              Bog'lanish
            </button>

            {/* Hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden flex flex-col gap-[5px] p-2 cursor-pointer bg-transparent border-none"
              aria-label="Menu"
            >
              <span className={`block w-5 h-0.5 bg-slate-400 transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
              <span className={`block w-5 h-0.5 bg-slate-400 transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`block w-5 h-0.5 bg-slate-400 transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-[#050b14]/95 backdrop-blur-md border-b border-slate-800 px-4 py-4 flex flex-col gap-1">
            {NAV_ITEMS.map((item, i) => (
              <button
                key={item}
                onClick={() => scrollTo(NAV_IDS[i])}
                className={`font-syne font-semibold text-sm tracking-wide transition-colors cursor-pointer bg-transparent border-none text-left py-2.5 px-3 rounded-lg ${
                  activeSection === i
                    ? "text-teal-400 bg-teal-400/10"
                    : "text-slate-400 hover:text-teal-400"
                }`}
              >
                {item}
              </button>
            ))}
            <button
              onClick={() => scrollTo("aloqa")}
              className="btn-primary mt-2 w-full"
            >
              Bog'lanish
            </button>
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <section
        id="haqida"
        className="relative min-h-screen flex items-center overflow-hidden px-4 sm:px-6 pt-[60px] sm:pt-[70px]"
      >
        {/* bg decorations */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_70%_50%,#00d4aa08,transparent)]" />
        <div className="absolute top-[10%] right-[8%] w-[200px] sm:w-[400px] h-[200px] sm:h-[400px] rounded-full border border-slate-800 animate-[spin_40s_linear_infinite]" />
        <div className="absolute top-[15%] right-[12%] w-[140px] sm:w-[280px] h-[140px] sm:h-[280px] rounded-full border border-sky-500/10 animate-[spin_25s_linear_infinite_reverse]" />

        <div className="max-w-6xl mx-auto w-full grid md:grid-cols-2 items-center gap-8 md:gap-16 py-12 md:py-0">
          {/* left */}
          <div className="animate-fadeUp order-2 md:order-1">
            {/* badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-400/10 border border-teal-400/20 mb-5">
              <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
              <span className="font-mono text-[11px] text-teal-400 tracking-widest">ISHGA TAYYOR</span>
            </div>

            <h1 className="font-syne font-extrabold text-3xl sm:text-4xl md:text-5xl text-white leading-tight tracking-tight mb-3">
              {DATA.name}
            </h1>
            <h2 className="font-mono text-base sm:text-lg text-teal-400 font-normal mb-4">
              {"{" + DATA.role + "}"}
            </h2>
            <p className="text-slate-500 text-base leading-relaxed max-w-md mb-8">
              {DATA.tagline}
            </p>

            <div className="flex gap-3 flex-wrap mb-8">
              <button onClick={() => scrollTo("loyihalar")} className="btn-primary">
                Loyihalarni ko'rish
              </button>
              <button onClick={() => scrollTo("aloqa")} className="btn-outline">
                Aloqa
              </button>
            </div>

            <div className="flex gap-6 sm:gap-8">
              {[
                { label: "1+", sub: "Yil o'rganish" },
                { label: "5+", sub: "Loyihalar" },
                { label: "∞", sub: "Ishtiyoq" },
              ].map((s) => (
                <div key={s.sub}>
                  <div className="font-syne font-extrabold text-2xl sm:text-3xl text-white">{s.label}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{s.sub}</div>
                </div>
              ))}
            </div>
          </div>

          {/* right — avatar */}
          <div className="flex justify-center order-1 md:order-2 animate-[float_6s_ease-in-out_infinite]">
            <div className="relative w-56 h-56 sm:w-72 sm:h-72 md:w-80 md:h-80">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-teal-400/20 to-sky-500/20 border border-teal-400/10" />
              <div className="absolute inset-5 rounded-full bg-gradient-to-br from-slate-900 to-[#090f1a] flex flex-col items-center justify-center overflow-hidden">
                <div className="text-6xl sm:text-7xl md:text-8xl leading-none">👨‍💻</div>
                <div className="font-syne font-extrabold text-white text-base sm:text-lg mt-2">
                  {DATA.name.split(" ")[0]}
                </div>
                <div className="font-mono text-teal-400 text-xs">Frontend Dev</div>
              </div>
              {/* floating badges — only on sm+ */}
              {[
                { label: "React", style: "left-[-16px] top-[35px]", color: "#61dafb" },
                { label: "TypeScript", style: "right-[-24px] top-[55px]", color: "#3178c6" },
                { label: "Next.js", style: "left-[20px] bottom-[15px]", color: "#ffffff" },
              ].map((b) => (
                <div
                  key={b.label}
                  style={{ color: b.color, borderColor: `${b.color}44` }}
                  className={`absolute ${b.style} hidden sm:block bg-slate-900 border rounded-lg px-2.5 py-1.5 font-mono text-[10px] sm:text-[11px] font-semibold`}
                >
                  {b.label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 bg-[#070d18]">
        <div className="max-w-3xl mx-auto">
          <SectionHeader label="HAQIMDA" title="Kim men?" />
          <p className="text-slate-400 text-base leading-8 whitespace-pre-line">{DATA.about}</p>
          <div className="flex flex-wrap gap-4 sm:gap-6 mt-8">
            {[
              { icon: "📧", val: DATA.email },
              { icon: "📱", val: DATA.phone },
              { icon: "📍", val: "Toshkent, O'zbekiston" },
            ].map((c) => (
              <div key={c.val} className="flex items-center gap-2 text-slate-500 text-sm break-all">
                <span>{c.icon}</span>
                <span>{c.val}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section id="konikma" className="py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <SectionHeader label="KO'NIKMALAR" title="Nima bilan ishlayman?" />
          <div className="grid sm:grid-cols-2 gap-x-12">
            {DATA.skills.map((s, i) => (
              <SkillBar key={s.name} name={s.name} level={s.level} delay={i * 100} />
            ))}
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE ── */}
      <section id="tajriba" className="py-16 sm:py-24 px-4 sm:px-6 bg-[#070d18]">
        <div className="max-w-3xl mx-auto">
          <SectionHeader label="TAJRIBA" title="Ish tarixi" />
          {DATA.experience.length === 0 ? (
            <div className="p-8 sm:p-10 bg-slate-900 border border-dashed border-slate-800 rounded-2xl text-center">
              <div className="text-4xl sm:text-5xl mb-4">🚀</div>
              <p className="font-syne font-semibold text-slate-500">Ish tarixi mavjud emas</p>
              <p className="text-slate-600 text-sm mt-1">
                Hozircha o'qish va o'z loyihalarim ustida ishlayapman
              </p>
            </div>
          ) : (
            <div className="relative">
              <div className="absolute left-[11px] top-0 bottom-0 w-0.5 bg-gradient-to-b from-teal-400 via-sky-500 to-violet-500" />
              {DATA.experience.map((ex, i) => (
                <div key={i} className="flex gap-6 sm:gap-8 mb-10">
                  <div className="shrink-0 w-6 h-6 rounded-full bg-[#050b14] border-2 border-teal-400 mt-0.5" />
                  <div>
                    <div className="font-mono text-xs text-teal-400 mb-1">{ex.period}</div>
                    <h3 className="font-syne font-bold text-base sm:text-lg text-slate-100 mb-0.5">{ex.role}</h3>
                    <div className="text-slate-500 text-sm mb-2">{ex.company}</div>
                    <p className="text-slate-400 text-sm leading-relaxed">{ex.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="loyihalar" className="py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <SectionHeader label="LOYIHALAR" title="Nima yaratdim?" />
          <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
            {DATA.projects.map((p, i) => (
              <ProjectCard key={p.title} p={p} idx={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── EDUCATION ── */}
      <section id="talim" className="py-16 sm:py-24 px-4 sm:px-6 bg-[#070d18]">
        <div className="max-w-3xl mx-auto">
          <SectionHeader label="TA'LIM" title="O'qish tarixi" />
          {DATA.education.map((e, i) => (
            <div
              key={i}
              className="flex flex-wrap justify-between items-start gap-3 p-5 sm:p-6 bg-slate-900 border border-slate-800 rounded-xl mb-3"
            >
              <div>
                <h3 className="font-syne font-bold text-slate-100 mb-1">{e.school}</h3>
                <p className="text-slate-500 text-sm">{e.degree}</p>
              </div>
              <span className="font-mono text-xs text-teal-400 whitespace-nowrap">{e.period}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="aloqa" className="py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-2xl mx-auto">
          <SectionHeader label="ALOQA" title="Gaplashaylik!" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-8">
            {[
              { icon: "📧", label: "Email", val: DATA.email, href: `mailto:${DATA.email}` },
              { icon: "📱", label: "Telefon", val: DATA.phone, href: `tel:${DATA.phone}` },
              { icon: "💬", label: "Telegram", val: "@Abdullayev_developer_uz", href: DATA.telegram },
              { icon: "🐙", label: "GitHub", val: "Abdullayev-developer", href: DATA.github },
            ].map((c) => (
              <a
                key={c.label}
                href={c.href}
                target="_blank"
                rel="noreferrer"
                className="contact-card group flex items-center gap-3 sm:gap-4 p-4 bg-slate-900 border border-slate-800 hover:border-teal-400 rounded-xl transition-colors no-underline"
              >
                <span className="text-xl sm:text-2xl flex-shrink-0">{c.icon}</span>
                <div className="min-w-0">
                  <div className="font-syne font-semibold text-xs text-slate-500 tracking-widest mb-0.5 uppercase">
                    {c.label}
                  </div>
                  <div className="text-slate-400 text-sm truncate">{c.val}</div>
                </div>
              </a>
            ))}
          </div>
          <ContactForm />
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="py-8 border-t border-slate-800 text-center px-4">
        <p className="font-mono text-xs text-slate-700">
          © {new Date().getFullYear()} {DATA.name} — Sevgi bilan yaratilgan 💚
        </p>
      </footer>
    </>
  )
}
