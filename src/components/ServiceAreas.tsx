import { MapPin } from 'lucide-react'

const areas = [
  { city: 'Brampton', note: 'Legal basement & duplex conversions' },
  { city: 'Mississauga', note: 'Additions & laneway suites' },
  { city: 'Toronto', note: 'Custom homes & change of use' },
  { city: 'Vaughan', note: 'Garden suites & additions' },
  { city: 'Markham', note: 'Interior design & fit-outs' },
  { city: 'Caledon', note: 'Custom homes & country lots' },
]

export default function ServiceAreas() {
  return (
    <section id="areas" className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-gold-600">Service Areas</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">
              Local engineers, local bylaw expertise.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ink-500">
            We know each municipality\u2019s permit reviewers, submission portals, and bylaw quirks—because we
            work in them every day.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {areas.map(({ city, note }) => (
            <div
              key={city}
              className="rounded-2xl border border-sand-200 bg-sand-50 p-4 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-950/5"
            >
              <MapPin className="h-5 w-5 text-gold-500" />
              <h3 className="mt-3 text-sm font-semibold text-ink-900">{city}</h3>
              <p className="mt-1 text-[11px] leading-snug text-ink-500">{note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
