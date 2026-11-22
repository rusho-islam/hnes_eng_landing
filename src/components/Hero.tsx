import { BadgeCheck, Star, ShieldCheck, Timer, ArrowRight } from 'lucide-react'

const trustItems = [
  { icon: BadgeCheck, label: 'PEO Licensed (P.Eng.)' },
  { icon: Star, label: '5.0 ★ HomeStars & Google Rated' },
  { icon: ShieldCheck, label: '100% Permit Approval Guarantee' },
  { icon: Timer, label: '5–7 Day Turnaround Available' },
]

export default function Hero({ onQuote }: { onQuote: () => void }) {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-navy-950">
      <img
        src="/hero-home.webp"
        alt="Modern custom home in the Greater Toronto Area designed by HNS Engineering"
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-40"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-950/85 to-navy-950/40" />

      <div className="mx-auto max-w-7xl px-4 pb-20 pt-32 sm:px-6 sm:pt-40 lg:px-8 lg:pb-28">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-navy-300/30 bg-navy-900/60 px-4 py-1.5 text-xs font-medium text-navy-100 backdrop-blur">
            <BadgeCheck className="h-4 w-4 text-amber-accent" />
            PEO-Certified Professional Engineers (P.Eng.) · Serving Brampton, Mississauga &amp; GTA
          </p>

          <h1 className="mt-6 text-4xl font-bold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
            Fast, City-Approved Architectural &amp; Structural Permit Drawings Across the GTA.
          </h1>

          <p className="mt-5 text-base leading-relaxed text-navy-100 sm:text-lg">
            From legal basement suites and load-bearing wall removals to custom homes and interior
            layouts—we deliver OBC-compliant, P.Eng.-stamped drawings without municipal delays.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={onQuote}
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-amber-accent px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-amber-accent/30 transition-all hover:-translate-y-0.5 hover:bg-amber-accent-dark"
            >
              Check My Project Feasibility
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-xl border border-white/25 bg-white/5 px-6 py-3.5 text-base font-semibold text-white backdrop-blur transition-colors hover:bg-white/15"
            >
              View Approved Projects
            </a>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {trustItems.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-navy-900/50 px-3 py-2.5 backdrop-blur"
              >
                <Icon className="h-4.5 w-4.5 shrink-0 text-amber-accent" />
                <span className="text-[11px] font-medium leading-tight text-navy-100">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
