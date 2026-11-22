import { MapPin } from 'lucide-react'

const gallery = [
  {
    src: '/gallery-basement-kitchen.webp',
    alt: 'Finished legal basement apartment kitchenette in Brampton',
    tag: 'Legal Basement',
    city: 'Brampton',
  },
  {
    src: '/gallery-open-concept.webp',
    alt: 'Open-concept main floor after load-bearing wall removal in Mississauga',
    tag: 'Wall Removal',
    city: 'Mississauga',
  },
  {
    src: '/gallery-addition-exterior.webp',
    alt: 'Modern two-storey home addition with brick facade in Toronto',
    tag: 'Home Addition',
    city: 'Toronto',
  },
  {
    src: '/gallery-custom-home.webp',
    alt: 'Custom home build with modern farmhouse exterior in Caledon',
    tag: 'Custom Home',
    city: 'Caledon',
  },
  {
    src: '/gallery-garden-suite.webp',
    alt: 'Detached garden suite backyard home in Vaughan',
    tag: 'Garden Suite',
    city: 'Vaughan',
  },
  {
    src: '/gallery-kitchen-remodel.webp',
    alt: 'Interior design kitchen remodel with island and brass fixtures in Markham',
    tag: 'Interior Design',
    city: 'Markham',
  },
  {
    src: '/gallery-basement-living.webp',
    alt: 'Finished basement living room of a second dwelling unit in Brampton',
    tag: 'Legal Basement',
    city: 'Brampton',
  },
  {
    src: '/gallery-commercial.webp',
    alt: 'Commercial office fit-out with glass meeting rooms in Toronto',
    tag: 'Commercial Fit-Out',
    city: 'Toronto',
  },
  {
    src: '/gallery-bathroom.webp',
    alt: 'Renovated modern bathroom with walk-in glass shower in Mississauga',
    tag: 'Interior Design',
    city: 'Mississauga',
  },
]

export default function Gallery() {
  return (
    <section className="bg-sand-50 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-gold-600">Project Gallery</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">
              Recent work across the GTA.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ink-500">
            Every photo is a project we permitted and our clients built—basements, additions,
            custom homes, and commercial spaces.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {gallery.map((g, i) => (
            <figure
              key={g.src}
              className={`group relative overflow-hidden rounded-2xl shadow-sm transition-all hover:shadow-xl hover:shadow-brand-950/10 ${
                i === 0 || i === 5 ? 'col-span-2 row-span-2' : ''
              }`}
            >
              <img
                src={g.src}
                alt={g.alt}
                loading="lazy"
                className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                  i === 0 || i === 5 ? 'h-full min-h-[240px]' : 'aspect-[4/5]'
                }`}
              />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-brand-950/85 to-transparent px-3.5 pb-3 pt-8">
                <span className="text-xs font-semibold text-white">{g.tag}</span>
                <span className="flex items-center gap-1 text-[10px] font-medium text-brand-100">
                  <MapPin className="h-3 w-3" /> {g.city}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
