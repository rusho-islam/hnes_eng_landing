import { useState, ChangeEvent, DragEvent } from 'react'
import { Upload, Loader2, ArrowRight, PartyPopper, Phone, Calculator } from 'lucide-react'
import { supabase } from '../lib/supabase'

const projectTypes = [
  { label: 'Legal Basement Apartment', rate: 'from $95 per sq. ft. built' },
  { label: 'Load-Bearing Wall Removal', rate: 'typically $1,800–$3,500 including drawings' },
  { label: 'Home Addition / Custom Home', rate: 'from $6,500 for a full permit set' },
  { label: 'Garden Suite / Laneway House', rate: 'from $7,500 for a full permit set' },
  { label: 'Interior Design / Commercial', rate: 'scoped per project after free assessment' },
] as const

type ProjectType = (typeof projectTypes)[number]['label']

const municipalities = ['Brampton', 'Mississauga', 'Toronto', 'Vaughan', 'Markham', 'Other GTA']

const timelineByMunicipality: Record<string, string> = {
  Brampton: '4–6 weeks',
  Mississauga: '4–6 weeks',
  Toronto: '6–8 weeks',
  Vaughan: '4–6 weeks',
  Markham: '5–7 weeks',
  'Other GTA': '4–8 weeks depending on the municipality',
}

export default function InstantQuote() {
  const [projectType, setProjectType] = useState<ProjectType | ''>('')
  const [municipality, setMunicipality] = useState('')
  const [size, setSize] = useState('')
  const [file, setFile] = useState<File | null>(null)
  const [dragging, setDragging] = useState(false)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [done, setDone] = useState(false)
  const [ref, setRef] = useState<string | null>(null)

  const selected = projectTypes.find((p) => p.label === projectType)
  const cityReady = projectType !== '' && municipality !== ''
  const estimateReady = cityReady && size.trim() !== '' && Number(size) > 0
  const canSubmit = estimateReady && name.trim() !== '' && phone.trim() !== '' && /.+@.+\..+/.test(email)

  const instantEstimate = (): { price: string; timeline: string } | null => {
    if (!cityReady) return null
    const timeline = `Drawings ready in 5–10 business days, then city approval in roughly ${timelineByMunicipality[municipality]}`
    if (projectType === 'Legal Basement Apartment' && Number(size) > 0) {
      const low = Math.round((Number(size) * 95) / 500) * 500
      const high = Math.round((Number(size) * 130) / 500) * 500
      return { price: `$${low.toLocaleString()}–$${high.toLocaleString()}`, timeline }
    }
    if (selected) return { price: selected.rate, timeline }
    return null
  }

  const estimate = instantEstimate()

  const acceptFile = (f: File | undefined | null) => {
    if (!f) return
    if (f.size > 25 * 1024 * 1024) {
      setError('File is larger than 25 MB. Please upload a smaller file.')
      return
    }
    setError(null)
    setFile(f)
  }

  const onFileChange = (e: ChangeEvent<HTMLInputElement>) => acceptFile(e.target.files?.[0])
  const onDrop = (e: DragEvent) => {
    e.preventDefault()
    setDragging(false)
    acceptFile(e.dataTransfer.files?.[0])
  }

  const submit = async () => {
    if (!canSubmit || submitting) return
    setSubmitting(true)
    setError(null)

    const { data, error: insertError } = await supabase
      .from('quote_leads')
      .insert({
        project_type: projectType,
        municipality,
        target_start: size ? `${size} sq ft` : null,
        file_name: file?.name ?? null,
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        source_url: window.location.href,
      })
      .select('id')
      .maybeSingle()

    setSubmitting(false)
    if (insertError) {
      setError('Something went wrong sending your request. Please call us at 437-696-1284.')
      return
    }
    setRef(data?.id ? data.id.slice(0, 8).toUpperCase() : null)
    setDone(true)
  }

  return (
    <section id="instant-quote" className="relative bg-brand-950 py-20 lg:py-24">
      <div className="pointer-events-none absolute inset-0 opacity-10" style={{ backgroundImage: 'url(/gallery-custom-home.webp)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          <div className="lg:sticky lg:top-24">
            <p className="text-sm font-semibold uppercase tracking-widest text-gold-400">Instant Quote</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Get an instant price range—and a real engineer\u2019s confirmation.
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-brand-100">
              Answer three questions to see your price range right away. Leave your contact info
              and a licensed engineer will confirm the number within one business day.
            </p>
            <div className="mt-8 space-y-4">
              {[
                'Instant price range before you even hit send',
                'Free feasibility check against your city\u2019s zoning rules',
                'Written confirmation from a PEO-licensed P.Eng.',
                'No obligation, no pressure, no spam',
              ].map((point) => (
                <div key={point} className="flex items-start gap-3">
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold-400/20">
                    <span className="h-2 w-2 rounded-full bg-gold-400" />
                  </span>
                  <p className="text-sm text-brand-100">{point}</p>
                </div>
              ))}
            </div>
            <a href="tel:+14376961284" className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-white/15 bg-brand-900/60 px-5 py-4 backdrop-blur transition-colors hover:bg-brand-900">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-400/15">
                <Phone className="h-5 w-5 text-gold-400" />
              </span>
              <span>
                <span className="block text-xs text-brand-200">Prefer to talk it through?</span>
                <span className="block text-base font-bold text-white">437-696-1284</span>
              </span>
            </a>
          </div>

          <div className="overflow-hidden rounded-3xl bg-white shadow-2xl shadow-brand-950/40">
            {done ? (
              <div className="flex flex-col items-center px-6 py-14 text-center sm:px-12">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-success-100">
                  <PartyPopper className="h-8 w-8 text-success-600" />
                </span>
                <h3 className="mt-5 text-2xl font-bold text-ink-900">You\u2019re all set, {name.split(' ')[0]}!</h3>
                {ref && <p className="mt-2 text-sm text-ink-500">Your reference number is <span className="font-bold text-brand-700">{ref}</span></p>}
                <div className="mt-6 w-full rounded-2xl bg-sand-50 p-5 text-left">
                  <p className="text-sm text-ink-700">
                    <strong>Instant estimate:</strong> {estimate?.price} for a {projectType.toLowerCase()} in {municipality}
                  </p>
                  <p className="mt-2 text-sm text-ink-700"><strong>Timeline:</strong> {estimate?.timeline}</p>
                </div>
                <p className="mt-6 max-w-sm text-sm leading-relaxed text-ink-500">
                  A licensed engineer is reviewing your project now and will call or email you
                  within 1 business day to confirm feasibility and lock in your number.
                </p>
                <a href="tel:+14376961284" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-brand-800 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-700">
                  <Phone className="h-4 w-4" /> Need it sooner? Call us
                </a>
              </div>
            ) : (
              <form
                className="p-6 sm:p-8"
                onSubmit={(e) => { e.preventDefault(); submit() }}
              >
                <div className="flex items-center gap-2.5">
                  <Calculator className="h-5 w-5 text-gold-600" />
                  <h3 className="text-lg font-bold text-ink-900">Your instant quote</h3>
                </div>

                {error && (
                  <div className="mt-4 rounded-lg bg-error-50 px-4 py-3 text-sm text-error-700">{error}</div>
                )}

                <fieldset className="mt-5">
                  <legend className="text-sm font-semibold text-ink-900">1 · What are you building?</legend>
                  <div className="mt-2.5 grid gap-2">
                    {projectTypes.map((p) => (
                      <button
                        key={p.label}
                        type="button"
                        onClick={() => setProjectType(p.label)}
                        className={`rounded-xl border px-4 py-3 text-left text-sm font-medium transition-all ${
                          projectType === p.label
                            ? 'border-brand-500 bg-brand-50 text-brand-900 ring-1 ring-brand-500'
                            : 'border-sand-200 text-ink-700 hover:border-brand-300 hover:bg-brand-50/50'
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <fieldset className="mt-6">
                  <legend className="text-sm font-semibold text-ink-900">2 · Where is the property?</legend>
                  <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {municipalities.map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setMunicipality(m)}
                        className={`rounded-xl border px-3 py-2.5 text-sm font-medium transition-all ${
                          municipality === m
                            ? 'border-brand-500 bg-brand-50 text-brand-900 ring-1 ring-brand-500'
                            : 'border-sand-200 text-ink-700 hover:border-brand-300 hover:bg-brand-50/50'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <fieldset className="mt-6">
                  <legend className="text-sm font-semibold text-ink-900">
                    3 · Approximate size in sq. ft. <span className="font-normal text-ink-500">(for basements & suites; skip for wall removals)</span>
                  </legend>
                  <input
                    type="number"
                    min="0"
                    inputMode="numeric"
                    placeholder="e.g. 650"
                    value={size}
                    onChange={(e) => setSize(e.target.value)}
                    className="mt-2.5 w-full rounded-xl border border-sand-200 px-4 py-3 text-sm outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                  />
                </fieldset>

                {estimate && (
                  <div className="mt-6 rounded-2xl border border-brand-200 bg-brand-50 p-5">
                    <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">Your instant estimate</p>
                    <p className="mt-1.5 text-2xl font-bold text-brand-900">{estimate.price}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-brand-700">{estimate.timeline}</p>
                    <p className="mt-3 border-t border-brand-200 pt-3 text-[11px] text-ink-500">
                      Indicative range only—confirmed free of charge by a licensed engineer.
                    </p>
                  </div>
                )}

                <fieldset className="mt-6">
                  <legend className="text-sm font-semibold text-ink-900">
                    Add plans or photos <span className="font-normal text-ink-500">(optional)</span>
                  </legend>
                  <div
                    onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
                    onDragLeave={() => setDragging(false)}
                    onDrop={onDrop}
                    onClick={() => document.getElementById('iq-file')?.click()}
                    className={`mt-2.5 cursor-pointer rounded-xl border-2 border-dashed px-4 py-6 text-center transition-colors ${
                      dragging ? 'border-gold-500 bg-gold-400/5' : 'border-sand-200 hover:border-brand-300 hover:bg-brand-50/50'
                    }`}
                  >
                    <Upload className="mx-auto h-6 w-6 text-ink-500" />
                    <p className="mt-2 text-sm font-medium text-ink-900">
                      {file ? file.name : 'Drop a file here or click to browse'}
                    </p>
                    <p className="mt-1 text-xs text-ink-500">PDF, JPG, PNG, DWG · up to 25 MB</p>
                    <input
                      id="iq-file"
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png,.dwg"
                      className="hidden"
                      onChange={onFileChange}
                    />
                  </div>
                </fieldset>

                <fieldset className="mt-6">
                  <legend className="text-sm font-semibold text-ink-900">Where do we send the confirmation?</legend>
                  <div className="mt-2.5 grid gap-2.5">
                    <input
                      type="text"
                      placeholder="Full name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="rounded-xl border border-sand-200 px-4 py-3 text-sm outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                    />
                    <input
                      type="tel"
                      placeholder="Phone number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="rounded-xl border border-sand-200 px-4 py-3 text-sm outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                    />
                    <input
                      type="email"
                      placeholder="Email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="rounded-xl border border-sand-200 px-4 py-3 text-sm outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                    />
                  </div>
                </fieldset>

                <button
                  type="submit"
                  disabled={!canSubmit || submitting}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gold-400 px-4 py-4 text-base font-bold text-brand-950 shadow-lg shadow-gold-500/25 transition-all hover:bg-gold-500 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                  {submitting ? 'Sending…' : (
                    <>
                      Confirm My Free Quote <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
                <p className="mt-3 text-center text-xs text-ink-500">
                  Response within 1 business day · Your info is never shared
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
