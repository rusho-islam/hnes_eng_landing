import { useEffect, useState } from 'react'
import { BadgeCheck, Star, ShieldCheck, Timer, ArrowRight, ChevronDown } from 'lucide-react'

const slides = [
  { src: '/hero-home-2.webp', alt: 'Modern custom home in the GTA at twilight designed by AUVRA Design & Permits' },
  { src: '/gallery-addition-exterior.webp', alt: 'Two-storey home addition with matching brick facade in Toronto' },
  { src: '/gallery-open-concept.webp', alt: 'Open-concept main floor after load-bearing wall removal in Mississauga' },
  { src: '/gallery-custom-home.webp', alt: 'New custom home with modern farmhouse exterior in Caledon' },
]

const trustItems = [
  { icon: BadgeCheck, label: 'City-Approved Permit Drawings' },
  { icon: Star, label: '5.0 ★ HomeStars & Google Rated' },
  { icon: ShieldCheck, label: 'Permit Approval Support Guarantee' },
  { icon: Timer, label: '5–7 Day Turnaround Available' },
]

const SLIDE_MS = 6000

export default function Hero() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % slides.length), SLIDE_MS)
    return () => clearInterval(id)
  }, [])

  return (
    <section id="top" className="relative isolate overflow-hidden bg-brand-950">
      {slides.map((slide, i) => (
        <div
          key={slide.src}
          className={`absolute inset-0 -z-20 transition-opacity duration-[1600ms] ease-in-out ${i === active ? 'opacity-100' : 'opacity-0'}`}
          aria-hidden={i !== active}
        >
          <img
            src={slide.src}
            alt={slide.alt}
            className={`h-full w-full object-cover ${i === active ? 'hero-slide' : ''}`}
          />
        </div>
      ))}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-950 via-brand-950/85 to-brand-950/30" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-brand-950 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 pb-28 pt-32 sm:px-6 sm:pt-40 lg:px-8 lg:pb-36">
        <div className="max-w-2xl">
          <p
            className="hero-reveal inline-flex items-center gap-2 rounded-full border border-brand-200/30 bg-brand-900/60 px-4 py-1.5 text-xs font-medium text-brand-100 backdrop-blur"
            style={{ animationDelay: '150ms' }}
          >
            <BadgeCheck className="h-4 w-4 text-gold-400" />
            Experienced Architectural & Permit Design Team · Serving Brampton, Mississauga &amp; GTA
          </p>

          <h1
            className="hero-reveal mt-6 text-4xl font-bold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]"
            style={{ animationDelay: '320ms' }}
          >
            Fast, City-Approved Architectural Permit Drawings Across the GTA.
          </h1>

          <p
            className="hero-reveal mt-5 text-base leading-relaxed text-brand-100 sm:text-lg"
            style={{ animationDelay: '500ms' }}
          >
            From legal basement suites and load-bearing wall removals to custom homes and interior
            layouts—we deliver OBC-compliant, permit-ready drawings without municipal delays.
          </p>

          <div className="hero-reveal mt-8 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: '680ms' }}>
            <a
              href="#instant-quote"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gold-400 px-6 py-3.5 text-base font-semibold text-brand-950 shadow-lg shadow-gold-500/30 transition-all hover:-translate-y-0.5 hover:bg-gold-500"
            >
              Check My Project Feasibility
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-xl border border-white/25 bg-white/5 px-6 py-3.5 text-base font-semibold text-white backdrop-blur transition-colors hover:bg-white/15"
            >
              View Approved Projects
            </a>
          </div>

          <div className="hero-reveal mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4" style={{ animationDelay: '860ms' }}>
            {trustItems.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-brand-900/50 px-3 py-2.5 backdrop-blur"
              >
                <Icon className="h-4 w-4 shrink-0 text-gold-400" />
                <span className="text-[11px] font-medium leading-tight text-brand-100">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div
        className="hero-reveal absolute bottom-8 right-6 hidden flex-col items-center gap-2 lg:flex"
        style={{ animationDelay: '1100ms' }}
        aria-hidden
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-200 [writing-mode:vertical-rl]">Scroll</span>
        <span className="flex h-9 w-6 items-start justify-center rounded-full border border-white/30 pt-1.5">
          <ChevronDown className="scroll-dot h-3 w-3 text-white/70" />
        </span>
      </div>
    </section>
  )
}
