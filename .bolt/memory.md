# Project memory

## Product intent & audience

- Marketing site for **HNS**, a permit/engineering company serving homeowners and contractors.
- Core conversion goal: collect qualified leads via an **inline instant-quote form** that shows a price range and city-specific permit approval timeline before submission.
- Audience: homeowners planning basements, additions, custom homes, garden suites, kitchens, bathrooms, wall removals, and commercial fit-outs.

## Brand personality & voice

- Premium, architectural, trustworthy — not generic corporate.
- Copy is direct and reassures visitors that an engineer will confirm estimates within 1 business day.

## Visual design & UX direction

- **Palette**: deep forest-green, warm sand, gold accents (replaced previous blue/amber scheme). Text contrast was checked per background.
- **Imagery-heavy**: 9-photo mosaic Project Gallery (basements, wall removals, additions, custom homes, garden suites, kitchens, bathrooms, commercial fit-outs), each tagged with project type and city. New hero twilight home photo. Subtle photo backdrop in quote section.
- **Instant Quote section** (inline, not modal): visitors pick project type, location, approximate size → instant on-screen price range + approval timeline. Optional contact info saves lead to Supabase with a reference number; confirmation screen repeats estimate.
- All CTAs across site ("Free Permit Quote", "Learn More", "Become a Partner", mobile bar) scroll to the quote form.
- Reviews section and Partner section are themed to match the new palette.

## Decisions, constraints & rationale

- **Framework**: Vite + React.
- **Backend**: Supabase for lead storage with reference numbers.
- **Pexels API unreliable** in this environment; project imagery was generated instead. Real stock photos may need manual sourcing.
- **Instant-quote prices are realistic placeholders** (e.g. $95–$130/sq. ft. basements, $1,800–$3,500 wall removals) — awaiting HNS's real ranges.
- Modal quote approach was replaced with inline form for lower friction and immediate feedback.

## Open questions & assumptions

- Need HNS's real pricing ranges to replace placeholder estimates.
- Need confirmed list of cities served and their actual permit approval timelines.
- Generated images are placeholders — does HNS have real project photos to swap in?
- Supabase schema and table structure assumed; verify lead table fields match form submission.