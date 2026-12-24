import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import HowItWorks from './components/HowItWorks'
import Portfolio from './components/Portfolio'
import Gallery from './components/Gallery'
import Reviews from './components/Reviews'
import InstantQuote from './components/InstantQuote'
import PartnerBanner from './components/PartnerBanner'
import ServiceAreas from './components/ServiceAreas'

export default function App() {
  return (
    <div className="min-h-screen bg-white pb-16 lg:pb-0">
      <Header />
      <main>
        <Hero />
        <Services />
        <HowItWorks />
        <Portfolio />
        <Gallery />
        <Reviews />
        <InstantQuote />
        <PartnerBanner />
        <ServiceAreas />
      </main>

      <footer className="bg-brand-950 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
            <div>
              <p className="text-base font-bold text-white">AUVRA Design & Permits Inc.</p>
              <p className="mt-1 text-xs text-brand-200">Architectural Design · Interior Design · Permit Services · Serving the GTA</p>
            </div>
            <div className="flex flex-col items-center gap-2 sm:items-end">
              <a href="tel:+14376961284" className="text-sm font-semibold text-white hover:text-brand-200">437-696-1284</a>
              <p className="text-xs text-brand-200">Mon–Fri 9:00 AM–5:00 PM · Serving the Greater Toronto Area</p>
            </div>
          </div>
          <p className="mt-8 border-t border-white/10 pt-6 text-center text-xs text-brand-300">
            © {new Date().getFullYear()} AUVRA Design & Permits Inc. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
