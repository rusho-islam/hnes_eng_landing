import { useEffect, useState } from 'react'
import { Menu, X, Phone, FileText, ChevronDown, Building2, Ruler, TreePine, Paintbrush, Store, Home, Layers } from 'lucide-react'

const services = [
  { icon: Layers, label: 'Legal Basement Permits', desc: 'Second dwelling unit permits & egress compliance' },
  { icon: Ruler, label: 'Load-Bearing Wall Removal', desc: 'Beam calculations & P.Eng. stamped letters' },
  { icon: Home, label: 'Additions & Custom Homes', desc: 'Full architectural & structural permit sets' },
  { icon: TreePine, label: 'Garden Suites & Laneway Homes', desc: 'Detached unit design & zoning approvals' },
  { icon: Paintbrush, label: 'Interior Design & Space Planning', desc: 'Layouts, finishes & 3D visualization' },
  { icon: Store, label: 'Commercial Fit-Outs & Change of Use', desc: 'Occupancy changes & retail build-outs' },
]

export default function Header({ onQuote }: { onQuote: () => void }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`transition-all duration-300 ${
          scrolled || mobileOpen
            ? 'bg-navy-950/95 shadow-lg shadow-navy-950/30 backdrop-blur'
            : 'bg-gradient-to-b from-navy-950/80 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#top" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-accent font-bold text-white">
              <Building2 className="h-5 w-5" />
            </span>
            <span className="leading-tight">
              <span className="block text-base font-bold tracking-tight text-white">HNS Engineering</span>
              <span className="block text-[10px] font-medium uppercase tracking-[0.18em] text-navy-200">Inc. · P.Eng. Certified</span>
            </span>
          </a>

          <nav className="hidden items-center gap-7 lg:flex">
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button className="flex items-center gap-1 py-5 text-sm font-medium text-navy-100 transition-colors hover:text-white">
                Services <ChevronDown className={`h-3.5 w-3.5 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
              </button>
              <div
                className={`absolute left-1/2 top-full w-[560px] -translate-x-1/2 pt-2 transition-all duration-200 ${
                  servicesOpen ? 'visible opacity-100' : 'invisible -translate-y-1 opacity-0'
                }`}
              >
                <div className="grid grid-cols-2 gap-1 rounded-2xl bg-white p-3 shadow-2xl shadow-navy-950/20 ring-1 ring-navy-950/10">
                  {services.map(({ icon: Icon, label, desc }) => (
                    <a
                      key={label}
                      href="#services"
                      onClick={() => setServicesOpen(false)}
                      className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-navy-50"
                    >
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy-100 text-navy-700 transition-colors group-hover:bg-amber-accent group-hover:text-white">
                        <Icon className="h-4.5 w-4.5" />
                      </span>
                      <span>
                        <span className="block text-sm font-semibold text-navy-900">{label}</span>
                        <span className="mt-0.5 block text-xs leading-snug text-slate-500">{desc}</span>
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
            <a href="#projects" className="text-sm font-medium text-navy-100 transition-colors hover:text-white">Projects</a>
            <a href="#partners" className="text-sm font-medium text-navy-100 transition-colors hover:text-white">Contractors &amp; Realtors</a>
            <a href="#areas" className="text-sm font-medium text-navy-100 transition-colors hover:text-white">Service Areas</a>
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <a
              href="tel:+14376961284"
              className="flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-navy-200"
            >
              <Phone className="h-4 w-4" /> 437-696-1284
            </a>
            <button
              onClick={onQuote}
              className="rounded-lg bg-amber-accent px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-amber-accent/30 transition-all hover:-translate-y-0.5 hover:bg-amber-accent-dark"
            >
              Free Permit Quote
            </button>
          </div>

          <button
            className="rounded-lg p-2 text-white lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {mobileOpen && (
          <nav className="border-t border-white/10 bg-navy-950 px-4 pb-6 pt-2 lg:hidden">
            {['Services', 'Projects', 'Contractors & Realtors', 'Service Areas'].map((item) => (
              <a
                key={item}
                href={item === 'Services' ? '#services' : item === 'Projects' ? '#projects' : item === 'Contractors & Realtors' ? '#partners' : '#areas'}
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-3 py-3 text-sm font-medium text-navy-100 hover:bg-white/5 hover:text-white"
              >
                {item}
              </a>
            ))}
            <div className="mt-3 flex gap-3">
              <a
                href="tel:+14376961284"
                className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-white/20 px-4 py-2.5 text-sm font-semibold text-white"
              >
                <Phone className="h-4 w-4" /> Call
              </a>
              <button
                onClick={() => { setMobileOpen(false); onQuote() }}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-amber-accent px-4 py-2.5 text-sm font-semibold text-white"
              >
                <FileText className="h-4 w-4" /> Free Permit Quote
              </button>
            </div>
          </nav>
        )}
      </div>

      {/* Mobile sticky footer bar */}
      <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 border-t border-navy-950/10 bg-white shadow-[0_-4px_16px_rgba(13,26,43,0.08)] lg:hidden">
        <a
          href="tel:+14376961284"
          className="flex items-center justify-center gap-2 py-3.5 text-sm font-semibold text-navy-900"
        >
          <Phone className="h-4 w-4" /> Call Now
        </a>
        <button
          onClick={onQuote}
          className="flex items-center justify-center gap-2 bg-amber-accent py-3.5 text-sm font-semibold text-white"
        >
          <FileText className="h-4 w-4" /> Get Permit Quote
        </button>
      </div>
    </header>
  )
}
