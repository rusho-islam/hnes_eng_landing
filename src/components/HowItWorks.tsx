import { SearchCheck, Ruler, DraftingCompass, Landmark } from 'lucide-react'

const steps = [
  {
    icon: SearchCheck,
    title: 'Free Site/Zoning Assessment',
    desc: 'We review your property\u2019s zoning, bylaws, and project scope to confirm exactly what the city will require.',
  },
  {
    icon: Ruler,
    title: 'Laser Measurement & 3D Design',
    desc: 'Precise as-built measurements and a 3D design so you can see your space before drawings are finalized.',
  },
  {
    icon: DraftingCompass,
    title: 'Permit-Ready Architectural & Structural Set',
    desc: 'Complete, OBC-compliant drawing sets prepared for submission, with structural details coordinated by our design team where your project requires them.',
  },
  {
    icon: Landmark,
    title: 'City Submission & Approval Support',
    desc: 'We submit to your municipality, respond to examiner comments, and back every set with our approval guarantee.',
  },
]

export default function HowItWorks() {
  return (
    <section className="bg-brand-950 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-gold-400">How It Works</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Your permit roadmap, start to approval.
          </h2>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ icon: Icon, title, desc }, i) => (
            <div key={title} className="relative rounded-2xl border border-white/10 bg-brand-900/60 p-6">
              <span className="absolute right-5 top-5 text-4xl font-bold text-white/10">{String(i + 1).padStart(2, '0')}</span>
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-400/15 text-gold-400">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-base font-semibold leading-snug text-white">{title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-brand-200">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
