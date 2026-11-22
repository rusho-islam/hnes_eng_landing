# Project memory

## Product intent & audience

- Marketing site for **HNS**, a permit/engineering company serving homeowners and contractors.
- Core conversion goal: collect qualified leads via an **inline instant-quote form** that shows a price range and city-specific permit approval timeline before submission.
- Audience: homeowners planning basements, additions, custom homes, garden suites, kitchens, bathrooms, wall removals, and commercial fit-outs.

## Brand personality & voice

- Premium, architectural, trustworthy — not generic corporate.
- Copy is direct and reassures visitors that an engineer will confirm estimates within 1 business day.

## Visual design & UX direction

- **Palette**: deep forest-green, warm sand, gold accents. Text contrast checked per background.
- **Hero animation**: cinematic crossfading slideshow (4 project photos, 6s intervals) with slow Ken Burns zoom per slide; staggered entrance reveal for badge → headline → subheadline → buttons → trust badges; soft gradient fades hero into page below; gently pulsing scroll indicator (desktop only). Dark overlay maintained for readability.
- **Imagery-heavy**: 9-photo mosaic Project Gallery (basements, wall removals, additions, custom homes, garden suites, kitchens, bathrooms, commercial fit-outs), each tagged with project type and city. Subtle photo backdrop in quote section.
- **Instant Quote section** (inline, not modal): visitors pick project type, location, approximate size → instant on-screen price range + approval timeline. Optional contact info saves lead to Supabase with a reference number; confirmation screen repeats estimate.
- All CTAs across site ("Free Permit Quote", "Learn More", "Become a Partner", mobile bar) scroll to the quote form.
- Reviews and Partner sections themed to match palette.

## Decisions, constraints & rationale

- **Framework**: Vite + React.
- **Backend**: Supabase for lead storage with reference numbers.
- **Hero animation**: pure CSS/JS, no new dependencies added. Respects `prefers-reduced-motion` — shows a calm static hero when enabled.
- **Pexels API unreliable** in this environment; project imagery was generated instead. Real stock photos may need manual sourcing.
- **Instant-quote prices are realistic placeholders** (e.g. $95–$130/sq. ft. basements, $1,800–$3,500 wall removals) — awaiting HNS's real ranges.
- Modal quote approach was replaced with inline form for lower friction and immediate feedback.

## Open questions & assumptions

- Need HNS's real pricing ranges to replace placeholder estimates.
- Need confirmed list of cities served and their actual permit approval timelines.
- Generated images are placeholders — does HNS have real project photos to swap in (including hero slideshow photos)?
- Supabase schema and table structure assumed; verify lead table fields match form submission.
- Hero slideshow timing/selection may need tuning based on user preference.