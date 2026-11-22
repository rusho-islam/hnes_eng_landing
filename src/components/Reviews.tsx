import { useEffect, useState } from 'react'
import { Star, ChevronLeft, ChevronRight } from 'lucide-react'

const reviews = [
  {
    text: 'HNS had our legal basement apartment approved by the City of Brampton on the first submission. The whole process, from measurements to stamped drawings, took under three weeks.',
    author: 'Gurpreet S.',
    source: 'HomeStars · Brampton',
    win: 'Approved on first submission',
  },
  {
    text: 'Needed a fast structural beam calculation for a kitchen wall removal before our contractor\u2019s schedule filled up. Drawings were stamped and in our hands in five business days.',
    author: 'Melissa T.',
    source: 'Google Reviews · Mississauga',
    win: 'Fast beam calculation',
  },
  {
    text: 'As a general contractor, I\u2019ve used HNS on eight projects now. Their 5–7 day turnaround on permit sets is the reason my jobs never stall waiting on engineering.',
    author: 'Dan R.',
    source: 'Google Reviews · Toronto',
    win: 'Reliable B2B partner',
  },
  {
    text: 'We were terrified of a stop-work order on our duplex conversion. HNS mapped out every OBC requirement, handled the application, and the city approved it without a single revision.',
    author: 'Aisha K.',
    source: 'HomeStars · Mississauga',
    win: 'No revisions requested',
  },
  {
    text: 'Professional from the first call. They caught an egress window issue that would have failed inspection and redrew the plan before submission. Saved us thousands.',
    author: 'John & Karen M.',
    source: 'Google Reviews · Caledon',
    win: 'Caught a costly issue early',
  },
]

export default function Reviews() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const id = setInterval(() => setIndex((i) => (i + 1) % reviews.length), 6000)
    return () => clearInterval(id)
  }, [paused])

  const prev = () => setIndex((i) => (i - 1 + reviews.length) % reviews.length)
  const next = () => setIndex((i) => (i + 1) % reviews.length)
  const review = reviews[index]

  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex items-center justify-center gap-1.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-amber-accent text-amber-accent" />
            ))}
            <span className="ml-2 text-sm font-semibold text-navy-950">5.0 on HomeStars &amp; Google</span>
          </div>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-navy-950 sm:text-4xl">
            Verified reviews from approved projects.
          </h2>

          <div
            className="relative mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-8 shadow-sm sm:p-10"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <span className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
              {review.win}
            </span>
            <blockquote className="mt-4 min-h-[120px] text-base leading-relaxed text-navy-900 sm:text-lg">
              “{review.text}”
            </blockquote>
            <p className="mt-5 text-sm font-semibold text-navy-950">{review.author}</p>
            <p className="text-xs text-slate-500">{review.source}</p>

            <button
              onClick={prev}
              aria-label="Previous review"
              className="absolute -left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-navy-700 shadow-md transition-all hover:bg-navy-900 hover:text-white sm:-left-5"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={next}
              aria-label="Next review"
              className="absolute -right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-navy-700 shadow-md transition-all hover:bg-navy-900 hover:text-white sm:-right-5"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-6 flex justify-center gap-2">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Go to review ${i + 1}`}
                className={`h-2 rounded-full transition-all ${i === index ? 'w-6 bg-amber-accent' : 'w-2 bg-slate-300 hover:bg-slate-400'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
