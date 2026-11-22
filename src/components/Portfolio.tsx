import { useState } from 'react'
import { MapPin, Clock, ArrowRight } from 'lucide-react'

const projects = [
  {
    title: 'Legal Basement Apartment',
    city: 'Brampton, ON',
    timeline: 'Approved in 18 days',
    plan: '/portfolio-basement-plan.webp',
    photo: '/portfolio-basement-photo.webp',
    planAlt: 'CAD floor plan of a legal basement apartment in Brampton',
    photoAlt: 'Finished legal basement apartment with modern kitchenette in Brampton',
  },
  {
    title: 'Load-Bearing Wall Removal',
    city: 'Mississauga, ON',
    timeline: 'Stamped in 6 business days',
    plan: '/portfolio-wallremoval-plan.webp',
    photo: '/portfolio-wallremoval-photo.webp',
    planAlt: 'Structural drawing showing steel beam design for wall removal in Mississauga',
    photoAlt: 'Open-concept main floor after load-bearing wall removal in Mississauga',
  },
  {
    title: 'Two-Storey Home Addition',
    city: 'Toronto, ON',
    timeline: 'Approved in 26 days',
    plan: '/portfolio-addition-plan.webp',
    photo: '/portfolio-addition-photo.webp',
    planAlt: 'Architectural elevation drawing of a two-storey home addition in Toronto',
    photoAlt: 'Completed two-storey home addition with matching brick facade in Toronto',
  },
]

export default function Portfolio() {
  const [flipped, setFlipped] = useState<boolean[]>(projects.map(() => false))

  const toggle = (i: number) =>
    setFlipped((f) => f.map((v, j) => (j === i ? !v : v)))

  return (
    <section id="projects" className="bg-slate-50 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-amber-accent-dark">Permit to Reality</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy-950 sm:text-4xl">
            From stamped drawing to finished space.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Real HNS projects—click any card to flip between the permit drawing and the completed build.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {projects.map((p, i) => (
            <button
              key={p.title}
              onClick={() => toggle(i)}
              className="group text-left"
              aria-label={`Toggle between drawing and photo for ${p.title}`}
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-md transition-shadow group-hover:shadow-xl">
                <img
                  src={p.plan}
                  alt={p.planAlt}
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 ${flipped[i] ? 'scale-105 opacity-0' : 'opacity-100'}`}
                />
                <img
                  src={p.photo}
                  alt={p.photoAlt}
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 ${flipped[i] ? 'scale-100 opacity-100' : 'scale-105 opacity-0'}`}
                />
                <span className="absolute left-3 top-3 rounded-full bg-navy-950/80 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur">
                  {flipped[i] ? 'Built Result' : 'Permit Drawing'}
                </span>
              </div>
              <div className="mt-4 flex items-center justify-between gap-3 px-1">
                <div>
                  <h3 className="text-base font-semibold text-navy-950">{p.title}</h3>
                  <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                    <MapPin className="h-3.5 w-3.5" /> {p.city}
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-semibold text-emerald-800">
                  <Clock className="h-3 w-3" /> {p.timeline}
                </span>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-10">
          <a
            href="#quote"
            onClick={() => document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-2 text-sm font-semibold text-amber-accent-dark hover:text-navy-900"
          >
            Start your project <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
