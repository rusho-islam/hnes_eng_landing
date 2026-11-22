import { useState, useRef, ChangeEvent, DragEvent } from 'react'
import { Upload, X, Loader2, PartyPopper } from 'lucide-react'
import { supabase } from '../lib/supabase'

const projectTypes = [
  'Legal Basement Apartment',
  'Load-Bearing Wall Removal',
  'Home Addition / Custom Home',
  'Garden Suite / Laneway House',
  'Interior Design / Commercial',
]

const municipalities = [
  'Brampton',
  'Mississauga',
  'Toronto',
  'Vaughan',
  'Markham',
  'Other GTA',
]

type Props = {
  open: boolean
  onClose: () => void
  preselectedType?: string | null
}

export default function QuoteCalculator({ open, onClose, preselectedType }: Props) {
  const [step, setStep] = useState(1)
  const [projectType, setProjectType] = useState<string>(preselectedType ?? '')
  const [municipality, setMunicipality] = useState('')
  const [file, setFile] = useState<File | null>(null)
  const [dragging, setDragging] = useState(false)
  const [targetStart, setTargetStart] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [done, setDone] = useState(false)
  const fileInput = useRef<HTMLInputElement>(null)

  if (!open) return null

  const reset = () => {
    setStep(1)
    setProjectType(preselectedType ?? '')
    setMunicipality('')
    setFile(null)
    setTargetStart('')
    setName('')
    setPhone('')
    setEmail('')
    setError(null)
    setDone(false)
  }

  const close = () => {
    onClose()
    setTimeout(reset, 300)
  }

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

  const canSubmit = name.trim() !== '' && phone.trim() !== '' && /.+@.+\..+/.test(email)

  const submit = async () => {
    if (!canSubmit || submitting) return
    setSubmitting(true)
    setError(null)

    const { error: insertError } = await supabase.from('quote_leads').insert({
      project_type: projectType,
      municipality,
      target_start: targetStart || null,
      file_name: file?.name ?? null,
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      source_url: window.location.href,
    })

    setSubmitting(false)
    if (insertError) {
      setError('Something went wrong sending your request. Please call us at 437-696-1284.')
      return
    }
    setDone(true)
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-navy-950/60 p-0 backdrop-blur-sm sm:items-center sm:p-6">
      <div className="flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-t-2xl bg-white shadow-2xl sm:rounded-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 bg-navy-950 px-6 py-4">
          <div>
            <h2 className="text-base font-semibold text-white">Permit Feasibility &amp; Quote</h2>
            <p className="text-xs text-navy-300">Free assessment · No obligation · Reply within 1 business day</p>
          </div>
          <button onClick={close} aria-label="Close" className="rounded-lg p-1.5 text-navy-200 transition-colors hover:bg-white/10 hover:text-white">
            <X className="h-5 w-5" />
          </button>
        </div>

        {done ? (
          <div className="flex flex-col items-center px-6 py-12 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
              <PartyPopper className="h-8 w-8 text-emerald-600" />
            </span>
            <h3 className="mt-5 text-xl font-bold text-navy-950">Request received!</h3>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-600">
              Thanks {name.split(' ')[0]}—our intake team has been notified and will reach out
              within 1 business day with your free feasibility assessment.
            </p>
            <p className="mt-4 text-sm text-slate-500">
              Need it sooner? Call <a href="tel:+14376961284" className="font-semibold text-amber-accent-dark">437-696-1284</a>
            </p>
            <button
              onClick={close}
              className="mt-8 rounded-xl bg-navy-950 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <div className="flex gap-1.5 px-6 pt-5">
              {[1, 2, 3, 4].map((s) => (
                <div key={s} className={`h-1.5 flex-1 rounded-full transition-colors ${s <= step ? 'bg-amber-accent' : 'bg-slate-200'}`} />
              ))}
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {error && (
                <div className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
              )}

              {step === 1 && (
                <div>
                  <h3 className="text-lg font-bold text-navy-950">What kind of project is it?</h3>
                  <div className="mt-4 grid gap-2.5">
                    {projectTypes.map((t) => (
                      <button
                        key={t}
                        onClick={() => { setProjectType(t); setStep(2) }}
                        className={`rounded-xl border px-4 py-3.5 text-left text-sm font-medium transition-all ${
                          projectType === t
                            ? 'border-amber-accent bg-amber-accent/5 text-navy-950'
                            : 'border-slate-200 text-navy-900 hover:border-navy-300 hover:bg-navy-50'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div>
                  <h3 className="text-lg font-bold text-navy-950">Where is the property?</h3>
                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    {municipalities.map((m) => (
                      <button
                        key={m}
                        onClick={() => { setMunicipality(m); setStep(3) }}
                        className={`rounded-xl border px-4 py-3.5 text-sm font-medium transition-all ${
                          municipality === m
                            ? 'border-amber-accent bg-amber-accent/5 text-navy-950'
                            : 'border-slate-200 text-navy-900 hover:border-navy-300 hover:bg-navy-50'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 3 && (
                <div>
                  <h3 className="text-lg font-bold text-navy-950">Share plans (optional)</h3>
                  <p className="mt-1 text-sm text-slate-500">Blueprints, surveys, or photos help us assess faster.</p>
                  <div
                    onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
                    onDragLeave={() => setDragging(false)}
                    onDrop={onDrop}
                    onClick={() => fileInput.current?.click()}
                    className={`mt-4 cursor-pointer rounded-xl border-2 border-dashed px-4 py-8 text-center transition-colors ${
                      dragging ? 'border-amber-accent bg-amber-accent/5' : 'border-slate-300 hover:border-navy-300 hover:bg-navy-50'
                    }`}
                  >
                    <Upload className="mx-auto h-8 w-8 text-slate-400" />
                    <p className="mt-3 text-sm font-medium text-navy-900">
                      {file ? file.name : 'Drop a file here or click to browse'}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">PDF, JPG, PNG, DWG · up to 25 MB</p>
                    <input ref={fileInput} type="file" accept=".pdf,.jpg,.jpeg,.png,.dwg" className="hidden" onChange={onFileChange} />
                  </div>
                  <label className="mt-5 block">
                    <span className="text-sm font-medium text-navy-900">Target start date (optional)</span>
                    <input
                      type="date"
                      value={targetStart}
                      onChange={(e) => setTargetStart(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition-colors focus:border-amber-accent focus:ring-2 focus:ring-amber-accent/20"
                    />
                  </label>
                  <button
                    onClick={() => setStep(4)}
                    className="mt-5 w-full rounded-xl bg-navy-950 px-4 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
                  >
                    Continue
                  </button>
                  {file && (
                    <button onClick={() => setStep(4)} className="mt-3 w-full text-center text-sm font-medium text-slate-500 hover:text-navy-900">
                      Skip
                    </button>
                  )}
                </div>
              )}

              {step === 4 && (
                <div>
                  <h3 className="text-lg font-bold text-navy-950">Where can we send your quote?</h3>
                  <div className="mt-4 grid gap-3">
                    <input
                      type="text"
                      placeholder="Full name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition-colors focus:border-amber-accent focus:ring-2 focus:ring-amber-accent/20"
                    />
                    <input
                      type="tel"
                      placeholder="Phone number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition-colors focus:border-amber-accent focus:ring-2 focus:ring-amber-accent/20"
                    />
                    <input
                      type="email"
                      placeholder="Email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition-colors focus:border-amber-accent focus:ring-2 focus:ring-amber-accent/20"
                    />
                  </div>
                  <div className="mt-4 rounded-xl bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-600">
                    <strong className="text-navy-900">Your project:</strong> {projectType} in {municipality}
                    {file ? ` · 1 file attached` : ''}
                  </div>
                  <button
                    onClick={submit}
                    disabled={!canSubmit || submitting}
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-amber-accent px-4 py-3.5 text-sm font-semibold text-white transition-all hover:bg-amber-accent-dark disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                    {submitting ? 'Sending…' : 'Get My Free Quote'}
                  </button>
                </div>
              )}
            </div>

            {step > 1 && (
              <div className="border-t border-slate-100 px-6 py-3">
                <button onClick={() => setStep(step - 1)} className="text-sm font-medium text-slate-500 hover:text-navy-900">
                  ← Back
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
