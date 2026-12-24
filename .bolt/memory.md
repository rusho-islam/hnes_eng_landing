# Project memory

## Product intent & audience

- Marketing site for **AUVRA DESIGN & PERMITS INC.** (formerly "HNS"), a design & permit company serving homeowners and contractors. Not P.Eng certified — no engineer certification claims allowed anywhere.
- Positioning: architectural design, interior design, and permit services (not "engineering"). Structural sign-off framed as "coordinated when required" via partners.
- Core conversion goal: qualified leads via an **inline instant-quote form** showing a price range and city-specific permit approval timeline before submission.
- Audience: homeowners planning basements, additions, custom homes, garden suites, kitchens, bathrooms, wall removals, and commercial fit-outs.

## Brand personality & voice

- Premium, architectural, trustworthy — not generic corporate.
- Copy is direct; reassures visitors that the **senior design team** (not an engineer) confirms estimates within 1 business day.
- Avoid guarantees of approval: uses "Permit Approval Support Guarantee" instead of promising 100% approval.

## Visual design & UX direction

- **Palette**: deep forest-green, warm sand, gold accents. Contrast checked per background.
- **Hero animation**: cinematic crossfading slideshow (4 photos, 6s intervals) with Ken Burns zoom; staggered entrance reveal (badge → headline → subheadline → buttons → trust badges); gradient fade into page; pulsing scroll indicator (desktop only); dark overlay for readability.
- **Imagery-heavy**: 9-photo mosaic Project Gallery tagged with project type and city; subtle photo backdrop in quote section.
- **Instant Quote section** (inline, not modal): pick project type, location, approximate size → instant price range + approval timeline. Optional contact info saves lead to Supabase with a reference number; confirmation screen repeats estimate.
- All CTAs ("Free Permit Quote", "Learn More", "Become a Partner", mobile bar) scroll to the quote form. Reviews and Partner sections themed to palette.

## Decisions, constraints & rationale

- **Framework**: Vite + React; **Supabase** for lead storage with reference numbers.
- **Hero animation**: pure CSS/JS, no new dependencies; respects `prefers-reduced-motion` (static hero).
- **Pexels API unreliable** in this environment; imagery is generated placeholders — real photos may need manual sourcing.
- **Prices are realistic placeholders** (e.g. $95–$130/sq. ft. basements, $1,800–$3,500 wall removals) — awaiting AUVRA's real ranges.
- Inline form replaced modal approach for lower friction and immediate feedback.
- **Rebrand from HNS to AUVRA** applied across header, footer, title, meta description, reviews, and JSON-LD; all P.Eng./PEO/licensed-engineer claims removed (trust badge → "City-Approved Permit Drawings"; "P.Eng. Stamped" → "Permit-Ready Architectural & Structural Set").

## Open questions & assumptions

- AUVRA's real pricing ranges needed to replace placeholder estimates.
- Confirmed list of cities served and their actual permit approval timelines.
- Real project photos (including hero slideshow) to replace generated placeholders?
- Supabase schema/table structure assumed — verify lead table fields match form submission.
- Google search schema still lists business generically — AUVRA's current phone/address not yet provided.
- Hero slideshow timing/selection may need tuning per user preference.