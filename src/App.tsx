import { useState } from 'react'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import QuoteCalculator from './components/QuoteCalculator'
import HowItWorks from './components/HowItWorks'
import Reviews from './components/Reviews'
import Portfolio from './components/Portfolio'
import PartnerBanner from './components/PartnerBanner'
import ServiceAreas from './components/ServiceAreas'

export default function App() {
  const [quoteOpen, setQuoteOpen] = useState(false)
  const openQuote = () => setQuoteOpen(true)

  return (
    <div className="min-h-screen bg-white pb-16 lg:pb-0">
      <Header onQuote={openQuote} />
      <main>
        <Hero onQuote={openQuote} />
        <Services onQuote={openQuote} />
        <section id="quote" className="relative bg-navy-950 py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div>
                <p className="text-sm font-semibold uppercase tracking-widest text-amber-accent">Free Quote</p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Know if your project is feasible—before you spend a dollar.
                </h2>
                <p className="mt-4 max-w-md text-base leading-relaxed text-navy-200">
                  Answer four quick questions and our engineers will confirm what\u2019s possible on
                  your lot, what it will cost, and how fast the city can approve it.
                </p>
                <div className="mt-8 grid gap-4 text-sm text-navy-100">
                  <a href="tel:+14376961284" className="flex items-center gap-3 transition-colors hover:text-white">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-accent/15"><Phone className="h-4 w-4 text-amber-accent" /></span>
                    437-696-1284
                  </a>
                  <span className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-accent/15"><Mail className="h-4 w-4 text-amber-accent" /></span>
                    info@hnseng.ca
                  </span>
                  <span className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-accent/15"><Clock className="h-4 w-4 text-amber-accent" /></span>
                    Mon–Fri, 9:00 AM – 5:00 PM
                  </span>
                  <span className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-accent/15"><MapPin className="h-4 w-4 text-amber-accent" /></span>
                    Serving Brampton, Mississauga, Toronto, Vaughan, Markham &amp; Caledon
                  </span>
                </div>
              </div>
              <div className="rounded-3xl bg-white p-8 shadow-2xl sm:p-10">
                <h3 className="text-xl font-bold text-navy-950">Check My Project Feasibility</h3>
                <p className="mt-1.5 text-sm text-slate-600">Four quick questions. Free, no obligation.</p>
                <button
                  onClick={openQuote}
                  className="mt-6 w-full rounded-xl bg-amber-accent px-6 py-4 text-base font-semibold text-white shadow-lg shadow-amber-accent/25 transition-all hover:-translate-y-0.5 hover:bg-amber-accent-dark"
                >
                  Start the Quick Quote
                </button>
                <p className="mt-4 text-center text-xs text-slate-500">
                  Takes under 60 seconds · Response within 1 business day
                </p>
              </div>
            </div>
          </div>
        </section>
        <HowItWorks />
        <Reviews />
        <Portfolio />
        <PartnerBanner />
        <ServiceAreas />
      </main>

      <footer className="bg-navy-950 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
            <div>
              <p className="text-base font-bold text-white">HNS Engineering Inc.</p>
              <p className="mt-1 text-xs text-navy-300">Architectural · Interior Design · Structural Engineering · PEO Certified (P.Eng.)</p>
            </div>
            <div className="flex flex-col items-center gap-2 sm:items-end">
              <a href="tel:+14376961284" className="text-sm font-semibold text-white hover:text-navy-200">437-696-1284</a>
              <p className="text-xs text-navy-300">Mon–Fri 9:00 AM–5:00 PM · Serving the Greater Toronto Area</p>
            </div>
          </div>
          <p className="mt-8 border-t border-white/10 pt-6 text-center text-xs text-navy-400">
            © {new Date().getFullYear()} HNS Engineering Inc. All rights reserved.
          </p>
        </div>
      </footer>

      <QuoteCalculator open={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </div>
  )
}
