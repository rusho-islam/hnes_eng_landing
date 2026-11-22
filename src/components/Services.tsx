import { Layers, Ruler, Home, TreePine, Paintbrush, Store, ArrowRight } from 'lucide-react'

const services = [
  {
    icon: Layers,
    title: 'Legal Basement Permits',
    outcome: 'Turn your basement into a legal, rentable second dwelling unit.',
    timeline: 'Drawings in 5–10 business days',
  },
  {
    icon: Ruler,
    title: 'Load-Bearing Wall Removal',
    outcome: 'Open up your main floor with engineered beam design.',
    timeline: 'Stamped letter in 5–7 business days',
  },
  {
    icon: Home,
    title: 'Home Additions & Custom Homes',
    outcome: 'Full architectural and structural permit sets, ready to build.',
    timeline: 'Drawings in 10–15 business days',
  },
  {
    icon: TreePine,
    title: 'Garden Suites & Laneway Houses',
    outcome: 'Add a detached suite and unlock your lot\u2019s full potential.',
    timeline: 'Drawings in 10–15 business days',
  },
  {
    icon: Paintbrush,
    title: 'Interior Design & Space Planning',
    outcome: 'Functional, beautiful layouts with 3D visualization.',
    timeline: 'Concepts in 5–7 business days',
  },
  {
    icon: Store,
    title: 'Commercial Fit-Outs & Change of Use',
    outcome: 'Occupancy changes and retail build-outs done by the book.',
    timeline: 'Drawings in 10–15 business days',
  },
]

export default function Services({ onQuote }: { onQuote: () => void }) {
  return (
    <section id="services" className="bg-slate-50 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-amber-accent-dark">Our Services</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy-950 sm:text-4xl">
            Every permit drawing you need, under one roof.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            One team for architecture, interior design, and structural engineering—stamped by a
            PEO-certified P.Eng. and built for first-time city approval.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, outcome, timeline }) => (
            <button
              key={title}
              onClick={onQuote}
              className="group relative flex flex-col rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-sm transition-all hover:-translate-y-1 hover:border-navy-300 hover:shadow-xl hover:shadow-navy-950/10"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-100 text-navy-700 transition-colors group-hover:bg-amber-accent group-hover:text-white">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-navy-950">{title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{outcome}</p>
              <p className="mt-4 text-xs font-medium text-navy-500">{timeline}</p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-amber-accent-dark">
                Learn More <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
