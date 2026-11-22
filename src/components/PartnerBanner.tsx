import { Handshake, Timer, FileBadge, PhoneCall, ArrowRight } from 'lucide-react'

const benefits = [
  {
    icon: Timer,
    title: 'Priority 5–7 Day Queue',
    desc: 'Partner projects jump the line. Predictable turnaround you can schedule crews around.',
  },
  {
    icon: FileBadge,
    title: 'White-Label Drawing Sets',
    desc: 'Interior designers can deliver P.Eng.-stamped sets under their own brand.',
  },
  {
    icon: PhoneCall,
    title: 'Pre-Listing Feasibility Calls',
    desc: 'Realtors: confirm duplex, garden suite, or addition potential before your client offers.',
  },
]

export default function PartnerBanner() {
  return (
    <section id="partners" className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl bg-navy-900">
          <div className="grid gap-10 p-8 sm:p-12 lg:grid-cols-[1fr_auto] lg:items-center lg:p-14">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-amber-accent/15 px-3.5 py-1.5 text-xs font-semibold text-amber-accent">
                <Handshake className="h-3.5 w-3.5" /> For General Contractors, Realtors &amp; Interior Designers
              </p>
              <h2 className="mt-5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Need a P.Eng. backend that never stalls your projects?
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-navy-200 sm:text-base">
                Join our partner program for priority turnaround, co-branded drawing sets, and
                feasibility support before your clients commit. Repeat-volume pricing available.
              </p>
              <div className="mt-8 grid gap-5 sm:grid-cols-3">
                {benefits.map(({ icon: Icon, title, desc }) => (
                  <div key={title}>
                    <Icon className="h-6 w-6 text-amber-accent" />
                    <h3 className="mt-3 text-sm font-semibold text-white">{title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-navy-300">{desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:pl-8">
              <a
                href="#quote"
                onClick={() => document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' })}
                className="group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-amber-accent px-7 py-4 text-base font-semibold text-white shadow-lg shadow-amber-accent/25 transition-all hover:-translate-y-0.5 hover:bg-amber-accent-dark"
              >
                Become a Partner
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <p className="mt-3 text-center text-xs text-navy-300">Or call 437-696-1284</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
